from django.urls import path
from .views import (
    RegisterView, CurrentUserView, DonationListCreateView,
    DonationDetailView, DonationStatusUpdateView, DashboardSummaryView,
    SupportApplicationListCreateView, PaymentListCreateView, PaymentProviderWebhookView,
)

urlpatterns = [
    path("auth/register/", RegisterView.as_view(), name="register"),
    path("auth/me/", CurrentUserView.as_view(), name="current-user"),
    path("donations/", DonationListCreateView.as_view(), name="donations"),
    path("donations/<int:pk>/", DonationDetailView.as_view(), name="donation-detail"),
    path("donations/<int:pk>/status/", DonationStatusUpdateView.as_view(), name="donation-status"),
    path("dashboard/summary/", DashboardSummaryView.as_view(), name="dashboard-summary"),
    path("applications/", SupportApplicationListCreateView.as_view(), name="applications"),
    path("payments/", PaymentListCreateView.as_view(), name="payments"),
    path("payments/webhook/<str:provider>/", PaymentProviderWebhookView.as_view(), name="payment-webhook"),
]
