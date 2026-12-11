from django.contrib.auth.models import User
from django.db.models import Count
from django.utils import timezone
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from .models import Donation, UserProfile, SupportApplication, Payment
from .serializers import (
    RegisterSerializer, UserSerializer, DonationSerializer,
    DonationStatusSerializer, SupportApplicationSerializer, PaymentSerializer
)
from .permissions import IsAdminUserRole

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

class CurrentUserView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)

class DonationListCreateView(generics.ListCreateAPIView):
    serializer_class = DonationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.is_superuser:
            return Donation.objects.select_related("donor").all()
        return Donation.objects.select_related("donor").filter(donor=user)

    def perform_create(self, serializer):
        serializer.save(donor=self.request.user)

class DonationDetailView(generics.RetrieveAPIView):
    serializer_class = DonationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_staff or user.is_superuser:
            return Donation.objects.select_related("donor").all()
        return Donation.objects.select_related("donor").filter(donor=user)

class DonationStatusUpdateView(generics.UpdateAPIView):
    queryset = Donation.objects.select_related("donor").all()
    serializer_class = DonationStatusSerializer
    permission_classes = [IsAdminUserRole]
    http_method_names = ["patch", "options", "head"]

class DashboardSummaryView(APIView):
    permission_classes = [IsAdminUserRole]

    def get(self, request):
        counts = {
            "total": Donation.objects.count(),
            "pending": Donation.objects.filter(status="Pending").count(),
            "approved": Donation.objects.filter(status="Approved").count(),
            "received": Donation.objects.filter(status="Received").count(),
            "distributed": Donation.objects.filter(status="Distributed").count(),
            "rejected": Donation.objects.filter(status="Rejected").count(),
        }
        return Response(counts)


class SupportApplicationListCreateView(generics.ListCreateAPIView):
    serializer_class = SupportApplicationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.is_staff:
            return SupportApplication.objects.select_related("beneficiary").all()
        return SupportApplication.objects.filter(beneficiary=self.request.user)

    def perform_create(self, serializer):
        profile, _ = UserProfile.objects.get_or_create(user=self.request.user)
        if profile.role != UserProfile.ROLE_BENEFICIARY:
            from rest_framework.exceptions import PermissionDenied
            raise PermissionDenied("Only beneficiary accounts can submit support applications.")
        serializer.save(beneficiary=self.request.user)


class PaymentListCreateView(generics.ListCreateAPIView):
    serializer_class = PaymentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.is_staff or self.request.user.is_superuser:
            return Payment.objects.select_related("donor").all()
        return Payment.objects.filter(donor=self.request.user)

    def create(self, request, *args, **kwargs):
        import base64
        import re
        from datetime import datetime
        from decimal import Decimal, InvalidOperation
        import requests
        from django.conf import settings
        from django.utils import timezone
        from rest_framework.exceptions import ValidationError, PermissionDenied

        profile, _ = UserProfile.objects.get_or_create(user=request.user)
        if profile.role != UserProfile.ROLE_DONOR and not request.user.is_staff:
            raise PermissionDenied("Only donor accounts can make donations.")

        try:
            amount = Decimal(str(request.data.get("amount", "0")))
        except (InvalidOperation, TypeError):
            raise ValidationError({"amount": "Enter a valid amount."})
        if amount != amount.to_integral_value() or amount < 1 or amount > 100000:
            raise ValidationError({"amount": "Enter a whole KES amount between 1 and 100,000."})

        raw_phone = str(request.data.get("phone") or profile.phone or "").strip()
        digits = re.sub(r"\D", "", raw_phone)
        if digits.startswith("0") and len(digits) == 10:
            phone = "254" + digits[1:]
        elif digits.startswith("254") and len(digits) == 12:
            phone = digits
        else:
            raise ValidationError({"phone": "Enter a valid Safaricom number, e.g. 0712345678 or 254712345678."})
        if not (phone.startswith("2547") or phone.startswith("2541")):
            raise ValidationError({"phone": "Use a Kenyan mobile number that can receive an M-Pesa prompt."})
        profile.phone = phone
        profile.save(update_fields=["phone"])

        required = [
            settings.MPESA_CONSUMER_KEY, settings.MPESA_CONSUMER_SECRET,
            settings.MPESA_SHORTCODE, settings.MPESA_PASSKEY, settings.MPESA_CALLBACK_URL,
        ]
        if not all(required):
            raise ValidationError({
                "mpesa": "M-Pesa is not configured yet. Add Daraja sandbox credentials and a public HTTPS callback URL to backend/.env."
            })
        if not settings.MPESA_CALLBACK_URL.startswith("https://"):
            raise ValidationError({"mpesa": "MPESA_CALLBACK_URL must be a public HTTPS URL."})

        base_url = "https://api.safaricom.co.ke" if settings.MPESA_ENV == "live" else "https://sandbox.safaricom.co.ke"
        payment = Payment.objects.create(donor=request.user, amount=amount, method="mpesa", status="Pending")
        try:
            auth = requests.get(
                f"{base_url}/oauth/v1/generate?grant_type=client_credentials",
                auth=(settings.MPESA_CONSUMER_KEY, settings.MPESA_CONSUMER_SECRET),
                timeout=20,
            )
            auth.raise_for_status()
            access_token = auth.json().get("access_token")
            if not access_token:
                raise ValueError("Safaricom did not return an access token.")

            timestamp = timezone.localtime().strftime("%Y%m%d%H%M%S")
            password = base64.b64encode(
                f"{settings.MPESA_SHORTCODE}{settings.MPESA_PASSKEY}{timestamp}".encode()
            ).decode()
            payload = {
                "BusinessShortCode": settings.MPESA_SHORTCODE,
                "Password": password,
                "Timestamp": timestamp,
                "TransactionType": "CustomerPayBillOnline",
                "Amount": int(amount),
                "PartyA": phone,
                "PartyB": settings.MPESA_SHORTCODE,
                "PhoneNumber": phone,
                "CallBackURL": settings.MPESA_CALLBACK_URL,
                "AccountReference": f"EDUBRIDGE{payment.id}",
                "TransactionDesc": "EduBridge donation",
            }
            response = requests.post(
                f"{base_url}/mpesa/stkpush/v1/processrequest",
                json=payload,
                headers={"Authorization": f"Bearer {access_token}"},
                timeout=25,
            )
            data = response.json()
            if not response.ok or data.get("ResponseCode") != "0":
                payment.status = "Failed"
                payment.save(update_fields=["status"])
                return Response(
                    {"error": data.get("errorMessage") or data.get("ResponseDescription") or "Safaricom could not start the M-Pesa request."},
                    status=status.HTTP_502_BAD_GATEWAY,
                )
            payment.provider_reference = data.get("CheckoutRequestID", "")
            payment.save(update_fields=["provider_reference"])
            return Response({
                "payment": PaymentSerializer(payment).data,
                "message": data.get("CustomerMessage") or "M-Pesa prompt sent. Enter your M-Pesa PIN on your phone to complete the payment.",
                "checkout_request_id": data.get("CheckoutRequestID"),
                "merchant_request_id": data.get("MerchantRequestID"),
            }, status=status.HTTP_201_CREATED)
        except (requests.RequestException, ValueError, KeyError) as exc:
            payment.status = "Failed"
            payment.save(update_fields=["status"])
            return Response(
                {"error": "Unable to contact M-Pesa. Check the Daraja credentials and try again.", "detail": str(exc)},
                status=status.HTTP_502_BAD_GATEWAY,
            )


