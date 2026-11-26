// Projets GitHub en direct : API publique + cache navigateur (30 min) + copie de secours.
(function () {
  const P = window.PROFILE;
  const KEY = "gh-repos-" + P.githubUser;
  const TTL = 30 * 60 * 1000;
  let repos = [], lang = "Tous", query = "";

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  async function load() {
    try {
      const c = JSON.parse(localStorage.getItem(KEY) || "null");
      if (c && Date.now() - c.t < TTL) return { data: c.data, src: "cache" };
    } catch (e) {}
    try {
      const r = await fetch(`https://api.github.com/users/${P.githubUser}/repos?per_page=100&sort=pushed`);
      if (!r.ok) throw new Error(r.status);
      const data = await r.json();
      try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), data })); } catch (e) {}
      return { data, src: "live" };
    } catch (e) {
      try {
        const r = await fetch("data/github-snapshot.json");
        if (r.ok) return { data: await r.json(), src: "snapshot" };
      } catch (e2) {}
      return { data: [], src: "error" };
    }
  }

  function render() {
    const q = query.toLowerCase();
    const list = repos.filter((r) =>
      (lang === "Tous" || r.language === lang) &&
      (!q || [r.name, r.description, r.language, ...(r.topics || [])].join(" ").toLowerCase().includes(q)));
    $("ghGrid").innerHTML = list.length
      ? list.map((r) => `
        <article class="card">
          <span class="p-meta">${esc(r.language || "Code")} · ★ ${r.stargazers_count || 0}</span>
          <h3>${esc(r.name)}</h3>
          <p>${esc(r.description || "Projet GitHub.")}</p>
          <div class="p-links">
            <a class="btn btn-ghost btn-sm" href="${esc(r.html_url)}" target="_blank" rel="noopener">Code ↗</a>
            ${r.homepage ? `<a class="btn btn-primary btn-sm" href="${esc(r.homepage)}" target="_blank" rel="noopener">Démo ↗</a>` : ""}
          </div>
        </article>`).join("")
      : `<p class="empty">Aucun dépôt public à afficher pour le moment.</p>`;
  }

  function filters() {
    const langs = ["Tous", ...new Set(repos.map((r) => r.language).filter(Boolean))];
    $("ghFilters").innerHTML = langs.map((l) => `<button type="button" class="${l === lang ? "on" : ""}" data-l="${esc(l)}">${esc(l)}</button>`).join("");
    $("ghFilters").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.l; filters(); render(); }));
  }

  window.initGithub = async function () {
    const { data, src } = await load();
    repos = data.filter((r) => !r.fork && !(P.githubExclude || []).includes(r.name) && r.name.toLowerCase() !== (P.githubUser + ".github.io").toLowerCase());
    $("ghTabCount").textContent = repos.length;
    $("ghSource").textContent = src === "error"
      ? "Impossible de charger GitHub pour le moment."
      : src === "snapshot" ? "Copie de secours des dépôts." : "Données chargées depuis l'API GitHub.";
    filters(); render();
    $("ghSearch").addEventListener("input", (e) => { query = e.target.value; render(); });
  };
})();
