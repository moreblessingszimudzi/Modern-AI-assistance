/* boots.js: the one place for all boot data.
   index.html shows the first 5 boots (#homeBoots), boots.html shows all of them (#bootGrid).
   Edit names, prices and photo file names here, and both pages update. */
(() => {
  const col = {
    white: "#ffffff",
    silver: "#c7ccd1",
    black: "#0d0f14",
    grey: "#9aa3ab",
    navy: "#1b2c4a",
    blue: "#7f9fc4",
  };

  const boots = [
    {
      name: "SUMMIT OPS",
      type: "HIGH-ALTITUDE BOOT",
      colors: [
        ["BLACK", col.black],
        ["WHITE", col.white],
      ],
      price: "$349.99",
      img: "assets/images/boot-1.jpg",
    },
    {
      name: "GLACIER TREAD",
      type: "ICE-GRIP WINTER BOOT",
      colors: [["GREY", col.grey]],
      price: "$299.99",
      img: "assets/images/boot-2.jpg",
    },
    {
      name: "FROST RUNNER",
      type: "INSULATED TRAIL BOOT",
      colors: [["SILVER", col.silver]],
      price: "$279.99",
      img: "assets/images/boot-3.jpg",
    },
    {
      name: "POLAR SHELL",
      type: "WATERPROOF SNOW BOOT",
      colors: [["WHITE", col.white]],
      price: "$319.99",
      img: "assets/images/boot-4.jpg",
    },
    {
      name: "STEALTH MID",
      type: "LOW-PROFILE COLD BOOT",
      colors: [["BLACK", col.black]],
      price: "$259.99",
      img: "assets/images/boot-5.jpg",
    },
    {
      name: "ICEFIELD HIGH",
      type: "EXTREME COLD BOOT",
      colors: [
        ["BLUE", col.blue],
        ["BLACK", col.black],
      ],
      price: "$389.99",
      img: "assets/images/boot-6.jpg",
    },
    {
      name: "AURORA STEP",
      type: "REFLECTIVE WINTER BOOT",
      colors: [["SILVER", col.silver]],
      price: "$329.99",
      img: "assets/images/boot-7.jpg",
    },
    {
      name: "VOID WALKER",
      type: "OPS SHELL BOOT",
      colors: [
        ["NAVY", col.navy],
        ["BLACK", col.black],
      ],
      price: "$369.99",
      img: "assets/images/boot-8.jpg",
    },
  ];
  window.FRZN_BOOTS = boots;
  function fill(id, list) {
    const grid = document.getElementById(id);
    if (!grid) return; // this page doesn't have that grid, so skip
    list.forEach((p) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div class="card-img"><img src="${p.img}" alt="${p.name} ${p.type}" loading="lazy" onerror="this.style.display='none'"></div>
        <div class="card-info mono">
          <span class="name">${p.name}</span>
          <span class="type">${p.type}</span>
          <div class="colors">${p.colors.map(([l, h]) => `<span><i style="background:${h}"></i>${l}</span>`).join("")}</div>
          <span class="price">${p.price}</span>
          <button class="card-add" data-add data-name="${p.name}" data-price="${p.price.replace(/[$,]/g, "")}" data-img="${p.img}">ADD TO CART +</button>
        </div>`;
      grid.appendChild(card);
    });
  }

  fill("homeBoots", boots.slice(0, 5)); // home page: first 5
  fill("bootGrid", boots); // boots page: all of them
})();
