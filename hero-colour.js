/* hero-colour.js: swaps the hero jacket photo when WHITE or SILVER is chosen.
   SILVER uses the photo already in index.html. Add more colours by adding lines to PHOTOS. */
(() => {
  const model = document.querySelector(".hero-model");
  const row = document.getElementById("colourRow");
  const cartBtn = document.querySelector(".add-cart");
  if (!model || !row) return; // not the home page

  const PHOTOS = {
    SILVER: model.getAttribute("src").replace(/\\/g, "/"), // the photo already on the page
    WHITE: "assets/images/hero-white.png", // save your white photo with this name
  };

  model.style.transition = "opacity 0.25s";
  let token = 0;

  row.addEventListener("click", (e) => {
    const btn = e.target.closest(".opt");
    if (!btn) return;
    const src = PHOTOS[btn.textContent.trim().toUpperCase()];
    if (!src) return;

    const mine = ++token;
    const pre = new Image(); // load first, so we never show a broken picture
    pre.onload = () => {
      if (mine !== token) return; // a newer click already happened
      model.style.opacity = 0;
      setTimeout(() => {
        model.src = src;
        model.style.opacity = 1;
        if (cartBtn) cartBtn.dataset.img = src; // the cart thumbnail follows the colour
      }, 250);
    };
    pre.onerror = () => {}; // photo missing: keep the current one
    pre.src = src;
  });
})();
