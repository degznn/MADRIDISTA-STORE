from rest_framework.viewsets import ModelViewSet

from config.permissions import IsStaffOrReadOnly
from .models import Product
from .serializers import ProductSerializer


class ProductViewSet(ModelViewSet):
    queryset = Product.objects.select_related("category").all()
    serializer_class = ProductSerializer
    permission_classes = (IsStaffOrReadOnly,)
