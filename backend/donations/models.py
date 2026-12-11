from django.conf import settings
from django.db import models

class Donation(models.Model):
    STATUS_PENDING = "Pending"
    STATUS_APPROVED = "Approved"
    STATUS_RECEIVED = "Received"
    STATUS_DISTRIBUTED = "Distributed"
    STATUS_REJECTED = "Rejected"

    STATUS_CHOICES = [
        (STATUS_PENDING, "Pending"),
        (STATUS_APPROVED, "Approved"),
        (STATUS_RECEIVED, "Received"),
        (STATUS_DISTRIBUTED, "Distributed"),
        (STATUS_REJECTED, "Rejected"),
    ]

    donor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="donations"
    )
    item_name = models.CharField(max_length=150)
    quantity = models.PositiveIntegerField()
    description = models.TextField(blank=True)
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default=STATUS_PENDING
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.item_name} ({self.quantity}) - {self.status}"


class UserProfile(models.Model):
    ROLE_DONOR = "donor"
    ROLE_BENEFICIARY = "beneficiary"
    ROLE_CHOICES = [(ROLE_DONOR, "Donor"), (ROLE_BENEFICIARY, "Beneficiary")]
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="profile")
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default=ROLE_DONOR)
    phone = models.CharField(max_length=20, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.role}"


class SupportApplication(models.Model):
    STATUS_CHOICES = [("Pending", "Pending"), ("Under Review", "Under Review"), ("Approved", "Approved"), ("Declined", "Declined")]
    beneficiary = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="support_applications")
    title = models.CharField(max_length=150)
    school = models.CharField(max_length=180, blank=True)
    description = models.TextField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="Pending")
    admin_note = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]


class Payment(models.Model):
    METHOD_CHOICES = [("mpesa", "M-Pesa")]
    STATUS_CHOICES = [("Pending", "Pending"), ("Successful", "Successful"), ("Failed", "Failed"), ("Cancelled", "Cancelled")]
    donor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name="payments")
    donation = models.ForeignKey(Donation, on_delete=models.SET_NULL, null=True, blank=True, related_name="payments")
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    currency = models.CharField(max_length=3, default="KES")
    method = models.CharField(max_length=12, choices=METHOD_CHOICES)
    status = models.CharField(max_length=12, choices=STATUS_CHOICES, default="Pending")
    provider_reference = models.CharField(max_length=120, blank=True, db_index=True)
    provider_receipt = models.CharField(max_length=40, blank=True, db_index=True)
    checkout_url = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    verified_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-created_at"]
