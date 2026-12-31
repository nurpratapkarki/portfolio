import os
import sys
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DJANGO_DIR = BASE_DIR / 'nurpratapkarki'
if str(DJANGO_DIR) not in sys.path:
    sys.path.insert(0, str(DJANGO_DIR))

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'nurpratapkarki.settings')

from nurpratapkarki.wsgi import application

# Vercel Python WSGI entrypoint
app = application
