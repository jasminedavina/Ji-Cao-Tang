/* =============================================================================
 *  intro.js — 進店動畫「推門入堂」 (scroll-driven "enter the store")
 * -----------------------------------------------------------------------------
 *  兩層疊圖：storefront（店面，前）淡出 + 輕微放大，露出 interior（店內，後）。
 *  捲動時 storefront 漸隱、interior 由 1.12→1 安定，最後淡入遮罩、header 與標語。
 *  （店面照目前是平面照、解析度較低，故採「淡出 crossfade」而非誇張的門中心放大；
 *    若日後換成高解析、門洞透明的店面圖，可把 scale 放大並以 --door-x/y 為原點。）
 *
 *  後備 (fallbacks)：
 *    · prefers-reduced-motion → 不執行，維持靜態 interior hero
 *    · < 768px               → 更短的 pin
 *    · 圖片未載入完成前       → 不初始化
 *    · 無 JS / 無 GSAP        → CSS 預設即為靜態 interior hero
 * ========================================================================== */
(function () {
  "use strict";

  var intro = document.querySelector("[data-intro]");
  if (!intro) return;

  var viewport   = intro.querySelector(".intro__viewport");
  var interior   = intro.querySelector("[data-intro-interior]");
  var storefront = intro.querySelector("[data-intro-storefront]");
  var scrim      = intro.querySelector("[data-intro-scrim]");
  var tagline    = intro.querySelector(".intro__tagline");
  var hint       = intro.querySelector("[data-intro-hint]");
  var header     = document.querySelector("[data-header]");

  if (!window.gsap || !window.ScrollTrigger || !interior || !storefront) return;
  gsap.registerPlugin(ScrollTrigger);

  function imgReady(img) {
    if (img.complete && img.naturalWidth > 0) return Promise.resolve();
    return new Promise(function (res) {
      img.addEventListener("load", res, { once: true });
      img.addEventListener("error", res, { once: true });
    });
  }

  Promise.all([imgReady(interior), imgReady(storefront)]).then(setup);

  function setup() {
    var mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        mobile:  "(max-width: 767px) and (prefers-reduced-motion: no-preference)"
        // prefers-reduced-motion: reduce 不符合任一條件 → 保持靜態 hero
      },
      function (ctx) {
        var c = ctx.conditions;
        intro.classList.add("is-animated");

        // 初始狀態：店面在前（完整顯示）、店內放大一點、遮罩/標語/header 隱藏
        gsap.set(storefront, { opacity: 1, scale: 1 });
        gsap.set(interior,   { scale: 1.12 });
        gsap.set(scrim,      { opacity: 0 });
        gsap.set(tagline,    { opacity: 0, y: 24 });
        if (header) gsap.set(header, { autoAlpha: 0, yPercent: -100 });

        var tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: viewport,
            start: "top top",
            end: c.desktop ? "+=200%" : "+=130%",
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true   // 視窗縮放時重新量測
          }
        });

        tl.to(interior,   { scale: 1, duration: 0.85 }, 0)                 // 店內安定
          .to(storefront, { scale: 1.18, opacity: 0, duration: 0.70 }, 0)  // 店面淡出 + 輕推近
          .to(hint,       { opacity: 0, duration: 0.15 }, 0)
          .to(scrim,      { opacity: 1, duration: 0.25 }, 0.6)             // 壓暗以利文字
          .to(header,     { autoAlpha: 1, yPercent: 0, duration: 0.2, ease: "power2.out" }, 0.66)
          .to(tagline,    { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" }, 0.7);

        return function () {
          intro.classList.remove("is-animated");
          if (header) gsap.set(header, { clearProps: "all" });
          gsap.set([interior, storefront, scrim, tagline, hint], { clearProps: "all" });
        };
      }
    );

    // 內容渲染完 / 圖片載入 / 視窗縮放後重新量測 pin
    document.addEventListener("content:rendered", function () { ScrollTrigger.refresh(); });
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }
})();
