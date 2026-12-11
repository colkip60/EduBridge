from django.contrib import admin
from .models import Donation, UserProfile, SupportApplication, Payment

@admin.register(Donation)
class DonationAdmin(admin.ModelAdmin):
    list_display = ("id", "item_name", "quantity", "donor", "status", "created_at")
    list_filter = ("status", "created_at")
    search_fields = ("item_name", "donor__username", "donor__email")
    readonly_fields = ("created_at", "updated_at")

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "role", "phone", "created_at")
    list_filter = ("role", "created_at")
    search_fields = ("user__username", "user__email", "phone")

@admin.register(SupportApplication)
class SupportApplicationAdmin(admin.ModelAdmin):
    list_display = ("title", "beneficiary", "school", "status", "created_at")
    list_filter = ("status", "created_at")
    search_fields = ("title", "beneficiary__username", "school")

@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ("id", "donor", "amount", "currency", "method", "status", "provider_receipt", "created_at")
    list_filter = ("method", "status", "created_at")
    search_fields = ("donor__username", "donor__email", "provider_reference", "provider_receipt")
    readonly_fields = ("created_at", "verified_at", "provider_reference", "provider_receipt")
