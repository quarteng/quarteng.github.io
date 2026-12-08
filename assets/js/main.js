(() => {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("quarteng-theme");
  if (savedTheme) root.dataset.theme = savedTheme;
  const themeButton = document.querySelector(".theme-toggle");
  themeButton?.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    localStorage.setItem("quarteng-theme", next);
  });
  const menuButton = document.querySelector(".mobile-menu");
  const nav = document.querySelector(".top-nav");
  menuButton?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const search = document.querySelector("#doc-search");
  const results = document.querySelector("#search-results");
  const index = [
    ["HTML belge yapısı", "HTML", "docs/html.html#belge-yapisi", "DOCTYPE, html, head ve body"],
    ["HTML semantik etiketler", "HTML", "docs/html.html#semantik", "header, nav, main, article ve footer"],
    ["HTML formlar", "HTML", "docs/html.html#formlar", "input, label, select ve textarea"],
    ["HTML tablolar", "HTML", "docs/html.html#tablolar", "table, thead, tbody, tr, th ve td"],
    ["CSS seçiciler", "CSS", "docs/css.html#seciciler", "class, id, attribute ve pseudo-class"],
    ["CSS box model", "CSS", "docs/css.html#box-model", "content, padding, border ve margin"],
    ["CSS Flexbox", "CSS", "docs/css.html#flexbox", "display flex, justify-content ve align-items"],
    ["CSS Grid", "CSS", "docs/css.html#grid", "grid-template-columns ve gap"],
    ["CSS responsive tasarım", "CSS", "docs/css.html#responsive", "media queries ve mobile-first"],
    ["JavaScript değişkenler", "JavaScript", "docs/javascript.html#degiskenler", "let, const ve veri türleri"],
    ["JavaScript fonksiyonlar", "JavaScript", "docs/javascript.html#fonksiyonlar", "function, parametre ve return"],
    ["JavaScript diziler", "JavaScript", "docs/javascript.html#diziler", "array, map, filter ve find"],
    ["JavaScript DOM", "JavaScript", "docs/javascript.html#dom", "querySelector ve textContent"],
    ["JavaScript asenkron", "JavaScript", "docs/javascript.html#asenkron", "Promise, async, await ve fetch"]
  ];
  function renderResults(query) {
    if (!results) return;
    const q = query.trim().toLocaleLowerCase("tr");
    if (!q) { results.innerHTML = ""; return; }
    const matches = index.filter(item => item.join(" ").toLocaleLowerCase("tr").includes(q)).slice(0, 7);
    results.innerHTML = matches.length ? matches.map(item => `<a class="search-result" href="${item[2]}"><strong>${item[0]}</strong><span>${item[1]} · ${item[3]}</span></a>`).join("") : `<div class="search-result">Eşleşme bulunamadı <span>Başka bir terim dene</span></div>`;
  }
  search?.addEventListener("input", e => renderResults(e.target.value));
  search?.addEventListener("keydown", e => {
    if (e.key === "Enter") results?.querySelector("a")?.click();
  });
})();