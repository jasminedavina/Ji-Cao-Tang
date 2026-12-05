/* =============================================================================
 *  main.js — 互動：行動版選單 + 商品輪播
 *  (interactions: mobile nav + product carousel)
 *  輪播卡片由 render.js 建立，所以等 "content:rendered" 事件後再初始化。
 * ========================================================================== */
(function () {
  "use strict";

  /* ---------------------- 行動版選單 Mobile nav ---------------------- */
  function initNav() {
    var toggle = document.querySelector(".nav__toggle");
    var list = document.getElementById("primary-nav");
    if (!toggle || !list) return;

    function setOpen(open) {
      list.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    }
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    // 點連結或按 Esc 關閉
    list.addEventListener("click", function (e) {
      if (e.target.closest(".nav__link")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    // 放大到桌機時重置
    window.matchMedia("(min-width: 768px)").addEventListener("change", function (e) {
      if (e.matches) setOpen(false);
    });
  }

  /* ---------------------- 商品輪播 Carousel -------------------------- */
  function initCarousel() {
    var track = document.querySelector('[data-mount="products"]');
    if (!track) return;
    var cards = Array.prototype.slice.call(track.children);
    if (!cards.length) return;

    var prev = document.querySelector("[data-carousel-prev]");
    var next = document.querySelector("[data-carousel-next]");
    var dots = Array.prototype.slice.call(
      document.querySelectorAll('[data-mount="product-dots"] .carousel__dot')
    );

    function cardStep() {
      // 一張卡 + 間距
      var gap = parseFloat(getComputedStyle(track).columnGap) || 16;
      return cards[0].offsetWidth + gap;
    }
    function maxScroll() { return track.scrollWidth - track.clientWidth; }

    function activeIndex() {
      var step = cardStep();
      return step ? Math.round(track.scrollLeft / step) : 0;
    }
    function update() {
      var i = activeIndex();
      dots.forEach(function (d, di) { d.classList.toggle("is-active", di === i); });
      if (prev) prev.disabled = track.scrollLeft <= 1;
      if (next) next.disabled = track.scrollLeft >= maxScroll() - 1;
    }
    function scrollToIndex(i) {
      i = Math.max(0, Math.min(i, cards.length - 1));
      track.scrollTo({ left: i * cardStep(), behavior: "smooth" });
    }

    if (prev) prev.addEventListener("click", function () { scrollToIndex(activeIndex() - 1); });
    if (next) next.addEventListener("click", function () { scrollToIndex(activeIndex() + 1); });
    dots.forEach(function (d) {
      d.addEventListener("click", function () { scrollToIndex(parseInt(d.dataset.index, 10)); });
    });

    var ticking = false;
    track.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { update(); ticking = false; });
    });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------------------- 啟動 boot ---------------------------------- */
  var booted = false;
  function boot() { if (booted) return; booted = true; initNav(); initCarousel(); }

  // render.js 完成後才有卡片可綁定
  document.addEventListener("content:rendered", boot);
  // 保險：若事件已錯過（例如資料同步渲染完成），仍嘗試一次
  if (window.SITE_CONTENT &&
      document.querySelector('[data-mount="products"] .product-card')) {
    boot();
  }
})();
