/* filters.js: makes the FILTERS buttons work (colour + price sort).
   It reads the product cards already on the page, so it needs no product data of its own.
   Load it AFTER fashion.js (and boots.js on the boots page). */
(() => {
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "filters.css";
  document.head.appendChild(css);

  const BASE = [
    ["WHITE", "#ffffff"],
    ["BLACK", "#0d0f14"],
    ["BLUE", "#7f9fc4"],
    ["SILVER", "#c7ccd1"],
    ["GREY", "#9aa3ab"],
    ["NAVY", "#1b2c4a"],
  ];

  // button id -> grid ids (the first one found on the page is used)
  const PAIRS = [
    ["filtersBtn", ["productGrid", "bootGrid"]],
    ["invFilters", ["invGrid"]],
  ];

  const priceOf = (c) =>
    parseFloat(
      ((c.querySelector(".price") || {}).textContent || "0").replace(
        /[^0-9.]/g,
        "",
      ),
    ) || 0;
  const colorsOf = (c) =>
    [...c.querySelectorAll(".colors span")].map((s) =>
      s.textContent.trim().toUpperCase(),
    );

  function setup(btn, grid) {
    const cards = [...grid.querySelectorAll(".card")];
    if (!cards.length) return;
    cards.forEach((c, i) => (c.dataset.order = i)); // remember the original order
    const state = { colors: new Set(), sort: "default" };

    // only offer colours that really exist on these cards
    const present = BASE.filter(([name]) =>
      cards.some((c) => colorsOf(c).some((l) => l.includes(name))),
    );

    const panel = document.createElement("div");
    panel.className = "flt mono";
    panel.innerHTML = `
      <div class="flt-group"><span class="flt-label">COLOUR</span>
        ${present.map(([n, hex]) => `<button class="flt-chip" data-color="${n}"><i style="background:${hex}"></i>${n}</button>`).join("")}
      </div>
      <div class="flt-group"><span class="flt-label">SORT</span>
        <button class="flt-chip on" data-sort="default">DEFAULT</button>
        <button class="flt-chip" data-sort="asc">PRICE ↑</button>
        <button class="flt-chip" data-sort="desc">PRICE ↓</button>
      </div>
      <div class="flt-foot"><span class="flt-count"></span><button class="flt-reset">RESET</button></div>`;
    grid.parentElement.insertBefore(panel, grid);
    const count = panel.querySelector(".flt-count");

    function apply() {
      const sorted = [...cards].sort((a, b) =>
        state.sort === "asc"
          ? priceOf(a) - priceOf(b)
          : state.sort === "desc"
            ? priceOf(b) - priceOf(a)
            : a.dataset.order - b.dataset.order,
      );
      let shown = 0;
      sorted.forEach((c) => {
        const ok =
          !state.colors.size ||
          colorsOf(c).some((l) => [...state.colors].some((n) => l.includes(n)));
        c.classList.toggle("flt-hide", !ok);
        if (ok) shown++;
        grid.appendChild(c); // re-appending puts the cards in the new order
      });
      count.textContent = shown
        ? `SHOWING ${shown} OF ${cards.length}`
        : "NO MATCH. TRY RESET.";
      panel
        .querySelectorAll("[data-color]")
        .forEach((b) =>
          b.classList.toggle("on", state.colors.has(b.dataset.color)),
        );
      panel
        .querySelectorAll("[data-sort]")
        .forEach((b) =>
          b.classList.toggle("on", b.dataset.sort === state.sort),
        );
    }

    panel.addEventListener("click", (e) => {
      const chip = e.target.closest(".flt-chip");
      if (chip && chip.dataset.color) {
        const n = chip.dataset.color;
        state.colors.has(n) ? state.colors.delete(n) : state.colors.add(n);
      } else if (chip && chip.dataset.sort) {
        state.sort = chip.dataset.sort;
      } else if (e.target.closest(".flt-reset")) {
        state.colors.clear();
        state.sort = "default";
      } else return;
      apply();
    });

    btn.addEventListener("click", () => {
      const open = panel.classList.toggle("open");
      btn.classList.toggle("active", open); // keeps the button colour in step with the panel
    });

    apply();
  }

  PAIRS.forEach(([btnId, gridIds]) => {
    const btn = document.getElementById(btnId);
    const grid = gridIds.map((id) => document.getElementById(id)).find(Boolean);
    if (btn && grid) setup(btn, grid);
  });
})();
