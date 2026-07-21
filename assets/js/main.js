const PRODUCTS = {
  "airwave-x1": { name: "AIRWAVE X1", eyebrow: "SIGNATURE WIRELESS", price: 389000, image: "assets/images/hero-headset.jpg", color: "Obsidian Black", colors: [{ name: "Obsidian Black", hex: "#161616" }, { name: "Silver Mist", hex: "#b9bab7" }, { name: "Sandstone", hex: "#c3ad91" }], description: "도시의 소음을 지우고 음악의 결만 남기는 플래그십 무선 헤드셋.", specs: ["Adaptive ANC 2.0", "48시간 배터리", "40mm 바이오셀룰로오스 드라이버"] },
  "studio-pro": { name: "STUDIO PRO", eyebrow: "REFERENCE SOUND", price: 429000, image: "assets/images/studio-headset.jpg", color: "Graphite", colors: [{ name: "Graphite", hex: "#353638" }, { name: "Midnight Blue", hex: "#222b3a" }], description: "레코딩 스튜디오의 정확도와 장시간 착용감을 일상으로 가져왔습니다.", specs: ["Hi-Res Audio", "유선·무선 듀얼 모드", "메모리폼 이어쿠션"] },
  "cloud-neo": { name: "CLOUD NEO", eyebrow: "EVERYDAY LIGHT", price: 269000, image: "assets/images/white-headset.jpg", color: "Cloud White", colors: [{ name: "Cloud White", hex: "#e8e7df" }, { name: "Soft Sage", hex: "#929c8d" }], description: "가벼운 무게와 깨끗한 사운드로 출근부터 여행까지 함께합니다.", specs: ["245g 초경량", "36시간 배터리", "멀티포인트 연결"] },
  "pulse-one": { name: "PULSE ONE", eyebrow: "BOLD PERFORMANCE", price: 319000, image: "assets/images/studio-headset.jpg", color: "Volt Black", colors: [{ name: "Volt Black", hex: "#111111" }, { name: "Neon Lime", hex: "#c9ff35" }], description: "강한 저음과 낮은 지연으로 게임과 라이브 퍼포먼스에 최적화했습니다.", specs: ["35ms 로우 레이턴시", "공간 음향", "탈착식 빔포밍 마이크"] }
};

const won = (value) => `${value.toLocaleString("ko-KR")}원`;

function headerMarkup(light) {
  return `<header class="site-header${light ? " is-light" : ""}">
    <div class="header-inner">
      <a class="brand" href="index.html" aria-label="AURALAB 홈">AURA<span>LAB</span></a>
      <nav class="desktop-nav" aria-label="주요 메뉴"><a href="products.html">헤드셋</a><a href="technology.html">기술</a><a href="support.html">지원</a></nav>
      <div class="header-actions">
        <button class="search-button header-icon" type="button" aria-expanded="false" aria-controls="site-search" aria-label="제품 검색 열기"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="5.8"></circle><path d="m15.2 15.2 4.3 4.3"></path></svg></button>
        <a class="header-icon" href="cart.html" aria-label="장바구니"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 8.5h13l-1 11h-11l-1-11Z"></path><path d="M9 8.5V6.8a3 3 0 0 1 6 0v1.7"></path></svg></a>
        <button class="menu-button header-icon" type="button" aria-expanded="false" aria-label="메뉴 열기"><svg class="menu-open-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg><svg class="menu-close-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"></path></svg></button>
      </div>
    </div>
    <div class="mobile-panel"><a href="products.html">헤드셋 <span>01</span></a><a href="technology.html">기술 <span>02</span></a><a href="support.html">지원 <span>03</span></a></div>
    <div class="site-search" id="site-search" aria-hidden="true">
      <div class="search-shell" role="dialog" aria-modal="true" aria-labelledby="search-title">
        <div class="search-heading"><div><span class="eyebrow dark">SEARCH / AURALAB</span><h2 id="search-title">FIND YOUR SOUND.</h2></div><button class="search-close" type="button" aria-label="검색 닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"></path></svg></button></div>
        <form class="search-form" role="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="5.8"></circle><path d="m15.2 15.2 4.3 4.3"></path></svg><input type="search" data-site-search-input placeholder="제품명이나 특징을 검색하세요" aria-label="제품 검색어" autocomplete="off"></form>
        <div class="search-keywords" aria-label="추천 검색어"><span>QUICK SEARCH</span><button type="button" data-search-term="무선">무선</button><button type="button" data-search-term="스튜디오">스튜디오</button><button type="button" data-search-term="노이즈 캔슬링">노이즈 캔슬링</button><button type="button" data-search-term="가벼운">가벼운</button></div>
        <div class="search-result-head"><strong data-search-status>추천 제품</strong><span data-search-count>04 RESULTS</span></div>
        <div class="search-results" data-search-results></div>
      </div>
    </div>
  </header>`;
}

