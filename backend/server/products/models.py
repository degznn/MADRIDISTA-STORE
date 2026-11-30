from django.core.validators import MinValueValidator
from django.db import models

from categories.models import Category


class Product(models.Model):
    name = models.CharField(max_length=180)
    description = models.TextField()
    price = models.DecimalField(
        max_digits=10, decimal_places=2, validators=[MinValueValidator(0)]
    )
    stock = models.PositiveIntegerField(default=0)
    available_sizes = models.JSONField(default=list, blank=True)
    image = models.ImageField(upload_to="products/", blank=True, null=True)
    category = models.ForeignKey(
        Category, on_delete=models.PROTECT, related_name="products"
    )

    class Meta:
        ordering = ["name"]

    def __str__(self):
        return self.name
