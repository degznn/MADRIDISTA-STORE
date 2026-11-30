from django.db import migrations


def set_default_sizes_for_shirts(apps, schema_editor):
    Product = apps.get_model("products", "Product")
    Product.objects.filter(category__name__iexact="Camisetas").update(
        available_sizes=["S", "M", "L", "XL"]
    )


def clear_default_sizes(apps, schema_editor):
    Product = apps.get_model("products", "Product")
    Product.objects.filter(category__name__iexact="Camisetas").update(
        available_sizes=[]
    )


class Migration(migrations.Migration):
    dependencies = [("products", "0002_product_available_sizes")]

    operations = [
        migrations.RunPython(set_default_sizes_for_shirts, clear_default_sizes),
    ]
