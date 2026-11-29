from django.contrib import admin

from .models import Product


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "category", "price", "stock")
    list_display_links = ("name",)
    list_filter = ("category",)
    search_fields = ("name", "description")
    list_select_related = ("category",)
    ordering = ("name",)
