/* checkout.js: turns the CHECKOUT button into an order form.
   The order is emailed to you through Web3Forms (same key as the newsletter).
   It does NOT take payment: you confirm stock, delivery and payment with the customer. */
(() => {
  const ACCESS_KEY = "06aeb3d5-8a5b-40b2-b138-7c6cdca481a6";
  const CART_KEY = "frzn-cart";

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "checkout.css";
  document.head.appendChild(css);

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
  const readCart = () => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (e) {
      return [];
    }
  };

  let box,
    current = [],
    sending = false;

  function close() {
    if (!box) return;
    box.classList.remove("open");
    document.body.style.overflow = "";
  }

  function render() {
    const total = current.reduce((a, i) => a + i.price * i.qty, 0);
    box.innerHTML = `
      <div class="co-bg"></div>
      <div class="co-panel mono">
        <div class="co-head"><span>[ CHECKOUT ]</span><button class="co-x" aria-label="Close checkout">✕</button></div>
        <div class="co-sum">
          ${current
            .map(
              (i) => `
            <div class="co-line">
              <span>${esc(i.name)} × ${i.qty}${i.options ? `<small>${esc(i.options)}</small>` : ""}</span>
              <span>${money(i.price * i.qty)}</span>
            </div>`,
            )
            .join("")}
          <div class="co-total"><span>TOTAL</span><span>${money(total)}</span></div>
        </div>
        <form id="coForm">
          <label class="co-field"><span>FULL NAME</span><input name="name" required autocomplete="name"></label>
          <label class="co-field"><span>EMAIL</span><input name="email" type="email" required autocomplete="email"></label>
          <label class="co-field"><span>PHONE</span><input name="phone" type="tel" required autocomplete="tel"></label>
          <label class="co-field"><span>DELIVERY ADDRESS</span><textarea name="address" rows="3" required autocomplete="street-address"></textarea></label>
          <label class="co-field"><span>NOTES (OPTIONAL)</span><input name="notes"></label>
          <p class="co-note">THIS SENDS YOUR ORDER REQUEST TO US. NO PAYMENT IS TAKEN NOW. WE WILL CONTACT YOU TO CONFIRM STOCK, DELIVERY COST AND PAYMENT. YOUR DETAILS ARE USED TO PROCESS THIS ORDER.</p>
          <button class="co-submit" type="submit">PLACE ORDER REQUEST</button>
          <p class="co-msg"></p>
        </form>
      </div>`;
  }

  function open(items) {
    if (!box) {
      box = document.createElement("div");
      box.className = "co";
      document.body.appendChild(box);
      box.addEventListener("click", (e) => {
        if (e.target.closest(".co-bg, .co-x, .co-close")) close();
      });
      box.addEventListener("submit", submit);
    }
    current = items;
    if (window.Cart) window.Cart.open(false); // close the cart drawer
    render();
    box.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  async function submit(e) {
    e.preventDefault();
    if (sending) return;
    const form = e.target;
    const f = Object.fromEntries(new FormData(form));
    const msg = form.querySelector(".co-msg");
    const btn = form.querySelector(".co-submit");

    const ref = "FRZN-" + Date.now().toString(36).toUpperCase().slice(-6);
    const total = current.reduce((a, i) => a + i.price * i.qty, 0);
    const lines = current
      .map(
        (i, n) =>
          `${n + 1}. ${i.name}${i.options ? " (" + i.options + ")" : ""} x${i.qty} = ${money(i.price * i.qty)}`,
      )
      .join("\n");
    const message =
      `ORDER ${ref}\n\n${lines}\n\nTOTAL: ${money(total)} (delivery not included)\n\n` +
      `NAME: ${f.name}\nEMAIL: ${f.email}\nPHONE: ${f.phone}\nADDRESS: ${f.address}\nNOTES: ${f.notes || "-"}`;

    sending = true;
    btn.disabled = true;
    msg.textContent = "SENDING...";
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "New FRZN order " + ref,
          from_name: "FRZN Website",
          name: f.name,
          email: f.email,
          phone: f.phone,
          message: message,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || "send failed");

      // success: empty the cart (cart.js listens for this event) and show the confirmation
      try {
        localStorage.setItem(CART_KEY, "[]");
      } catch (err) {}
      window.dispatchEvent(
        new StorageEvent("storage", { key: CART_KEY, newValue: "[]" }),
      );
      form.parentElement.innerHTML = `
        <div class="co-done">
          <h3>ORDER RECEIVED</h3>
          <p>REFERENCE ${ref}<br>WE WILL CONTACT YOU SHORTLY TO CONFIRM YOUR ORDER AND ARRANGE PAYMENT.</p>
          <button class="co-close">CLOSE</button>
        </div>`;
    } catch (err) {
      console.error("Checkout error:", err);
      msg.textContent = "COULD NOT SEND. CHECK YOUR CONNECTION AND TRY AGAIN.";
      btn.disabled = false;
    } finally {
      sending = false;
    }
  }

  // Capture phase: runs before cart.js, so we can replace its "coming soon" message.
  document.addEventListener(
    "click",
    (e) => {
      if (!e.target.closest(".cd-checkout")) return;
      const items = readCart();
      if (!items.length) return; // empty cart: let cart.js show its own message
      e.stopPropagation();
      open(items);
    },
    true,
  );

  document.addEventListener("keydown", (e) => e.key === "Escape" && close());
})();
