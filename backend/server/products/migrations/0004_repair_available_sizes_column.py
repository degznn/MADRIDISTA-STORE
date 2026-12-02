from django.db import migrations


class Migration(migrations.Migration):
    dependencies = [
        ("products", "0003_set_default_sizes"),
    ]

    operations = [
        migrations.RunSQL(
            sql=(
                "ALTER TABLE products_product "
                "ADD COLUMN IF NOT EXISTS available_sizes jsonb "
                "NOT NULL DEFAULT '[]'::jsonb;"
            ),
            reverse_sql=migrations.RunSQL.noop,
        ),
    ]
