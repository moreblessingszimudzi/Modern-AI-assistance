/* search.js: makes the search icon work on every page.
   It searches pages, puffers (fashion.js), boots (boots.js) and news (news.js). */
(() => {
  // load its own stylesheet so you only add one line per page
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "search.css";
  document.head.appendChild(css);

  const PAGES = [
    {
      title: "HOME",
      sub: "HERO + COLLECTION ARTIC 01",
      href: "index.html",
      keys: "home start hero artic",
    },
    {
      title: "CATALOG",
      sub: "NEW COLLECTION + COLD OPS INVENTORY",
      href: "catalog.html",
      keys: "catalog collection inventory shop",
    },
    {
      title: "PUFFERS",
      sub: "WHEN THE COLD HITS",
      href: "puffers.html",
      keys: "puffers puffer jacket cold",
    },
    {
      title: "BOOTS",
      sub: "WINTER BOOTS",
      href: "boots.html",
      keys: "boots boot winter",
    },
    {
      title: "ABOUT US",
      sub: "MANIFESTO",
      href: "about.html",
      keys: "about manifesto brand story",
    },
    {
      title: "NEWS",
      sub: "DROPS, RESTOCKS, FIELD NOTES",
      href: "news.html",
      keys: "news drops restock notes",
    },
  ];

  // featured products that are not in a product list
  const EXTRA = [
    {
      name: "ARTIC 01",
      type: "PUFFER JACKET",
      colors: [["WHITE"], ["SILVER"]],
      price: "$899.99",
      img: "assets/images/Designer 1.png",
      kind: "PUFFER",
      href: "index.html",
    },
    {
      name: "AURORA",
      type: "PUFFER JACKET",
      colors: [],
      price: "$1,999",
      img: "assets/images/Aurora image.jpg",
      kind: "PUFFER",
      href: "catalog.html",
    },
    {
      name: "COLD MODE 01",
      type: "PUFFER JACKET",
      colors: [],
      price: "$999.99",
      img: "assets/images/sec 6 jacket img.png",
      kind: "PUFFER",
      href: "puffers.html",
    },
    {
      name: "ALTITUDE",
      type: "FLAGSHIP BOOT",
      colors: [],
      price: "$449.99",
      img: "assets/images/boot-feature.jpg",
      kind: "BOOT",
      href: "boots.html",
    },
  ];

  let box,
    input,
    list,
    index = [],
    current = [];

  // built each time the search opens, so it always has the latest data
  function buildIndex() {
    const out = PAGES.map((p) => ({
      kind: "PAGE",
      title: p.title,
      sub: p.sub,
      href: p.href,
      key: (p.title + " " + p.sub + " " + p.keys).toLowerCase(),
    }));
    const addProducts = (items, kind, href) =>
      (items || []).forEach((p) =>
        out.push({
          kind: p.kind || kind,
          title: p.name,
          sub: p.type + " · " + p.price,
          href: p.href || href,
          img: p.img,
          product: p,
          key: [
            p.name,
            p.type,
            (p.colors || []).map((c) => c[0]).join(" "),
            p.kind || kind,
          ]
            .join(" ")
            .toLowerCase(),
        }),
      );
    addProducts(EXTRA, "PUFFER", "index.html");
    addProducts(
      typeof products !== "undefined" ? products : [],
      "PUFFER",
      "catalog.html",
    );
    addProducts(
      typeof inventory !== "undefined" ? inventory : [],
      "PUFFER",
      "catalog.html",
    );
    addProducts(window.FRZN_BOOTS, "BOOT", "boots.html");
    (window.FRZN_NEWS || []).forEach((n) =>
      out.push({
        kind: "NEWS",
        title: n.title,
        sub: n.date + " · " + n.tag,
        href: "news.html",
        img: n.img,
        key: [n.title, n.text, n.tag, "news"].join(" ").toLowerCase(),
      }),
    );
    return out;
  }

  function build() {
    box = document.createElement("div");
    box.className = "srch";
    box.innerHTML = `
      <div class="srch-bg"></div>
      <div class="srch-panel mono">
        <div class="srch-bar">
          <input type="search" placeholder="SEARCH PUFFERS, BOOTS, NEWS..." aria-label="Search the site" autocomplete="off">
          <button class="srch-x" aria-label="Close search">✕</button>
        </div>
        <div class="srch-list"></div>
      </div>`;
    document.body.appendChild(box);
    input = box.querySelector("input");
    list = box.querySelector(".srch-list");

    input.addEventListener("input", () => render(input.value));
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && current[0]) location.href = current[0].href; // Enter opens the top result
    });
    box.addEventListener("click", (e) => {
      if (e.target.closest(".srch-bg, .srch-x")) return close();
      const btn = e.target.closest(".srch-add");
      if (btn && window.Cart) {
        const p = current[+btn.dataset.i].product;
        window.Cart.add({
          name: p.name,
          price: parseFloat(p.price.replace(/[$,]/g, "")),
          img: p.img,
          options: "",
        });
        btn.textContent = "ADDED ✓";
        setTimeout(() => (btn.textContent = "ADD +"), 1200);
      }
    });
  }

  function render(q) {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    let hits = words.length
      ? index.filter((i) => words.every((w) => i.key.includes(w)))
      : index.filter((i) => i.kind === "PAGE");
    const label = words.length
      ? hits.length + (hits.length === 1 ? " RESULT" : " RESULTS")
      : "QUICK LINKS";
    current = hits = hits.slice(0, 8);
    list.innerHTML =
      `<p class="srch-count">[ ${label} ]</p>` +
      (hits.length
        ? hits
            .map(
              (h, i) => `
        <div class="srch-row">
          <a class="srch-main" href="${h.href}">
            ${h.img ? `<img class="srch-thumb" src="${h.img}" alt="" onerror="this.style.display='none'">` : `<span class="srch-ph">→</span>`}
            <span class="srch-text">
              <span class="srch-kind">[ ${h.kind} ]</span>
              <span class="srch-title">${h.title}</span>
              <span class="srch-sub">${h.sub}</span>
            </span>
          </a>
          ${h.product ? `<button class="srch-add" data-i="${i}">ADD +</button>` : ""}
        </div>`,
            )
            .join("")
        : `<p class="srch-empty">NOTHING FOUND. TRY "PUFFER", "BOOT" OR "AURORA".</p>`);
  }

  function open() {
    if (!box) build();
    index = buildIndex();
    box.classList.add("open");
    document.body.style.overflow = "hidden";
    input.value = "";
    render("");
    input.focus();
  }
  function close() {
    if (!box) return;
    box.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest('[aria-label="Search"]')) open();
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && close());
})();
