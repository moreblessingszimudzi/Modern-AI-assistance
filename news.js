/* news.js: all news articles live here.
   news.html shows every article (#newsGrid), index.html shows the first 3 (#homeNews).
   Edit titles, dates, text and photo names below. These are placeholders. */
(() => {
  const news = [
    {
      tag: "[ DROP ]",
      date: "10 DEC 2026",
      title: "BOOTS ARE COMING",
      text: "SERIES_02 IS ON ITS WAY. WINTER BOOTS BUILT FOR ICE AND ALTITUDE.",
      more: "THE FIRST BOOTS LAND NEXT SEASON. SIGN UP TO THE NEWSLETTER TO BE THE FIRST TO KNOW.",
      img: "assets/images/news-1.jpg",
    },
    {
      tag: "[ RESTOCK ]",
      date: "02 DEC 2026",
      title: "ARTIC 01 IS BACK",
      text: "THE ARTIC 01 PUFFER RETURNS IN WHITE AND SILVER, SIZES S TO XL.",
      more: "PICK YOUR SIZE AND COLOUR ON THE HOME PAGE AND ADD IT TO YOUR CART.",
      img: "assets/images/news-2.jpg",
    },
    {
      tag: "[ FIELD NOTES ]",
      date: "24 NOV 2026",
      title: "INSIDE THE COLD",
      text: "HOW WE THINK ABOUT WARMTH, WEIGHT AND SILENCE WHEN THE TEMPERATURE DROPS.",
      more: "EVERY PANEL AND STITCH IS CHOSEN FOR FUNCTION FIRST. THIS IS A PLACEHOLDER FOR YOUR OWN STORY.",
      img: "assets/images/news-3.jpg",
    },
    {
      tag: "[ MANIFESTO ]",
      date: "15 NOV 2026",
      title: "BUILT FOR THE FEW",
      text: "WE DON'T FOLLOW FASHION. WE ENGINEER GEAR FOR COLD, ALTITUDE AND FUNCTION.",
      more: "READ MORE ON OUR ABOUT US PAGE.",
      img: "assets/images/news-4.jpg",
    },
    {
      tag: "[ PRODUCT ]",
      date: "03 NOV 2026",
      title: "AURORA, UP CLOSE",
      text: "A CLOSER LOOK AT THE AURORA PUFFER: REFLECTIVE FINISH, HEAVY SHIELD FEEL.",
      more: "AURORA IS AVAILABLE NOW IN THE CATALOG.",
      img: "assets/images/news-5.jpg",
    },
    {
      tag: "[ NOTICE ]",
      date: "20 OCT 2026",
      title: "WINTER SHIPPING UPDATE",
      text: "ORDER EARLY. WINTER ORDERS MAY TAKE A LITTLE LONGER TO ARRIVE.",
      more: "REPLACE THIS WITH YOUR REAL SHIPPING TIMES.",
      img: "assets/images/news-6.jpg",
    },
  ];
  window.FRZN_NEWS = news;

  function fill(id, list) {
    const grid = document.getElementById(id);
    if (!grid) return; // this page has no such grid, so skip
    list.forEach((n) => {
      const card = document.createElement("article");
      card.className = "news-card mono";
      card.innerHTML = `
        <div class="news-img"><img src="${n.img}" alt="${n.title}" loading="lazy"
          onerror="this.style.display='none';this.parentNode.classList.add('no-photo')"></div>
        <div class="news-meta"><span>${n.tag}</span><span>${n.date}</span></div>
        <h3>${n.title}</h3>
        <p>${n.text}</p>
        <p class="news-more-text">${n.more}</p>
        <button class="news-toggle">READ MORE +</button>`;
      grid.appendChild(card);
    });
  }

  // READ MORE / READ LESS
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".news-toggle");
    if (!btn) return;
    const open = btn.closest(".news-card").classList.toggle("open");
    btn.textContent = open ? "READ LESS −" : "READ MORE +";
  });

  fill("homeNews", news.slice(0, 3)); // home page: first 3
  fill("newsGrid", news); // news page: all
})();
