"""Copie de secours des dépôts GitHub -> data/github-snapshot.json (lancé chaque jour par la CI)."""
import json
import os
import re
import urllib.request

from profile_loader import ROOT, PROFILE_JS

text = PROFILE_JS.read_text(encoding="utf-8")
user = re.search(r'githubUser:\s*"([^"]+)"', text).group(1)

req = urllib.request.Request(f"https://api.github.com/users/{user}/repos?per_page=100&sort=pushed",
                             headers={"User-Agent": "portfolio-snapshot"})
token = os.environ.get("GITHUB_TOKEN")
if token:
    req.add_header("Authorization", f"Bearer {token}")
with urllib.request.urlopen(req, timeout=30) as r:
    repos = json.load(r)

keep = ["name", "description", "language", "topics", "html_url", "homepage", "stargazers_count", "fork", "pushed_at"]
data = [{k: x.get(k) for k in keep} for x in repos]
(ROOT / "data").mkdir(exist_ok=True)
(ROOT / "data" / "github-snapshot.json").write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"{len(data)} dépôts enregistrés pour {user}")
