// Size / colour selection
["sizeRow", "colourRow"].forEach((id) => {
  const row = document.getElementById(id);
  if (!row) return;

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

if (grid)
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
            <button class="card-add" data-add data-name="${p.name}" data-price="${p.price.replace(/[$,]/g, "")}" data-img="${p.img}">ADD TO CART +</button>
    </div>
  `;

    grid.appendChild(card);
  });

// ---------- filters button (visual toggle for now) ----------
document.getElementById("filtersBtn")?.addEventListener("click", (e) => {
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
    img: "assets/images/inv 1 img.png",
  },

  {
    name: "LITE FIELD",
    type: "WHITE PUFFER JACKET",
    colors: [["WHITE", C.white]],
    price: "$1,299.99",
    img: "assets/images/inv 2.png",
  },

  {
    name: "GLACIAL BLUE",
    type: "REFLECTIVE PUFFER JACKET",
    colors: [["ICEFIELD BLUE", C.blue]],
    price: "$899.99",
    img: "assets/images/inv 3.png",
  },

  {
    name: "VOID BLACK",
    type: "OPS PUFFER JACKET",
    colors: [
      ["DARK BLACK", C.black],
      ["WHITE", C.white],
    ],
    price: "$1,599.99",
    img: "assets/images/inv 4.png",
  },

  {
    name: "SILVER REFLECTOR",
    type: "X PUFFER JACKET",
    colors: [
      ["GREY", C.grey],
      ["WHITE", C.white],
    ],
    price: "$1,399.99",
    img: "assets/images/inv 5.png",
  },
];

const invGrid = document.getElementById("invGrid");

if (invGrid)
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
            <button class="card-add" data-add data-name="${p.name}" data-price="${p.price.replace(/[$,]/g, "")}" data-img="${p.img}">ADD TO CART +</button>
    </div>
  `;
    invGrid.appendChild(card);
  });

document.getElementById("invFilters")?.addEventListener("click", (e) => {
  e.currentTarget.classList.toggle("active");
});

// ================= MANIFESTO: CARD ROTATION =================
(function () {
  const wrap = document.querySelector(".m-cards");
  if (!wrap) return;

  const DUR = 900; // slide time (ms)
  const EASE = "cubic-bezier(.65, 0, .25, 1)";
  const GAP = 3200; // time between rotations (ms)
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let busy = false;
  let timer = null;

  // dir = 1  → every card moves one slot to the left (right card becomes the big one)
  // dir = -1 → every card moves one slot to the right
  function rotate(dir = 1) {
    if (busy) return;
    busy = true;

    const cards = [...wrap.children];
    const before = cards.map((c) => c.getBoundingClientRect()); // FIRST

    // reorder the cards in the DOM
    if (dir === 1) wrap.appendChild(wrap.firstElementChild);
    else wrap.insertBefore(wrap.lastElementChild, wrap.firstElementChild);

    // the middle slot is always the big card
    [...wrap.children].forEach((c, i) => {
      c.classList.toggle("main", i === 1);
      c.classList.toggle("small", i !== 1);
    });

    // animate each card from its old spot to its new one   // LAST + PLAY
    cards.forEach((card, i) => {
      const a = before[i];
      const b = card.getBoundingClientRect();
      const dx = a.left - b.left;
      const dy = a.top - b.top;
      const sx = a.width / b.width;
      const sy = a.height / b.height;

      card.animate(
        [
          {
            transformOrigin: "0 0",
            transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
          },
          { transformOrigin: "0 0", transform: "none" },
        ],
        { duration: DUR, easing: EASE },
      );

      // counter-scale the photo so it never looks stretched
      card.querySelector("img").animate(
        [
          { transformOrigin: "0 0", transform: `scale(${1 / sx}, ${1 / sy})` },
          { transformOrigin: "0 0", transform: "none" },
        ],
        { duration: DUR, easing: EASE },
      );
    });

    setTimeout(() => {
      busy = false;
    }, DUR);
  }

  function start() {
    if (reduce) return;
    stop();
    timer = setInterval(() => rotate(1), GAP);
  }
  function stop() {
    clearInterval(timer);
  }

  // click a side card to bring it to the centre
  wrap.addEventListener("click", (e) => {
    const card = e.target.closest(".m-card");
    if (!card || card.classList.contains("main")) return;
    rotate(card === wrap.firstElementChild ? -1 : 1);
    start();
  });

  // pause on hover
  wrap.addEventListener("mouseenter", stop);
  wrap.addEventListener("mouseleave", start);

  // swipe / drag
  let startX = null;
  wrap.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
    stop();
  });
  window.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) rotate(dx < 0 ? 1 : -1);
    start();
  });

  // only run while the section is on screen
  new IntersectionObserver(
    ([entry]) => {
      entry.isIntersecting ? start() : stop();
    },
    { threshold: 0.3 },
  ).observe(wrap);
})();

