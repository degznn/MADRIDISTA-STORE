from decimal import Decimal

from django.db import transaction
from rest_framework import generics, status
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from products.models import Product
from .models import Order, OrderItem
from .serializers import CheckoutSerializer, OrderSerializer


class OrderListView(generics.ListAPIView):
    serializer_class = OrderSerializer
    permission_classes = (IsAuthenticated,)

    def get_queryset(self):
        queryset = Order.objects.select_related("user").prefetch_related(
            "items__product"
        )
        if self.request.user.is_staff:
            return queryset
        return queryset.filter(user=self.request.user)


class CheckoutView(APIView):
    permission_classes = (IsAuthenticated,)

    @transaction.atomic
    def post(self, request):
        serializer = CheckoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        requested_items = serializer.validated_data["items"]
        product_ids = [item["product_id"] for item in requested_items]

        # Bloquea las filas para evitar descontar stock dos veces en pedidos simultáneos.
        products = Product.objects.select_for_update().filter(id__in=product_ids)
        products_by_id = {product.id: product for product in products}

        if len(products_by_id) != len(product_ids):
            missing_ids = sorted(set(product_ids) - products_by_id.keys())
            raise ValidationError({"items": f"Productos inexistentes: {missing_ids}."})

        total = Decimal("0.00")
        order = Order.objects.create(user=request.user, total=total)
        order_items = []

        for requested in requested_items:
            product = products_by_id[requested["product_id"]]
            quantity = requested["quantity"]
            size = requested.get("size") or ""
            if product.available_sizes and size not in product.available_sizes:
                raise ValidationError({"items": f"La talla {size} no está disponible para {product.name}."})
            if product.stock < quantity:
                raise ValidationError(
                    {"items": f"Stock insuficiente para {product.name}. Disponible: {product.stock}."}
                )

            product.stock -= quantity
            product.save(update_fields=["stock"])
            unit_price = product.price
            total += unit_price * quantity
            order_items.append(
                OrderItem(
                    order=order,
                    product=product,
                    quantity=quantity,
                    unit_price=unit_price,
                    size=size,
                )
            )

        OrderItem.objects.bulk_create(order_items)
        order.total = total
        order.save(update_fields=["total"])
        order = Order.objects.prefetch_related("items__product").get(pk=order.pk)
        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)
