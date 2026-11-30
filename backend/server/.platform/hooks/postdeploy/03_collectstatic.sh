#!/bin/bash
set -euo pipefail

cd /var/app/current

PYTHON_BIN=$(find /var/app/venv -path '*/bin/python' | head -n 1)
if [ -z "$PYTHON_BIN" ]; then
  echo "No se encontró el intérprete Python del entorno virtual de Elastic Beanstalk"
  exit 1
fi

"$PYTHON_BIN" manage.py collectstatic --noinput 2>&1 | tee /var/log/eb-collectstatic.log
