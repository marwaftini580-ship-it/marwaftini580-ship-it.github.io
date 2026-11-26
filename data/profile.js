// ⭐ Toutes tes données sont ici. Modifie ce fichier pour mettre à jour le site.
window.PROFILE = {
  firstName: "Marwa",
  lastName: "Ftini",
  title: "Étudiante ingénieure en Génie Logiciel",
  school: "EPI – École Polytechnique Internationale, Sousse",
  pitch:
    "Étudiante en 5ème année d'études supérieures (3ème année du cycle ingénieur), passionnée par le développement logiciel. J'ai réalisé plusieurs projets full-stack (Angular, React / Node.js, Spring Boot) et suivi une formation en Deep Learning (NVIDIA).",
  availability: "Recherche un stage PFE · à partir de février 2027 · 4 mois",
  typed: ["Développement Full-Stack", "Spring Boot · React · Angular", "Deep Learning & Data", "Disponible pour un PFE de 4 mois"],
  facts: ["📍 Sousse, Tunisie", "🎓 EPI · Génie Logiciel", "📅 PFE dès février 2027 (4 mois)"],
  site: { url: "https://marwaftini580-ship-it.github.io/" },
  links: {
    email: "mailto:marwaftini580@gmail.com",
    whatsapp:
      "https://wa.me/21652118150?text=" +
      encodeURIComponent("Bonjour Marwa, j'ai vu votre portfolio et je souhaite échanger avec vous."),
    linkedin: "https://www.linkedin.com/in/marwa-ftini-b30b333b0/",
    github: "https://github.com/marwaftini580-ship-it",
    cv: "assets/docs/CV-Marwa-Ftini.pdf",
  },
  githubUser: "marwaftini580-ship-it",
  githubExclude: [], // noms de dépôts à cacher
  stats: [
    { n: 4, label: "projets réalisés" },
    { n: 5, label: "années d'études sup." },
    { n: 3, label: "langues" },
    { n: 4, label: "mois de PFE visés" },
  ],
  education: [
    { period: "2026 – Présent", name: "3ème année Cycle Ingénieur · Génie Logiciel", place: "EPI Sousse",
      text: "Business Intelligence, Big Data, Java EE (Spring Boot), Cross-Platform (Flutter / React Native), DevOps, Cybersécurité des applications, Qualité logicielle & tests automatisés, Marketing digital, Droit de l'informatique, Finances pour ingénieur." },
    { period: "2025 – 2026", name: "2ème année Cycle Ingénieur · Génie Logiciel", place: "EPI Sousse",
      text: "Architecture logicielle, développement web & mobile, DevOps, bases de données avancées." },
    { period: "2024 – 2025", name: "1ère année Cycle Ingénieur · Génie Logiciel", place: "EPI Sousse",
      text: "POO, algorithmique, réseaux, systèmes d'exploitation." },
    { period: "2022 – 2024", name: "Classe Préparatoire Intégrée", place: "EPI Sousse",
      text: "Mathématiques, informatique, physique, sciences de l'ingénieur." },
    { period: "2021 – 2022", name: "Baccalauréat Technique", place: "Lycée Technique, Tunisie", text: "Obtenu avec mention." },
  ],
  certifications: ["NVIDIA — Deep Learning Institute · IA et calcul accéléré GPU (2026)"],
  languages: [
    { name: "Arabe", level: "Langue maternelle", pct: 100 },
    { name: "Français", level: "B2 / C1", pct: 85 },
    { name: "Anglais", level: "B1 / B2", pct: 65 },
  ],
  interests: ["Applications personnelles", "Algorithmique & coding", "Veille technologique", "Lecture & auto-formation"],
  projects: [
    { title: "Gestion de Bibliothèque", year: "2025", type: "Projet full-stack · EPI Sousse",
      text: "Gestion des livres, des membres et des emprunts via une API REST, avec authentification JWT.",
      tags: ["Spring Boot", "React", "API REST", "JWT"] },
    { title: "Goalsetter · Gestion d'objectifs", year: "2026", type: "Projet full-stack MERN · EPI Sousse",
      text: "Application full-stack de gestion d'objectifs avec authentification sécurisée par JWT.",
      tags: ["React", "Redux", "Node.js", "Express", "MongoDB", "JWT"] },
    { title: "Savoria Bistro · Restauration", year: "2026", type: "Projet front-end · EPI Sousse",
      text: "Application de restauration : catalogue, panier (Local Storage) et filtres.",
      tags: ["Angular 14", "Bootstrap", "SweetAlert2", "Local Storage"] },
    { title: "Analyse de Données & Deep Learning", year: "2026", type: "Projet IA · EPI Sousse",
      text: "Traitement et visualisation de données, modèles de Deep Learning et présentation des résultats.",
      tags: ["Deep Learning", "Visualisation de données"] },
  ],
  skills: [
    { group: "Langages", items: ["Java", "Python", "C / C++", "JavaScript", "SQL"] },
    { group: "Frameworks", items: ["Spring Boot", "React", "Angular", "Node.js"] },
    { group: "Bases de données", items: ["MySQL", "PostgreSQL", "MongoDB"] },
    { group: "Notions & cours", items: ["DevOps", "Big Data", "Business Intelligence", "Flutter / React Native", "Tests automatisés"] },
  ],
};
