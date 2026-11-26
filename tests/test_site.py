"""Tests automatiques du portfolio (lancés par la CI avant chaque déploiement)."""
import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
from profile_loader import ROOT, load_profile, site_url  # noqa: E402

P = load_profile()
HTML = (ROOT / "index.html").read_text(encoding="utf-8")
MAIN_JS = (ROOT / "js" / "main.js").read_text(encoding="utf-8")


class TestDonnees(unittest.TestCase):
    def test_identite(self):
        self.assertEqual((P["firstName"], P["lastName"]), ("Marwa", "Ftini"))

    def test_email(self):
        self.assertRegex(P["links"]["email"], r"^mailto:[\w.+-]+@[\w-]+\.[\w.]+$")

    def test_whatsapp(self):
        self.assertRegex(P["links"]["whatsapp"], r"^https://wa\.me/216\d{8}")

    def test_liens_https(self):
        for k in ("linkedin", "github"):
            self.assertTrue(P["links"][k].startswith("https://"), k)
        self.assertTrue(site_url().startswith("https://"))

    def test_cv_existe(self):
        self.assertTrue((ROOT / P["links"]["cv"]).is_file())

    def test_projets_complets(self):
        self.assertGreaterEqual(len(P["projects"]), 1)
        for p in P["projects"]:
            for k in ("title", "year", "type", "text", "tags"):
                self.assertTrue(p.get(k), f"{p.get('title')} : {k} manquant")

    def test_competences_et_parcours(self):
        self.assertTrue(P["skills"] and P["education"] and P["languages"])


class TestPage(unittest.TestCase):
    def test_fichiers_locaux_references(self):
        for ref in re.findall(r'(?:src|href)="([^"#:]+)"', HTML):
            if ref.startswith(("http", "mailto")) or ref == "assets/img/photo.webp":
                continue  # la photo est facultative : le site affiche les initiales sans elle
            self.assertTrue((ROOT / ref).exists(), f"fichier manquant : {ref}")

    def test_ids_utilises_par_le_js(self):
        for i in set(re.findall(r'\$\("([\w-]+)"\)', MAIN_JS)):
            self.assertIn(f'id="{i}"', HTML, f"id manquant dans index.html : {i}")

    def test_langue_et_titre(self):
        self.assertIn('lang="fr"', HTML)
        self.assertIn("Marwa Ftini", HTML)


class TestBadgeQR(unittest.TestCase):
    def test_qr_existe(self):
        self.assertTrue((ROOT / "assets" / "qr-code.svg").is_file())
        self.assertTrue((ROOT / "assets" / "qr-code.png").is_file())

    def test_badge(self):
        b = (ROOT / "badge" / "badge.html").read_text(encoding="utf-8")
        self.assertIn("qr-code", b)

    def test_qr_lisible_si_opencv(self):
        try:
            import cv2
        except ImportError:
            self.skipTest("opencv non installé")
        img = cv2.imread(str(ROOT / "assets" / "qr-code.png"))
        data, _, _ = cv2.QRCodeDetector().detectAndDecode(img)
        self.assertEqual(data, site_url())


class TestAucuneTraceDeLAncienProjet(unittest.TestCase):
    def test_pas_de_mayssa(self):
        me = Path(__file__).resolve()
        for f in ROOT.rglob("*"):
            if f.is_file() and f != me and f.suffix in {".html", ".js", ".css", ".py", ".md", ".yml", ".json"} and ".git" not in f.parts:
                self.assertNotIn("mayssa", f.read_text(encoding="utf-8", errors="ignore").lower(), str(f))


if __name__ == "__main__":
    unittest.main()