// ================= SECTION 8: FOOTER =================

// 1. make "FRZN PUFFERS" span exactly the panel width, on any screen
function fitGiant() {
  const h = document.querySelector(".f-giant h2");
  if (!h) return;
  const target = h.parentElement.clientWidth * 0.922;
  h.style.fontSize = "100px";
  const natural = h.getBoundingClientRect().width;
  h.style.fontSize = (100 * target) / natural + "px";
}
document.fonts.ready.then(fitGiant);
window.addEventListener("resize", fitGiant);

// 3. newsletter (visual only for now)
const newsForm = document.getElementById("newsForm");
if (newsForm) {
  newsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = newsForm.querySelector("input");
    input.value = "";
    input.placeholder = "THANK YOU";
  });
}
// ================= JUMPERS: REMOVE THE SQUARE BACKGROUND =================
function cutOutBackground(img, tol = 40) {
  const w = img.naturalWidth,
    h = img.naturalHeight;
  if (!w) return;

  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0);

  let imgData;
  try {
    imgData = ctx.getImageData(0, 0, w, h);
  } catch (e) {
    console.warn("Open the site through Live Server, not file://", e);
    return;
  }

  const px = imgData.data;

  // background colour = average of the 4 corners
  const corners = [
    0,
    (w - 1) * 4,
    (h - 1) * w * 4,
    ((h - 1) * w + (w - 1)) * 4,
  ];
  let br = 0,
    bg = 0,
    bb = 0;
  corners.forEach((i) => {
    br += px[i];
    bg += px[i + 1];
    bb += px[i + 2];
  });
  br /= 4;
  bg /= 4;
  bb /= 4;

  const dist = (i) => Math.hypot(px[i] - br, px[i + 1] - bg, px[i + 2] - bb);
  const lo = tol,
    hi = tol * 1.6; // solid-cut and feather limits

  const seen = new Uint8Array(w * h);
  const stack = [];
  const push = (x, y) => {
    const p = y * w + x;
    if (!seen[p] && dist(p * 4) < hi) {
      seen[p] = 1;
      stack.push(p);
    }
  };

  // start from every edge pixel and spread inwards
  for (let x = 0; x < w; x++) {
    push(x, 0);
    push(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    push(0, y);
    push(w - 1, y);
  }

  while (stack.length) {
    const p = stack.pop();
    const x = p % w,
      y = (p / w) | 0;
    const d = dist(p * 4);
    px[p * 4 + 3] = d < lo ? 0 : Math.round(((d - lo) / (hi - lo)) * 255);
    if (x > 0) push(x - 1, y);
    if (x < w - 1) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y < h - 1) push(x, y + 1);
  }

  ctx.putImageData(imgData, 0, 0);
  img.src = c.toDataURL("image/png");
}

document.querySelectorAll(".jumper").forEach((img) => {
  const run = () => cutOutBackground(img, 40);
  img.complete ? run() : img.addEventListener("load", run, { once: true });
});

// ================= FOOTER: PHONES RISE INTO VIEW =================
(function () {
  const footer = document.getElementById("footer");
  if (!footer) return;

  const phones = footer.querySelectorAll(".phone");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;

  footer.classList.add("armed");
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      phones.forEach((p) => p.classList.add("in"));
      io.disconnect();
    },
    { threshold: 0.25 },
  );
  io.observe(footer.querySelector(".f-mountain"));
})();
document.head.appendChild(
  Object.assign(document.createElement("script"), { src: "newsletter.js" }),
);
