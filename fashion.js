// Size / colour selection
["sizeRow", "colourRow"].forEach((id) => {
  const row = document.getElementById(id);
  row.querySelectorAll(".opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      row.querySelectorAll(".opt").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
});

/* SECTION 2 */
// ---------- colour dots ----------
const C = {
  white: "#ffffff",
  blue: "#7f9fc4",
  silver: "#c7ccd1",
  black: "#0d0f14",
  grey: "#9aa3ab",
  navy: "#1b2c4a",
  gloss: "#8fb0d6",
};

// ---------- products ----------
const products = [
  {
    name: "AURORA SILVER",
    type: "REFLECTIVE PUFFER JACKET",
    colors: [
      ["WHITE", C.white],
      ["BLUE", C.blue],
    ],
    price: "$999.99",
    img: "assets/images/image p1.jpg",
  },

  {
    name: "ORBIT SILVER",
    type: "HIGH-GLOSS PUFFER",
    colors: [["SILVER", C.silver]],
    price: "$1,299.99",
    img: "assets/images/image p2.jpg",
  },

  {
    name: "STEALTH BLACK",
    type: "HEAVY SHIELD PUFFER",
    colors: [
      ["BLACK", C.black],
      ["WHITE", C.white],
    ],
    price: "$1,199.99",
    img: "assets/images/image p3.jpg",
  },

  {
    name: "GLACIER WHITE",
    type: "INSULATED PUFFER JACKET",
    colors: [["GREY", C.grey]],
    price: "$1,299.99",
    img: "assets/images/image p4.jpg",
  },

  {
    name: "POLAR GLOSS",
    type: "BLUE PUFFER JACKET",
    colors: [["BLUE GLOSS", C.gloss]],
    price: "$899.99",
    img: "assets/images/image p5.jpg",
  },

  {
    name: "STEALTH BLACK",
    type: "HEAVY PUFFER JACKET",
    colors: [
      ["NAVY BLUE", C.navy],
      ["BLACK", C.black],
    ],
    price: "$1,199.99",
    img: "assets/images/image p6.jpg",
  },

  {
    name: "ICEFIELD BLUE",
    type: "TECH PUFFER JACKET",
    colors: [["BLUE", C.blue]],
    price: "$999.99",
    img: "assets/images/image p7.jpg",
  },

  {
    name: "POLAR WHITE",
    type: "SHELL PUFFER JACKET",
    colors: [["WHITE", C.white]],
    price: "$1,499.99",
    img: "assets/images/image p8.jpg",
  },
];

// ---------- render ----------
const grid = document.getElementById("productGrid");

products.forEach((p) => {
  const card = document.createElement("article");
  card.className = "card";

  card.innerHTML = `
    <div class="card-img">
      <img src="${p.img}" alt="${p.name} ${p.type}" loading="lazy">
    </div>
    <div class="card-info mono">
      <span class="name">${p.name}</span>
      <span class="type">${p.type}</span>
      <div class="colors">
        ${p.colors
          .map(
            ([label, hex]) =>
              `<span><i style="background:${hex}"></i>${label}</span>`,
          )
          .join("")}
      </div>
      <span class="price">${p.price}</span>
    </div>
  `;

  grid.appendChild(card);
});

// ---------- filters button (visual toggle for now) ----------
document.getElementById("filtersBtn").addEventListener("click", (e) => {
  e.currentTarget.classList.toggle("active");
});

// ANOTHER SECTIONS

// ================= SECTION 7: INVENTORY =================
const inventory = [
  {
    name: "FROST BLUE",
    type: "UNIT PUFFER JACKET",
    colors: [
      ["FROST BLUE", "#6f93bd"],
      ["COLD BLUE", "#9ec0e0"],
    ],
    price: "$999.99",
    img: "assets/images/inv-1.jpg",
  },

  {
    name: "LITE FIELD",
    type: "WHITE PUFFER JACKET",
    colors: [["WHITE", C.white]],
    price: "$1,299.99",
    img: "assets/images/inv-2.jpg",
  },

  {
    name: "GLACIAL BLUE",
    type: "REFLECTIVE PUFFER JACKET",
    colors: [["ICEFIELD BLUE", C.blue]],
    price: "$899.99",
    img: "assets/images/inv-3.jpg",
  },

  {
    name: "VOID BLACK",
    type: "OPS PUFFER JACKET",
    colors: [
      ["DARK BLACK", C.black],
      ["WHITE", C.white],
    ],
    price: "$1,599.99",
    img: "assets/images/inv-4.jpg",
  },

  {
    name: "SILVER REFLECTOR",
    type: "X PUFFER JACKET",
    colors: [
      ["GREY", C.grey],
      ["WHITE", C.white],
    ],
    price: "$1,399.99",
    img: "assets/images/inv-5.jpg",
  },
];

const invGrid = document.getElementById("invGrid");

inventory.forEach((p) => {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <div class="card-img">
      <img src="${p.img}" alt="${p.name} ${p.type}" loading="lazy">
    </div>
    <div class="card-info mono">
      <span class="name">${p.name}</span>
      <span class="type">${p.type}</span>
      <div class="colors">
        ${p.colors
          .map(
            ([label, hex]) =>
              `<span><i style="background:${hex}"></i>${label}</span>`,
          )
          .join("")}
      </div>
      <span class="price">${p.price}</span>
    </div>
  `;
  invGrid.appendChild(card);
});

document.getElementById("invFilters").addEventListener("click", (e) => {
  e.currentTarget.classList.toggle("active");
});
