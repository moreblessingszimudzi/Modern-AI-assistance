// =========================
// DEFAULT VALUES
// =========================

let selectedSize = "39";
let selectedColor = "WHITE";

// =========================
// ELEMENTS
// =========================

const sizes = document.querySelectorAll(".size-option");
const colors = document.querySelectorAll(".color-option");

const selectionText = document.getElementById("selectionText");

const cartBtn = document.getElementById("cartBtn");

// =========================
// SIZE SELECTOR
// =========================

sizes.forEach((size) => {
  size.addEventListener("click", () => {
    sizes.forEach((item) => item.classList.remove("active"));

    size.classList.add("active");

    selectedSize = size.textContent;

    updateSelection();
  });
});

// default selected
sizes[0].classList.add("active");

// =========================
// COLOR SELECTOR
// =========================

colors.forEach((color) => {
  color.addEventListener("click", () => {
    colors.forEach((item) => item.classList.remove("active"));

    color.classList.add("active");

    selectedColor = color.textContent;

    updateSelection();
  });
});

// default selected
colors[0].classList.add("active");

// =========================
// DISPLAY SELECTION
// =========================

function updateSelection() {
  selectionText.textContent = `Selected: Size ${selectedSize} | ${selectedColor}`;
}

// =========================
// ADD TO CART
// =========================

cartBtn.addEventListener("click", () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    product: "FROST 01™",
    size: selectedSize,
    color: selectedColor,
    price: 499.99,
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  cartBtn.textContent = "ADDED ✓";

  setTimeout(() => {
    cartBtn.textContent = "ADD TO CART";
  }, 2000);
});

// =========================
// PRODUCT CARDS
// =========================

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    const product = card.querySelector("h3").textContent;

    alert(`Opening ${product}`);
  });
});
