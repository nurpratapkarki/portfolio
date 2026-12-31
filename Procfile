web: python3 -m gunicorn --chdir nurpratapkarki --bind 0.0.0.0:${PORT:-8080} --workers 1 --threads 8 --timeout 0 nurpratapkarki.wsgi:application
