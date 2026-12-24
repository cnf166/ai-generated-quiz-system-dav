#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"

if command -v python3 >/dev/null 2>&1; then
  exec python3 serve.py "${1:-8000}"
elif command -v python >/dev/null 2>&1; then
  exec python serve.py "${1:-8000}"
else
  echo "Khong tim thay Python 3. Hay cai dat Python 3 de chay server."
  exit 1
fi
