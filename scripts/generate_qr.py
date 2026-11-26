"""Génère le QR code du portfolio : assets/qr-code.svg et assets/qr-code.png."""
from pathlib import Path

import segno

from profile_loader import ROOT, site_url

url = site_url()
qr = segno.make(url, error="h")
out = ROOT / "assets"
out.mkdir(exist_ok=True)
qr.save(out / "qr-code.svg", scale=10, border=2, dark="#0a0e1a")
qr.save(out / "qr-code.png", scale=12, border=2, dark="#0a0e1a")
print("QR code généré pour :", url)
