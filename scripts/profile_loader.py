"""Lit data/profile.js depuis Python (utilisé par les tests et les scripts)."""
import json
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROFILE_JS = ROOT / "data" / "profile.js"


def site_url() -> str:
    """Lien du site (sans Node.js) : lu dans profile.js, bloc site.url."""
    text = PROFILE_JS.read_text(encoding="utf-8")
    m = re.search(r'site:\s*\{\s*url:\s*"([^"]+)"', text)
    if not m:
        raise RuntimeError("site.url introuvable dans data/profile.js")
    return m.group(1)


def load_profile() -> dict:
    """Charge tout le profil (nécessite Node.js)."""
    node = shutil.which("node")
    if not node:
        raise RuntimeError("Node.js est nécessaire pour lire data/profile.js")
    code = "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.PROFILE))"
    out = subprocess.run([node, "-e", code, str(PROFILE_JS)], capture_output=True, text=True, check=True).stdout
    return json.loads(out)
