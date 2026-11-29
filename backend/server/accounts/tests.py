from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase


class AccountApiTests(APITestCase):
    def test_user_can_register(self):
        response = self.client.post(
            "/api/auth/register/",
            {
                "username": "cliente_test",
                "email": "cliente@example.com",
                "first_name": "Cliente",
                "last_name": "Prueba",
                "password": "ClaveSegura123!",
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(get_user_model().objects.filter(username="cliente_test").exists())
        self.assertNotIn("password", response.data)

    def test_profile_requires_authentication(self):
        response = self.client.get("/api/auth/me/")

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_authenticated_user_can_read_profile(self):
        user = get_user_model().objects.create_user(
            username="perfil_test",
            email="perfil@example.com",
            password="ClaveSegura123!",
        )
        self.client.force_authenticate(user=user)

        response = self.client.get("/api/auth/me/")

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["username"], "perfil_test")
