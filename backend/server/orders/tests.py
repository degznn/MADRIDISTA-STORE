from decimal import Decimal

from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase

from categories.models import Category
from products.models import Product
from .models import Order


class CheckoutApiTests(APITestCase):
    def setUp(self):
        category = Category.objects.create(name="Accesorios")
        self.product = Product.objects.create(
            name="Producto para checkout",
            description="Producto usado por las pruebas de pedido.",
            price=Decimal("25.50"),
            stock=5,
            category=category,
        )
        self.user = get_user_model().objects.create_user(
            username="comprador_test", password="ClaveSegura123!"
        )
        self.client.force_authenticate(user=self.user)

    def test_checkout_creates_order_and_reduces_stock(self):
        response = self.client.post(
            "/api/orders/checkout/",
            {"items": [{"product_id": self.product.id, "quantity": 2}]},
            format="json",
        )

        self.product.refresh_from_db()
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["total"], "51.00")
        self.assertEqual(response.data["items"][0]["quantity"], 2)
        self.assertEqual(self.product.stock, 3)
        self.assertEqual(Order.objects.filter(user=self.user).count(), 1)

    def test_checkout_rejects_insufficient_stock_without_creating_order(self):
        response = self.client.post(
            "/api/orders/checkout/",
            {"items": [{"product_id": self.product.id, "quantity": 6}]},
            format="json",
        )

        self.product.refresh_from_db()
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(self.product.stock, 5)
        self.assertFalse(Order.objects.filter(user=self.user).exists())

    def test_user_only_sees_own_orders(self):
        other_user = get_user_model().objects.create_user(
            username="otro_cliente", password="ClaveSegura123!"
        )
        Order.objects.create(user=other_user, total=Decimal("10.00"))

        response = self.client.get("/api/orders/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data, [])
