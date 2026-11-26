# Portfolio · Marwa Ftini

> Étudiante ingénieure en génie logiciel (EPI Sousse) · Full-Stack · Deep Learning
> **Recherche un PFE de 4 mois à partir de février 2027**

🔗 **En ligne : https://marwaftini580-ship-it.github.io/**

## Fonctionnalités

- **Projets GitHub en direct** : API GitHub, recherche, filtre par langage, cache 30 min + copie de secours `data/github-snapshot.json` (mise à jour chaque jour par GitHub Actions).
- **Projets phares** issus du CV, parcours, compétences, certification, langues.
- **Contact direct** : WhatsApp (message pré-rempli), email, LinkedIn, GitHub, CV.
- **QR code + badge imprimable** (`badge/badge.html`).
- **Thème clair / sombre**, responsive, animations (désactivées si l'utilisateur préfère moins d'animations).
- **CI/CD** : tests automatiques puis déploiement sur GitHub Pages à chaque `git push`.

## Structure

```
├── index.html               # Structure de la page
├── css/style.css            # Design
├── js/main.js               # Affichage, onglets, thème, animations
├── js/github.js             # Projets GitHub en direct
├── data/profile.js          # ⭐ Toutes les données (seul fichier à modifier)
├── assets/                  # photo, CV, QR code
├── scripts/                 # profile_loader.py, generate_qr.py, fetch_github.py
├── tests/test_site.py       # Tests automatiques
├── badge/badge.html         # Badge imprimable avec QR code
└── .github/workflows/deploy.yml
```

## Lancer en local

```bash
python -m http.server 8080
# ouvrir http://localhost:8080
```

## QR code

```bash
pip install -r requirements.txt
python scripts/generate_qr.py     # -> assets/qr-code.svg et .png (lien lu dans data/profile.js, site.url)
```

## Tests (Node.js requis)

```bash
python -m unittest discover -s tests -v
```

## Mettre à jour

1. Modifier `data/profile.js`.
2. `git add . && git commit -m "Mise à jour" && git push`

## Contact

- Email : marwaftini580@gmail.com
- LinkedIn : https://www.linkedin.com/in/marwa-ftini-b30b333b0/
- GitHub : https://github.com/marwaftini580-ship-it

© 2026 Marwa Ftini
