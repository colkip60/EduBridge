from django.contrib.auth.models import User
from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from .models import Donation, UserProfile, SupportApplication, Payment

class RegisterSerializer(serializers.ModelSerializer):
    role = serializers.ChoiceField(choices=UserProfile.ROLE_CHOICES, default=UserProfile.ROLE_DONOR, write_only=True)
    phone = serializers.CharField(required=False, allow_blank=True, max_length=20, write_only=True)
    password = serializers.CharField(write_only=True, min_length=8, validators=[validate_password])

    class Meta:
        model = User
        fields = ["id", "username", "email", "password", "role", "phone"]

    def validate_username(self, value):
        if User.objects.filter(username__iexact=value).exists():
            raise serializers.ValidationError("This username is already taken. Choose another.")
        return value.strip()

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError("An account with this email already exists.")
        return value.strip().lower()

    def create(self, validated_data):
        role = validated_data.pop("role", UserProfile.ROLE_DONOR)
        phone = validated_data.pop("phone", "")
        user = User.objects.create_user(**validated_data)
        UserProfile.objects.create(user=user, role=role, phone=phone)
        return user

class UserSerializer(serializers.ModelSerializer):
    is_admin = serializers.SerializerMethodField()
    role = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ["id", "username", "email", "is_admin", "role"]

    def get_is_admin(self, obj):
        return bool(obj.is_staff or obj.is_superuser)

    def get_role(self, obj):
        if obj.is_staff or obj.is_superuser:
            return "admin"
        profile, _ = UserProfile.objects.get_or_create(user=obj)
        return profile.role

class DonationSerializer(serializers.ModelSerializer):
    donor_name = serializers.CharField(source="donor.username", read_only=True)

    class Meta:
        model = Donation
        fields = [
            "id", "donor", "donor_name", "item_name", "quantity",
            "description", "status", "created_at", "updated_at"
        ]
        read_only_fields = [
            "id", "donor", "donor_name", "status", "created_at", "updated_at"
        ]

    def validate_quantity(self, value):
        if value < 1:
            raise serializers.ValidationError("Quantity must be at least 1.")
        return value

    def validate_item_name(self, value):
        if not value.strip():
            raise serializers.ValidationError("Item name cannot be blank.")
        return value.strip()

class DonationStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Donation
        fields = ["status"]


class SupportApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = SupportApplication
        fields = ["id", "title", "school", "description", "status", "admin_note", "created_at"]
        read_only_fields = ["id", "status", "admin_note", "created_at"]


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ["id", "amount", "currency", "method", "status", "provider_reference", "provider_receipt", "checkout_url", "created_at"]
        read_only_fields = ["id", "status", "provider_reference", "checkout_url", "created_at"]
