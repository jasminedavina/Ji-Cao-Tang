/* =============================================================================
 *  render.js — 前台渲染層 (Front-end rendering layer)
 * -----------------------------------------------------------------------------
 *  讀取 window.SITE_CONTENT（data/content.js）並把每個區塊建出來。
 *  這一層不該有「內容」——所有文字/商品/連結都來自 content.js。
 *  Reads the data and builds each section. No copy lives here.
 * ========================================================================== */
(function () {
  "use strict";

  var DATA = window.SITE_CONTENT;
  if (!DATA) {
    console.error("[render] window.SITE_CONTENT 不存在，請確認 data/content.js 有先載入。");
    return;
  }

  /* --- 小工具 helpers ------------------------------------------------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null) return;
        if (k === "class") node.className = v;
        else if (k === "text") node.textContent = v;
        else if (k === "html") node.innerHTML = v;
        else if (k === "dataset") Object.keys(v).forEach(function (d) { node.dataset[d] = v[d]; });
        else node.setAttribute(k, v);
      });
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }
  function mount(name) { return document.querySelector('[data-mount="' + name + '"]'); }
  function fill(node, children) {
    if (!node) return;
    node.innerHTML = "";
    (Array.isArray(children) ? children : [children]).forEach(function (c) {
      if (c != null) node.appendChild(c);
    });
  }
  // 右箭頭 SVG（按鈕用）
  function arrowSVG() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("class", "icon-arrow");
    svg.setAttribute("aria-hidden", "true");
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", "M4 12h14M13 6l6 6-6 6");
    p.setAttribute("fill", "none"); p.setAttribute("stroke", "currentColor");
    p.setAttribute("stroke-width", "2"); p.setAttribute("stroke-linecap", "round");
    p.setAttribute("stroke-linejoin", "round");
    svg.appendChild(p); return svg;
  }

  /* --- 導覽列 Nav ----------------------------------------------------- */
  function renderNav() {
    var list = mount("nav");
    fill(list, (DATA.nav || []).map(function (item) {
      return el("li", { class: "nav__item" }, [
        el("a", {
          class: "nav__link", href: item.href, text: item.label,
          target: item.external ? "_blank" : null,
          rel: item.external ? "noopener" : null
        })
      ]);
    }));
  }

  /* --- Hero 標語 / 捲動提示 ------------------------------------------- */
  function renderHero() {
    var hero = DATA.hero || {};
    if (hero.tagline && hero.tagline.length) {
      fill(mount("tagline"), hero.tagline.map(function (line) {
        return el("p", { text: line });
      }));
    }
    var hint = mount("scroll-hint");
    if (hint && hero.scrollHint) hint.textContent = hero.scrollHint;
  }

  /* --- 關於 About ----------------------------------------------------- */
  function renderAbout() {
    var a = DATA.about || {};
    var h = mount("about-heading"); if (h) h.textContent = a.heading || "";
    fill(mount("about-body"), (a.paragraphs || []).map(function (p) {
      return el("p", { class: "about__p", text: p });
    }));
  }

  /* --- 吉草好物 Products --------------------------------------------- */
  function renderProducts() {
    var title = mount("products-title");
    if (title) title.textContent = DATA.productsTitle || "吉草好物";

    var track = mount("products");
    fill(track, (DATA.products || []).map(function (p, i) {
      var media = el("div", { class: "product-card__media" }, [
        el("img", { src: p.image, alt: p.name, loading: "lazy" }),
        el("span", { class: "product-card__scrim", "aria-hidden": "true" })
      ]);
      var info = el("div", { class: "product-card__info" }, [
        p.tag ? el("span", { class: "tag tag--on-dark", text: p.tag }) : null,
        el("h3", { class: "product-card__name", text: p.name }),
        p.description ? el("p", { class: "product-card__desc", text: p.description }) : null,
        el("div", { class: "product-card__footer" }, [
          p.price ? el("span", { class: "product-card__price", text: p.price }) : null,
          p.href ? el("a", { class: "btn btn--accent btn--sm", href: p.href }, [
            el("span", { text: "了解更多" }), arrowSVG()
          ]) : null
        ])
      ]);
      return el("li", {
        class: "product-card", dataset: { index: String(i) }, tabindex: "0"
      }, [media, info]);
    }));

    // 分頁點 dots
    fill(mount("product-dots"), (DATA.products || []).map(function (p, i) {
      return el("button", {
        class: "carousel__dot", dataset: { index: String(i) },
        role: "tab", "aria-label": "第 " + (i + 1) + " 個商品"
      });
    }));
  }

  /* --- 吉草速報 News ------------------------------------------------- */
  function renderNews() {
    var intro = DATA.newsIntro || {};
    var t = mount("news-title"); if (t) t.textContent = intro.title || "吉草速報";
    var more = mount("news-more");
    if (more) {
      more.setAttribute("href", intro.moreHref || "#");
      fill(more, [el("span", { text: intro.moreLabel || "了解更多" }), arrowSVG()]);
    }
    fill(mount("news"), (DATA.news || []).map(function (n) {
      return el("li", { class: "news-card" }, [
        el("a", { class: "news-card__link", href: n.href || "#" }, [
          el("div", { class: "news-card__media" }, [
            el("img", { src: n.image, alt: n.title, loading: "lazy" })
          ]),
          el("div", { class: "news-card__body" }, [
            n.tag ? el("span", { class: "tag", text: n.tag }) : null,
            el("p", { class: "news-card__title", text: n.title }),
            n.date ? el("time", { class: "news-card__date", datetime: n.date, text: n.date }) : null
          ])
        ])
      ]);
    }));
  }

  /* --- 照片帶 Photo strip -------------------------------------------- */
  function renderPhotoStrip() {
    fill(mount("photostrip"), (DATA.photoStrip || []).map(function (ph, i) {
      return el("li", { class: "photostrip__item", dataset: { pos: String(i % 2) } }, [
        el("img", { src: ph.image, alt: ph.alt || "", loading: "lazy" })
      ]);
    }));
  }

  /* --- 引言 Quote ----------------------------------------------------- */
  function renderQuote() {
    var q = DATA.quote || {};
    var section = mount("quote");
    if (!section) return;
    // 直接設 inline background-image，路徑以文件為基準（相對 GitHub Pages 根目錄）。
    if (q.image) section.style.backgroundImage = 'url("' + q.image + '")';
    fill(section, [
      el("div", { class: "quote__overlay", "aria-hidden": "true" }),
      el("blockquote", { class: "container quote__text" }, [
        el("p", { text: "「" + (q.text || "") + "」" })
      ])
    ]);
  }

  /* --- 頁尾 Footer ---------------------------------------------------- */
  function socialIcon(kind) {
    var ns = "http://www.w3.org/2000/svg";
    var paths = {
      facebook: "M14 9h2V6h-2c-1.7 0-3 1.3-3 3v2H9v3h2v6h3v-6h2.5l.5-3H14v-2c0-.3.2-.5.5-.5H14z",
      instagram: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm5.5-3a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
      line: "M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.6s5.9-3.5 8.1-6C21.4 14.5 22 12.8 22 11c0-4.4-4.5-8-10-8z",
      shopee: "M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm0 10c-2.76 0-5-2.24-5-5h2a3 3 0 0 0 6 0h2c0 2.76-2.24 5-5 5z",
      map: "M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 4.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5z"
    };
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "social__icon");
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", paths[kind] || ""); p.setAttribute("fill", "currentColor");
    svg.appendChild(p); return svg;
  }

  function renderFooter() {
    var s = DATA.site || {};
    var soc = s.socials || {};
    var footer = mount("footer");
    if (!footer) return;

    var socialLinks = [];
    [["facebook", "Facebook"], ["instagram", "Instagram"], ["line", "LINE"], ["shopee", "蝦皮商城 Shopee"]].forEach(function (pair) {
      var href = soc[pair[0]];
      if (!href) return;
      socialLinks.push(el("a", {
        class: "social", href: href, "aria-label": pair[1],
        target: "_blank", rel: "noopener"
      }, [socialIcon(pair[0])]));
    });

    var navCol = el("nav", { class: "site-footer__nav", "aria-label": "頁尾選單" },
      (DATA.nav || []).map(function (item) {
        return el("a", {
          class: "site-footer__link", href: item.href, text: item.label,
          target: item.external ? "_blank" : null,
          rel: item.external ? "noopener" : null
        });
      })
    );

    fill(footer, [
      el("div", { class: "container site-footer__inner" }, [
        el("div", { class: "site-footer__brand" }, [
          el("img", { class: "brand__logo brand__logo--lg", src: "assets/img/logo.jpg", alt: "", "aria-hidden": "true" }),
          el("div", { class: "site-footer__info" }, [
            el("p", { class: "site-footer__name", text: s.subtitle || s.name || "" }),
            s.address ? (s.mapHref
              ? el("a", {
                  class: "site-footer__meta site-footer__map",
                  href: s.mapHref, target: "_blank", rel: "noopener",
                  "aria-label": "在 Google 地圖開啟導航前往 " + s.address
                }, [socialIcon("map"), s.address])
              : el("p", { class: "site-footer__meta", text: s.address })) : null,
            s.phone ? el("a", { class: "site-footer__meta site-footer__phone",
              href: s.phoneHref || ("tel:" + s.phone), text: s.phone }) : null,
            socialLinks.length ? el("div", { class: "site-footer__socials" }, socialLinks) : null
          ])
        ]),
        navCol
      ])
    ]);
  }

  /* --- 執行 run ------------------------------------------------------- */
  function renderAll() {
    renderNav();
    renderHero();
    renderAbout();
    renderProducts();
    renderNews();
    renderPhotoStrip();
    renderQuote();
    renderFooter();
    document.dispatchEvent(new CustomEvent("content:rendered"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAll);
  } else {
    renderAll();
  }
})();
