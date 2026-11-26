// Affiche les données de data/profile.js dans la page.
(function () {
  const P = window.PROFILE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Textes simples + liens
  document.querySelectorAll("[data-fill]").forEach((el) => (el.textContent = P[el.dataset.fill] || ""));
  // Email : sur ordinateur (souvent sans application mail) on ouvre Gmail ; sur téléphone, l'application mail.
  const mailAddr = P.links.email.replace("mailto:", "");
  const touch = matchMedia("(pointer: coarse)").matches;
  const emailHref = touch ? P.links.email : "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(mailAddr);
  const linkOf = (k) => (k === "email" ? emailHref : P.links[k] || "#");
  document.querySelectorAll("[data-link]").forEach((el) => {
    el.href = linkOf(el.dataset.link);
    if (el.href.startsWith("http")) { el.target = "_blank"; el.rel = "noopener"; }
  });
  $("year").textContent = new Date().getFullYear();

  $("facts").innerHTML = P.facts.map((f) => `<li>${esc(f)}</li>`).join("");

  // Chiffres clés (compteurs animés)
  $("stats").innerHTML = P.stats.map((s) => `<div class="stat"><b data-n="${s.n}">0</b><span>${esc(s.label)}</span></div>`).join("");
  document.querySelectorAll("[data-n]").forEach((el) => {
    const n = +el.dataset.n; let i = 0;
    const t = setInterval(() => { i++; el.textContent = i; if (i >= n) clearInterval(t); }, 180);
  });

  // Ce que j'apporte (basé sur le CV)
  const why = [
    { i: "🧩", t: "Full-Stack", d: "Projets complets avec Spring Boot, React, Angular, Node.js et Express." },
    { i: "🔐", t: "API REST & sécurité", d: "Authentification JWT, API REST structurées, bases SQL et NoSQL." },
    { i: "🤖", t: "IA & données", d: "Formation Deep Learning NVIDIA, traitement et visualisation de données." },
    { i: "🚀", t: "Qualité & DevOps", d: "Notions de DevOps, tests automatisés et cybersécurité des applications." },
  ];
  $("whyGrid").innerHTML = why.map((w) => `<div class="card reveal"><div class="ico">${w.i}</div><h3>${w.t}</h3><p>${w.d}</p></div>`).join("");

  // Parcours
  $("timeline").innerHTML = P.education.map((e) => `
    <div class="t-item reveal"><span class="t-period">${esc(e.period)}</span><h3>${esc(e.name)}</h3><div class="t-place">${esc(e.place)}</div><p>${esc(e.text)}</p></div>`).join("");
  $("certList").innerHTML = P.certifications.map((c) => `<p>${esc(c)}</p>`).join("");
  $("langList").innerHTML = P.languages.map((l) => `<div class="lang-row"><b>${esc(l.name)}</b><span>${esc(l.level)}</span></div><div class="bar"><i style="width:${l.pct}%"></i></div>`).join("");
  $("interestList").innerHTML = P.interests.map((x) => `<span class="chip">${esc(x)}</span>`).join("");

  // Projets du CV
  $("cvTabCount").textContent = P.projects.length;
  $("projectsGrid").innerHTML = P.projects.map((p) => `
    <article class="card reveal"><span class="p-meta">${esc(p.year)} · ${esc(p.type)}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p>
    <div class="chips">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div></article>`).join("");

  // Compétences
  $("skillsGrid").innerHTML = P.skills.map((g) => `<div class="card reveal"><h3>${esc(g.group)}</h3><div class="chips">${g.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div></div>`).join("");

  // Contact (tuiles avec icônes)
  const tiles = [
    ["i-chat", "WhatsApp", "+216 52 118 150", linkOf("whatsapp"), "wa"],
    ["i-mail", "Email", mailAddr, linkOf("email"), ""],
    ["i-brief", "LinkedIn", "in/marwa-ftini-b30b333b0", linkOf("linkedin"), ""],
    ["i-code", "GitHub", P.githubUser, linkOf("github"), ""],
    ["i-file", "CV", "Télécharger (PDF)", linkOf("cv"), ""],
    ["i-ext", "Portfolio", P.site.url.replace(/^https?:\/\//, "").replace(/\/$/, ""), P.site.url, ""],
  ];
  $("contactList").innerHTML = tiles.map(([ic, lab, val, href, cls]) => `
    <a class="tile ${cls}" href="${esc(href)}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
      <span class="t-ico"><svg><use href="#${ic}"/></svg></span>
      <span class="t-txt"><small>${lab}</small><b>${esc(val)}</b></span>
      <svg class="t-ext"><use href="#i-ext"/></svg>
    </a>`).join("");

  // Texte qui s'écrit
  const words = P.typed; let w = 0, ch = 0, del = false;
  (function tick() {
    const full = words[w];
    $("typed").textContent = full.slice(0, ch);
    if (!del && ch === full.length) { del = true; return setTimeout(tick, 1400); }
    if (del && ch === 0) { del = false; w = (w + 1) % words.length; }
    ch += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 70);
  })();

  // Onglets projets
  document.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
    $("panel-cv").hidden = b.dataset.tab !== "cv";
    $("panel-gh").hidden = b.dataset.tab !== "gh";
  }));

  // Thème clair / sombre
  const root = document.documentElement;
  try { const s = localStorage.getItem("theme"); if (s) root.dataset.theme = s; } catch (e) {}
  $("themeBtn").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  // Barre de progression + apparition au scroll
  addEventListener("scroll", () => {
    const h = document.documentElement;
    $("progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
  }, { passive: true });
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  window.initGithub();
})();