function footerMarkup() {
  return `<footer class="site-footer"><div class="footer-inner"><div class="footer-lead"><span class="brand">AURA<span>LAB</span></span><p>좋은 소리는 더 오래,<br>불필요한 소음은 더 멀리.</p></div><div class="footer-links"><div><strong>EXPLORE</strong><a href="products.html">모든 헤드셋</a><a href="technology.html">기술</a><a href="support.html">지원</a></div><div><strong>FOLLOW</strong><a href="#">Instagram ↗</a><a href="#">YouTube ↗</a></div></div></div><div class="footer-bottom"><span>© 2026 AURALAB</span><span>SEOUL · SOUTH KOREA</span></div></footer>`;
}

function initSiteSearch() {
  const trigger = document.querySelector(".search-button");
  const overlay = document.querySelector(".site-search");
  const closeButton = document.querySelector(".search-close");
  const input = document.querySelector("[data-site-search-input]");
  const results = document.querySelector("[data-search-results]");
  const status = document.querySelector("[data-search-status]");
  const count = document.querySelector("[data-search-count]");
  if (!trigger || !overlay || !closeButton || !input || !results || !status || !count) return;

  const productEntries = Object.entries(PRODUCTS);
  const render = (query = "") => {
    const keyword = query.trim().toLocaleLowerCase("ko-KR");
    const matches = productEntries.filter(([, product]) => {
      if (!keyword) return true;
      const searchable = [product.name, product.eyebrow, product.color, product.description, ...product.specs].join(" ").toLocaleLowerCase("ko-KR");
      return searchable.includes(keyword);
    });
    status.textContent = keyword ? `“${query.trim()}” 검색 결과` : "추천 제품";
    count.textContent = `${String(matches.length).padStart(2, "0")} RESULTS`;
    results.innerHTML = matches.length ? matches.map(([key, product]) => `<a class="search-result-card" href="product-detail.html?product=${key}"><img src="${product.image}" alt="${product.name}"><span><small>${product.eyebrow}</small><strong>${product.name}</strong><em>${won(product.price)}</em></span><b aria-hidden="true">↗</b></a>`).join("") : `<div class="search-empty"><strong>검색 결과가 없습니다.</strong><p>제품명 또는 ‘무선’, ‘스튜디오’, ‘가벼운’ 같은 특징으로 다시 검색해보세요.</p></div>`;
  };
  const openSearch = () => {
    document.querySelector(".mobile-panel")?.classList.remove("open");
    const menu = document.querySelector(".menu-button");
    if (menu) { menu.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-label", "메뉴 열기"); }
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    trigger.setAttribute("aria-expanded", "true");
    document.body.classList.add("search-open");
    render(input.value);
    requestAnimationFrame(() => input.focus());
  };
  const closeSearch = () => {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    trigger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("search-open");
  };

  trigger.addEventListener("click", openSearch);
  closeButton.addEventListener("click", closeSearch);
  input.addEventListener("input", () => render(input.value));
  overlay.addEventListener("click", (event) => { if (event.target === overlay) closeSearch(); });
  document.querySelectorAll("[data-search-term]").forEach((button) => button.addEventListener("click", () => { input.value = button.dataset.searchTerm; render(input.value); input.focus(); }));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && overlay.classList.contains("open")) closeSearch(); });
  document.querySelector(".menu-button")?.addEventListener("click", closeSearch);
  render();
}

