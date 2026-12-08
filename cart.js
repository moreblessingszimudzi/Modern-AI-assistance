/* cart.js: shared by every page. The cart is saved in localStorage. */
(() => {
  const KEY = "frzn-cart";
  const money = (n) =>
    "$" +
    n.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

  let items = [];
  try {
    items = JSON.parse(localStorage.getItem(KEY)) || [];
  } catch (e) {}
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch (e) {}
  };

  const overlay = document.createElement("div");
  overlay.className = "cart-overlay";

  const drawer = document.createElement("aside");
  drawer.className = "cart-drawer";
  drawer.setAttribute("aria-hidden", "true");
  drawer.innerHTML = `
    <div class="cd-head mono"><span>[ YOUR CART ]</span><button class="cd-close" aria-label="Close cart">✕</button></div>
    <div class="cd-items"></div>
    <div class="cd-foot mono">
      <div class="cd-total"><span>TOTAL</span><strong></strong></div>
      <button class="cd-checkout">CHECKOUT</button>
    </div>`;

  const toast = document.createElement("div");
  toast.className = "toast mono";

  document.body.append(overlay, drawer, toast);

  const list = drawer.querySelector(".cd-items");
  const totalEl = drawer.querySelector(".cd-total strong");

  let toastTimer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
  }

  function open(on = true) {
    drawer.classList.toggle("open", on);
    overlay.classList.toggle("open", on);
    drawer.setAttribute("aria-hidden", String(!on));
  }

  function render() {
    const count = items.reduce((a, i) => a + i.qty, 0);
    const total = items.reduce((a, i) => a + i.qty * i.price, 0);

    document.querySelectorAll('[aria-label="Cart"]').forEach((btn) => {
      let b = btn.querySelector(".badge");
      if (!b) {
        b = document.createElement("span");
        b.className = "badge";
        btn.appendChild(b);
      }
      b.textContent = count;
      b.hidden = !count;
    });

    list.innerHTML = items.length
      ? items
          .map(
            (i, idx) => `
        <div class="cd-row" data-i="${idx}">
          <img src="${esc(i.img || "")}" alt="">
          <div class="cd-info mono">
            <b>${esc(i.name)}</b>
            ${i.options ? `<small>${esc(i.options)}</small>` : ""}
            <div class="cd-qty">
              <button data-act="dec" aria-label="Less">−</button>
              <span>${i.qty}</span>
              <button data-act="inc" aria-label="More">+</button>
            </div>
          </div>
          <div class="cd-side mono">
            <span>${money(i.price * i.qty)}</span>
            <button data-act="rm">REMOVE</button>
          </div>
        </div>`,
          )
          .join("")
      : `<p class="cd-empty mono">NOTHING HERE YET.</p>`;

    totalEl.textContent = money(total);
    save();
  }

  function add(p) {
    const found = items.find(
      (i) =>
        i.name === p.name && i.options === p.options && i.price === p.price,
    );
    found ? found.qty++ : items.push({ ...p, qty: 1 });
    render();
    say(`${p.name} ADDED TO CART`);
  }

  function addFromEl(el) {
    const rows = (el.dataset.rows || "").split(",").filter(Boolean);
    const picked = rows
      .map((id) => {
        const active = document.querySelector(`#${id} .opt.active`);
        return active ? active.textContent.trim() : "";
      })
      .filter(Boolean);
    add({
      name: el.dataset.name,
      price: parseFloat(el.dataset.price),
      img: el.dataset.img || "",
      options: picked.join(" / "),
    });
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest('[aria-label="Cart"]')) return open(true);
    const btn = e.target.closest("[data-add]");
    if (btn) {
      e.preventDefault();
      addFromEl(btn);
    }
  });

  drawer.addEventListener("click", (e) => {
    if (e.target.closest(".cd-close")) return open(false);
    if (e.target.closest(".cd-checkout"))
      return say(items.length ? "CHECKOUT COMING SOON" : "YOUR CART IS EMPTY");

    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const idx = +btn.closest(".cd-row").dataset.i;
    const it = items[idx];
    if (btn.dataset.act === "inc") it.qty++;
    if (btn.dataset.act === "dec") it.qty--;
    if (btn.dataset.act === "rm" || it.qty <= 0) items.splice(idx, 1);
    render();
  });

  overlay.addEventListener("click", () => open(false));
  document.addEventListener(
    "keydown",
    (e) => e.key === "Escape" && open(false),
  );

  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    try {
      items = JSON.parse(e.newValue) || [];
    } catch (err) {
      items = [];
    }
    render();
  });

  window.Cart = { add, open };
  render();
})();