class PaymentProviderWebhookView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request, provider):
        # Safaricom sends the STK callback to the public HTTPS URL configured in Daraja.
        if provider != "mpesa":
            return Response({"error": "Unsupported payment provider."}, status=status.HTTP_404_NOT_FOUND)
        try:
            callback = request.data["Body"]["stkCallback"]
            checkout_id = callback["CheckoutRequestID"]
            result_code = int(callback["ResultCode"])
            payment = Payment.objects.get(provider_reference=checkout_id, method="mpesa")
        except (KeyError, TypeError, ValueError, Payment.DoesNotExist):
            return Response({"ResultCode": 0, "ResultDesc": "Callback received."})

        # Do not mark a payment successful from browser input. The callback is correlated
        # to a server-created CheckoutRequestID; successful records retain the provider receipt.
        # Confirm the result with Daraja's STK Query API before changing the
        # database to Successful. This prevents an arbitrary browser request or
        # unverified callback payload from confirming a contribution.
        try:
            import base64
            import requests
            from django.conf import settings
            from django.utils import timezone

            base_url = "https://api.safaricom.co.ke" if settings.MPESA_ENV == "live" else "https://sandbox.safaricom.co.ke"
            auth = requests.get(
                f"{base_url}/oauth/v1/generate?grant_type=client_credentials",
                auth=(settings.MPESA_CONSUMER_KEY, settings.MPESA_CONSUMER_SECRET),
                timeout=15,
            )
            auth.raise_for_status()
            token = auth.json()["access_token"]
            timestamp = timezone.localtime().strftime("%Y%m%d%H%M%S")
            password = base64.b64encode(
                f"{settings.MPESA_SHORTCODE}{settings.MPESA_PASSKEY}{timestamp}".encode()
            ).decode()
            query = requests.post(
                f"{base_url}/mpesa/stkpushquery/v1/query",
                json={
                    "BusinessShortCode": settings.MPESA_SHORTCODE,
                    "Password": password,
                    "Timestamp": timestamp,
                    "CheckoutRequestID": checkout_id,
                },
                headers={"Authorization": f"Bearer {token}"},
                timeout=20,
            )
            query.raise_for_status()
            verified = query.json()
            if str(verified.get("ResultCode")) == "0" and result_code == 0:
                metadata = callback.get("CallbackMetadata", {}).get("Item", [])
                values = {item.get("Name"): item.get("Value") for item in metadata}
                receipt = str(values.get("MpesaReceiptNumber", ""))
                if receipt:
                    payment.status = "Successful"
                    payment.provider_receipt = receipt
                    payment.verified_at = timezone.now()
                    payment.save(update_fields=["status", "provider_receipt", "verified_at"])
            elif result_code != 0 and str(verified.get("ResultCode", "")) not in ("0", ""):
                payment.status = "Failed"
                payment.save(update_fields=["status"])
        except Exception:
            # Leave the record Pending if Safaricom cannot be queried; never
            # assume success when the provider cannot be reached.
            pass
        return Response({"ResultCode": 0, "ResultDesc": "Callback processed."})