function mountChrome() {
  document.querySelectorAll("[data-site-header]").forEach((node) => { node.outerHTML = headerMarkup(node.dataset.theme === "light"); });
  document.querySelectorAll("[data-site-footer]").forEach((node) => { node.outerHTML = footerMarkup(); });
  const menu = document.querySelector(".menu-button");
  const panel = document.querySelector(".mobile-panel");
  if (menu && panel) menu.addEventListener("click", () => { const open = panel.classList.toggle("open"); menu.setAttribute("aria-expanded", String(open)); menu.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기"); });
  initSiteSearch();
}

function initSwiper() {
  if (!document.querySelector(".hero-swiper") || typeof Swiper === "undefined") return;
  const syncVideos = (swiper) => {
    swiper.slides.forEach((slide) => {
      const video = slide.querySelector("video");
      if (!video) return;
      if (slide.classList.contains("swiper-slide-active")) video.play().catch(() => {}); else video.pause();
    });
  };
  new Swiper(".hero-swiper", { loop: true, speed: 850, autoplay: { delay: 5600, disableOnInteraction: false }, pagination: { el: ".swiper-pagination", clickable: true }, on: { init: syncVideos, slideChangeTransitionEnd: syncVideos } });
}

function initGsap() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  if (document.querySelector(".home-page")) {
    gsap.from(".hero-copy > *", { y: 70, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.15 });
    gsap.utils.toArray(".section-head, .reveal-card, .journal-copy").forEach((element) => gsap.from(element, { y: 70, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 86%" } }));
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".tech-pin", start: "top top", end: "+=180%", scrub: 1, pin: true } });
      tl.to(".tech-image", { scale: 1.05, clipPath: "inset(0% 0% 0% 0%)", ease: "none" }, 0).to(".tech-orbit.one", { rotate: 130, scale: 1.15, ease: "none" }, 0).to(".tech-orbit.two", { rotate: -100, scale: 0.85, ease: "none" }, 0).fromTo(".tech-copy", { y: 100, opacity: 0.35 }, { y: -20, opacity: 1, ease: "none" }, 0.1);
    });
  }
  if (document.querySelector(".technology-page")) {
    gsap.from(".tech-page-hero .massive", { y: 90, opacity: 0, duration: 1.1, ease: "power3.out" });
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => { gsap.to(".tech-page-image img", { yPercent: -16, ease: "none", scrollTrigger: { trigger: ".tech-story", start: "top top", end: "bottom bottom", scrub: true } }); ScrollTrigger.create({ trigger: ".tech-page-image", start: "top 12%", endTrigger: ".tech-features", end: "bottom 88%", pin: true }); });
    gsap.utils.toArray(".feature-row").forEach((row) => gsap.from(row, { x: 60, opacity: 0, duration: 0.8, scrollTrigger: { trigger: row, start: "top 86%" } }));
  }
  if (document.querySelector(".detail-page")) gsap.from(".detail-image", { scale: 1.08, opacity: 0, duration: 1.2, ease: "power3.out" });
}

function initCatalog() {
  const buttons = document.querySelectorAll("[data-filter]");
  if (!buttons.length) return;
  buttons.forEach((button) => button.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active")); button.classList.add("active");
    const filter = button.dataset.filter;
    let count = 0;
    document.querySelectorAll("[data-product-card]").forEach((card) => { const visible = filter === "ALL" || (filter === "WIRELESS" ? card.dataset.type !== "STUDIO" : card.dataset.type === "STUDIO"); card.classList.toggle("is-hidden", !visible); if (visible) count += 1; });
    const total = document.querySelector("[data-product-count]"); if (total) total.textContent = `${String(count).padStart(2, "0")} PRODUCTS`;
  }));
}

function initFaq() {
  document.querySelectorAll(".faq-list article button").forEach((button) => button.addEventListener("click", () => { const article = button.closest("article"); document.querySelectorAll(".faq-list article").forEach((item) => { if (item !== article) item.classList.remove("open"); }); article.classList.toggle("open"); }));
}

function selectedProduct() { const key = new URLSearchParams(location.search).get("product") || new URLSearchParams(location.search).get("item") || "airwave-x1"; return { key, product: PRODUCTS[key] || PRODUCTS["airwave-x1"] }; }

