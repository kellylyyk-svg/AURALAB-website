const PRODUCTS = {
  "airwave-x1": { name: "AIRWAVE X1", eyebrow: "SIGNATURE WIRELESS", price: 389000, image: "assets/images/hero-headset.jpg", color: "Obsidian Black", description: "도시의 소음을 지우고 음악의 결만 남기는 플래그십 무선 헤드셋.", specs: ["Adaptive ANC 2.0", "48시간 배터리", "40mm 바이오셀룰로오스 드라이버"] },
  "studio-pro": { name: "STUDIO PRO", eyebrow: "REFERENCE SOUND", price: 429000, image: "assets/images/studio-headset.jpg", color: "Graphite", description: "레코딩 스튜디오의 정확도와 장시간 착용감을 일상으로 가져왔습니다.", specs: ["Hi-Res Audio", "유선·무선 듀얼 모드", "메모리폼 이어쿠션"] },
  "cloud-neo": { name: "CLOUD NEO", eyebrow: "EVERYDAY LIGHT", price: 269000, image: "assets/images/white-headset.jpg", color: "Cloud White", description: "가벼운 무게와 깨끗한 사운드로 출근부터 여행까지 함께합니다.", specs: ["245g 초경량", "36시간 배터리", "멀티포인트 연결"] },
  "pulse-one": { name: "PULSE ONE", eyebrow: "BOLD PERFORMANCE", price: 319000, image: "assets/images/studio-headset.jpg", color: "Volt Black", description: "강한 저음과 낮은 지연으로 게임과 라이브 퍼포먼스에 최적화했습니다.", specs: ["35ms 로우 레이턴시", "공간 음향", "탈착식 빔포밍 마이크"] }
};

const won = (value) => `${value.toLocaleString("ko-KR")}원`;

function headerMarkup(light) {
  return `<header class="site-header${light ? " is-light" : ""}">
    <div class="header-inner">
      <a class="brand" href="index.html" aria-label="AURALAB 홈">AURA<span>LAB</span></a>
      <nav class="desktop-nav" aria-label="주요 메뉴"><a href="products.html">헤드셋</a><a href="technology.html">기술</a><a href="support.html">지원</a></nav>
      <div class="header-actions"><a class="header-icon" href="products.html" aria-label="검색">⌕</a><a class="header-icon" href="cart.html" aria-label="장바구니">▢</a><button class="menu-button header-icon" type="button" aria-expanded="false" aria-label="메뉴 열기">☰</button></div>
    </div>
    <div class="mobile-panel"><a href="products.html">헤드셋 <span>01</span></a><a href="technology.html">기술 <span>02</span></a><a href="support.html">지원 <span>03</span></a></div>
  </header>`;
}

function footerMarkup() {
  return `<footer class="site-footer"><div class="footer-inner"><div class="footer-lead"><span class="brand">AURA<span>LAB</span></span><p>좋은 소리는 더 오래,<br>불필요한 소음은 더 멀리.</p></div><div class="footer-links"><div><strong>EXPLORE</strong><a href="products.html">모든 헤드셋</a><a href="technology.html">기술</a><a href="support.html">지원</a></div><div><strong>FOLLOW</strong><a href="#">Instagram ↗</a><a href="#">YouTube ↗</a></div></div></div><div class="footer-bottom"><span>© 2026 AURALAB</span><span>SEOUL · SOUTH KOREA</span></div></footer>`;
}

