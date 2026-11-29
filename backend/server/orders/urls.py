from django.urls import path

from .views import CheckoutView, OrderListView

urlpatterns = [
    path("orders/", OrderListView.as_view(), name="order-list"),
    path("orders/checkout/", CheckoutView.as_view(), name="order-checkout"),
]