function initProductDetail() {
  const root = document.querySelector("[data-product-detail]"); if (!root) return;
  const { key, product } = selectedProduct();
  document.title = `${product.name} | AURALAB`;
  document.querySelectorAll("[data-product-name]").forEach((el) => el.textContent = product.name);
  document.querySelectorAll("[data-product-eyebrow]").forEach((el) => el.textContent = product.eyebrow);
  document.querySelectorAll("[data-product-price]").forEach((el) => el.textContent = won(product.price));
  document.querySelectorAll("[data-product-color]").forEach((el) => el.textContent = product.color);
  document.querySelectorAll("[data-product-description]").forEach((el) => el.textContent = product.description);
  document.querySelectorAll("[data-product-image]").forEach((el) => { el.src = product.image; el.alt = `${product.name} ${product.color} 헤드셋`; });
  const specs = document.querySelector("[data-product-specs]"); if (specs) specs.innerHTML = product.specs.map((spec) => `<li>✓ ${spec}</li>`).join("");
  let quantity = 1;
  let selectedColor = product.color;
  const qty = document.querySelector("[data-qty]");
  const total = document.querySelector("[data-total-price]");
  const renderOrder = () => { if (qty) qty.textContent = quantity; if (total) total.textContent = won(product.price * quantity); };
  const colorOptions = document.querySelector("[data-color-options]");
  if (colorOptions) {
    colorOptions.innerHTML = (product.colors || [{ name: product.color, hex: "#111111" }]).map((color, index) => `<button type="button" class="color-option${index === 0 ? " active" : ""}" data-color-option="${color.name}" aria-label="${color.name} 색상 선택" aria-pressed="${index === 0}"><i style="--swatch:${color.hex}"></i><span>${color.name}</span></button>`).join("");
    colorOptions.querySelectorAll("[data-color-option]").forEach((button) => button.addEventListener("click", () => {
      selectedColor = button.dataset.colorOption;
      colorOptions.querySelectorAll("[data-color-option]").forEach((option) => { const active = option === button; option.classList.toggle("active", active); option.setAttribute("aria-pressed", String(active)); });
      document.querySelectorAll("[data-product-color]").forEach((el) => el.textContent = selectedColor);
    }));
  }
  document.querySelector("[data-qty-minus]")?.addEventListener("click", () => { quantity = Math.max(1, quantity - 1); renderOrder(); });
  document.querySelector("[data-qty-plus]")?.addEventListener("click", () => { quantity += 1; renderOrder(); });
  const orderUrl = (checkout = false) => `cart.html?item=${key}&qty=${quantity}&color=${encodeURIComponent(selectedColor)}${checkout ? "&checkout=1" : ""}`;
  document.querySelector("[data-add-cart]")?.addEventListener("click", () => { location.href = orderUrl(); });
  document.querySelector("[data-buy-now]")?.addEventListener("click", () => { location.href = orderUrl(true); });
  renderOrder();
}

function initCart() {
  const root = document.querySelector("[data-cart]"); if (!root) return;
  const { product } = selectedProduct(); const params = new URLSearchParams(location.search); let quantity = Number(params.get("qty")) || 1; const selectedColor = params.get("color") || product.color;
  const image = document.querySelector("[data-cart-image]"); image.src = product.image; image.alt = product.name;
  document.querySelector("[data-cart-name]").textContent = product.name; document.querySelector("[data-cart-eyebrow]").textContent = product.eyebrow; document.querySelector("[data-cart-color]").textContent = selectedColor;
  const render = () => { document.querySelector("[data-cart-qty]").textContent = quantity; document.querySelector("[data-cart-count]").textContent = `(${String(quantity).padStart(2, "0")})`; document.querySelectorAll("[data-cart-price]").forEach((el) => el.textContent = won(product.price * quantity)); };
  document.querySelector("[data-cart-minus]").addEventListener("click", () => { quantity = Math.max(1, quantity - 1); render(); }); document.querySelector("[data-cart-plus]").addEventListener("click", () => { quantity += 1; render(); });
  document.querySelector("[data-cart-remove]").addEventListener("click", () => { document.querySelector(".cart-layout").innerHTML = `<div class="empty-cart"><p>장바구니가 비어 있습니다.</p><a class="button button-dark" href="products.html">헤드셋 둘러보기 →</a></div>`; document.querySelector("[data-cart-count]").textContent = "(00)"; }); render();
}

document.addEventListener("DOMContentLoaded", () => {
  mountChrome(); initSwiper(); initGsap(); initCatalog(); initFaq(); initProductDetail(); initCart();
  document.querySelectorAll("form").forEach((form) => form.addEventListener("submit", (event) => event.preventDefault()));
});
