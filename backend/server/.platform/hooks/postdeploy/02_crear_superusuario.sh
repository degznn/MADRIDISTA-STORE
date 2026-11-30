#!/bin/bash
set -euo pipefail

if [ -z "${DJANGO_SUPERUSER_USERNAME:-}" ] || [ -z "${DJANGO_SUPERUSER_EMAIL:-}" ] || [ -z "${DJANGO_SUPERUSER_PASSWORD:-}" ]; then
  echo "Variables de superusuario no configuradas; se omite la creación"
  exit 0
fi

cd /var/app/current
PYTHON_BIN=$(find /var/app/venv -path '*/bin/python' | head -n 1)

if "$PYTHON_BIN" manage.py shell -c "import os; from django.contrib.auth import get_user_model; User=get_user_model(); raise SystemExit(0 if User.objects.filter(username=os.environ['DJANGO_SUPERUSER_USERNAME']).exists() else 1)"; then
  echo "El superusuario ya existe; se omite la creación"
  exit 0
fi

"$PYTHON_BIN" manage.py createsuperuser --noinput