function mountChrome() {
  document.querySelectorAll("[data-site-header]").forEach((node) => { node.outerHTML = headerMarkup(node.dataset.theme === "light"); });
  document.querySelectorAll("[data-site-footer]").forEach((node) => { node.outerHTML = footerMarkup(); });
  const menu = document.querySelector(".menu-button");
  const panel = document.querySelector(".mobile-panel");
  if (menu && panel) menu.addEventListener("click", () => { const open = panel.classList.toggle("open"); menu.textContent = open ? "×" : "☰"; menu.setAttribute("aria-expanded", String(open)); });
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
  new Swiper(".hero-swiper", { loop: true, speed: 850, autoplay: { delay: 5600, disableOnInteraction: false }, pagination: { el: ".swiper-pagination", clickable: true }, navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" }, on: { init: syncVideos, slideChangeTransitionEnd: syncVideos } });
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
  if (document.querySelector(".page-hero")) gsap.from(".page-hero > *", { y: 50, opacity: 0, duration: .9, stagger: .1, ease: "power3.out" });
  if (document.querySelector(".detail-page")) { gsap.from(".detail-image", { scale: 1.08, opacity: 0, duration: 1.2, ease: "power3.out" }); gsap.from(".detail-info > *", { y: 35, opacity: 0, duration: .8, stagger: .08, ease: "power3.out", delay: .15 }); }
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
  document.querySelectorAll("[data-product-name]").forEach((el) => el.textContent = product.name);
  document.querySelectorAll("[data-product-eyebrow]").forEach((el) => el.textContent = product.eyebrow);
  document.querySelectorAll("[data-product-price]").forEach((el) => el.textContent = won(product.price));
  document.querySelectorAll("[data-product-color]").forEach((el) => el.textContent = product.color);
  document.querySelectorAll("[data-product-description]").forEach((el) => el.textContent = product.description);
  document.querySelectorAll("[data-product-image]").forEach((el) => { el.src = product.image; el.alt = `${product.name} ${product.color} 헤드셋`; });
  const specs = document.querySelector("[data-product-specs]"); if (specs) specs.innerHTML = product.specs.map((spec) => `<li>✓ ${spec}</li>`).join("");
  let quantity = 1; const qty = document.querySelector("[data-qty]");
  document.querySelector("[data-qty-minus]")?.addEventListener("click", () => { quantity = Math.max(1, quantity - 1); qty.textContent = quantity; });
  document.querySelector("[data-qty-plus]")?.addEventListener("click", () => { quantity += 1; qty.textContent = quantity; });
  const cart = document.querySelector("[data-add-cart]"); if (cart) cart.addEventListener("click", () => location.href = `cart.html?item=${key}&qty=${quantity}`);
}

function initCart() {
  const root = document.querySelector("[data-cart]"); if (!root) return;
  const { product } = selectedProduct(); let quantity = Number(new URLSearchParams(location.search).get("qty")) || 1;
  const image = document.querySelector("[data-cart-image]"); image.src = product.image; image.alt = product.name;
  document.querySelector("[data-cart-name]").textContent = product.name; document.querySelector("[data-cart-eyebrow]").textContent = product.eyebrow; document.querySelector("[data-cart-color]").textContent = product.color;
  const render = () => { document.querySelector("[data-cart-qty]").textContent = quantity; document.querySelector("[data-cart-count]").textContent = `(${String(quantity).padStart(2, "0")})`; document.querySelectorAll("[data-cart-price]").forEach((el) => el.textContent = won(product.price * quantity)); };
  document.querySelector("[data-cart-minus]").addEventListener("click", () => { quantity = Math.max(1, quantity - 1); render(); }); document.querySelector("[data-cart-plus]").addEventListener("click", () => { quantity += 1; render(); });
  document.querySelector("[data-cart-remove]").addEventListener("click", () => { document.querySelector(".cart-layout").innerHTML = `<div class="empty-cart"><p>장바구니가 비어 있습니다.</p><a class="button button-dark" href="products.html">헤드셋 둘러보기 →</a></div>`; document.querySelector("[data-cart-count]").textContent = "(00)"; }); render();
}

document.addEventListener("DOMContentLoaded", () => {
  mountChrome(); initSwiper(); initGsap(); initCatalog(); initFaq(); initProductDetail(); initCart();
  document.querySelectorAll("form").forEach((form) => form.addEventListener("submit", (event) => event.preventDefault()));
});
