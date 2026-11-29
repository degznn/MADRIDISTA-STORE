from decimal import Decimal

from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase

from categories.models import Category
from .models import Product


class ProductApiTests(APITestCase):
    def setUp(self):
        self.category = Category.objects.create(name="Camisetas")
        self.product = Product.objects.create(
            name="Camiseta de prueba",
            description="Producto usado por las pruebas.",
            price=Decimal("89.90"),
            stock=10,
            category=self.category,
        )
        self.staff = get_user_model().objects.create_user(
            username="staff_test", password="ClaveSegura123!", is_staff=True
        )

    def test_public_can_list_products(self):
        response = self.client.get("/api/products/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data[0]["name"], self.product.name)

    def test_anonymous_user_cannot_create_product(self):
        response = self.client.post(
            "/api/products/",
            {
                "name": "Producto restringido",
                "description": "No debe crearse sin permisos.",
                "price": "50.00",
                "stock": 5,
                "category": self.category.id,
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
        self.assertFalse(Product.objects.filter(name="Producto restringido").exists())

    def test_staff_can_create_product(self):
        self.client.force_authenticate(user=self.staff)

        response = self.client.post(
            "/api/products/",
            {
                "name": "Producto autorizado",
                "description": "Creado por una cuenta staff.",
                "price": "75.00",
                "stock": 3,
                "category": self.category.id,
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(Product.objects.filter(name="Producto autorizado").exists())
