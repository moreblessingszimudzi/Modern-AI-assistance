/* menu.js: adds a hamburger button and a full-screen menu for phones.
   The menu is built from the links already in .nav-links, so change the nav once and it updates here. */
(() => {
  const nav = document.querySelector(".nav-links");
  const icons = document.querySelector(".nav-icons");
  if (!nav || !icons) return;

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "menu.css";
  document.head.appendChild(css);

  // hamburger button (shown only on small screens, see menu.css)
  const btn = document.createElement("button");
  btn.className = "sq-btn menu-btn";
  btn.setAttribute("aria-label", "Menu");
  btn.setAttribute("aria-expanded", "false");
  btn.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  icons.appendChild(btn);

  // the menu itself, copied from the nav links
  const links = [...nav.querySelectorAll("a")]
    .map((a, i) => {
      const text = a.textContent.replace(/[\[\]]/g, "").trim();
      const active = a.classList.contains("active") ? ' class="active"' : "";
      return `<a href="${a.getAttribute("href")}"${active}><small>0${i + 1}</small>${text}</a>`;
    })
    .join("");

  const menu = document.createElement("div");
  menu.className = "mnav";
  menu.setAttribute("aria-hidden", "true");
  menu.innerHTML = `
    <div class="mnav-top">
      <a href="index.html" class="logo">FRZN</a>
      <button class="mnav-close" aria-label="Close menu">✕</button>
    </div>
    <nav class="mnav-links">${links}</nav>
    <p class="mnav-foot mono">©2025 FRZN WEAR · ALL RIGHTS RESERVED</p>`;
  document.body.appendChild(menu);

  function set(on) {
    menu.classList.toggle("open", on);
    menu.setAttribute("aria-hidden", String(!on));
    btn.setAttribute("aria-expanded", String(on));
    menu.inert = !on;
    document.body.style.overflow = on ? "hidden" : "";
  }

  set(false);
  btn.addEventListener("click", () => set(true));
  menu.addEventListener("click", (e) => {
    if (e.target.closest(".mnav-close") || e.target.closest(".mnav-links a"))
      set(false);
  });
  document.addEventListener("keydown", (e) => e.key === "Escape" && set(false));
  const desktopQuery = window.matchMedia("(min-width: 901px)");
  const closeOnDesktop = (e) => e.matches && set(false);
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener("change", closeOnDesktop);
  } else {
    desktopQuery.addListener(closeOnDesktop);
  }
})();
