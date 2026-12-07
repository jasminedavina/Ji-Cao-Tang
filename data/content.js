/* =============================================================================
 *  吉草堂 — 網站內容資料（唯一編輯處 / Single source of truth）
 * =============================================================================
 *  這是整個網站的「後台」。要更新文字、商品、速報、聯絡方式或圖片，
 *  只需要改這一個檔案，不用動 HTML / CSS / JS。
 *
 *  This file is the site's "backend". To update any copy, product, news item,
 *  contact detail or image path, edit ONLY this file — the front end
 *  (index.html + js/render.js) rebuilds every section from the data below.
 *
 *  圖片路徑一律用相對路徑（relative paths）：  "assets/img/xxx.webp"
 *  絕對路徑（開頭是 "/"）在 GitHub Pages 專案頁會壞掉，請勿使用。
 * ========================================================================== */

window.SITE_CONTENT = {

  /* --- 店家基本資料 Shop info ------------------------------------------- */
  site: {
    name: "吉草堂",
    subtitle: "吉草堂青草舖",
    established: 1931,
    address: "新竹市北區長安街 37 號",
    // 點地址會開啟 Google 地圖導航（自動帶入目的地：吉草堂青草舖的精確座標）
    mapHref: "https://www.google.com/maps/dir/?api=1&destination=24.8055103%2C120.9653927",
    phone: "03-522-4773",
    phoneHref: "tel:+88635224773",            // 手機點擊可直接撥號
    socials: {
      facebook: "https://www.facebook.com/profile.php?id=100090630586093",
      instagram: "https://www.instagram.com/jct_1931/",
      line: "https://line.me/R/ti/p/@237xwniy?oat_content=url&ts=04060035",
      shopee: "https://tw.shp.ee/82UriqEF"
    }
  },

  /* --- 導覽列 Navigation ------------------------------------------------- */
  //  href 用 "#id" 可捲動到頁面區塊；之後要連到其他頁面改成網址即可。
  nav: [
    { label: "關於吉草堂", href: "#about" },
    { label: "吉草好物",   href: "#products" },
    { label: "吉草手札",   href: "#" },        // TODO: 尚無對應區塊/頁面
    { label: "入堂採買",   href: "https://tw.shp.ee/82UriqEF", external: true },  // 蝦皮商城
    { label: "吉草速報",   href: "#news" }
  ],

  /* --- 進店動畫 / Hero 入堂 --------------------------------------------- */
  hero: {
    // 三行標語（來自 Figma 87:676）
    tagline: [
      "一味青草，藏著一座舊城印象。",
      "坐落新竹長安街的吉草堂，從傳統青草茶到日常草本選物，將代代相傳的青草文化，揉合每一杯茶飲與生活日常。",
      "願從未散的茶香中，尋回照顧自己的從容。"
    ],
    // 兩張疊圖：後面是店內、前面是店面（門洞透明）
    interiorImage:   "assets/img/interior.webp",
    storefrontImage: "assets/img/storefront-cutout.webp",
    // 靜態退場用的大圖（prefers-reduced-motion / 無 JS 時顯示）
    fallbackImage:   "assets/img/interior.webp",
    // 門中心位置（%）；換照片時只要改這兩個值即可對準門
    door: { x: "50%", y: "58%" },
    scrollHint: "向下捲動入堂"
  },

  /* --- 關於吉草堂 About（Figma 64:545 / 64:546）------------------------- */
  about: {
    heading: "一間吉草堂，一段青草歲月。",
    paragraphs: [
      "創立於 1931 年的吉草堂，靜靜佇立於新竹舊城的長安街上。這條昔日被稱為「後車路」的街道，曾是青草店聚集的熱鬧街區，承載著許多新竹人的生活記憶。",
      "從第一代上山採集青草，到第二代開始販售青草茶，再到第三代延續老店經營，吉草堂走過街區的繁華與更迭，仍守著一份對青草的講究，將世代累積的草本智慧，細細延續至今。"
    ]
  },

  /* --- 吉草好物 Products（輪播）----------------------------------------- */
  //  要新增商品：複製一組 { ... } 貼上並修改即可。
  //  預設只顯示商品名；滑鼠移入 / 鍵盤聚焦 / 觸控裝置會展開標籤、說明、價格與按鈕。
  productsTitle: "吉草好物",
  products: [
    {
      id: "p1",
      name: "草本香包",
      tag: "隨身好物",
      description: "一縷清香，隨身收藏，一縷清香，隨身收藏。",
      price: "NTD 100",
      image: "assets/img/dried-roots-bowl.jpg",
      href: "#"
    },
    {
      id: "p2",
      name: "草本香包",
      tag: "隨身好物",
      description: "一縷清香，隨身收藏，一縷清香，隨身收藏。",
      price: "NTD 100",
      image: "assets/img/herb-powder-bowl.jpg",
      href: "#"
    },
    {
      id: "p3",
      name: "草本香包",
      tag: "隨身好物",
      description: "一縷清香，隨身收藏，一縷清香，隨身收藏。",
      price: "NTD 100",
      image: "assets/img/herbal-tea-blend.jpg",
      href: "#"
    }
  ],

  /* --- 吉草速報 News ----------------------------------------------------- */
  newsIntro: {
    title: "吉草速報",
    moreLabel: "了解更多",
    moreHref: "#"                              // TODO: 連到完整消息頁
  },
  news: [
    {
      id: "n1",
      tag: "新品上架",
      title: "內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容",
      date: "2026-12-04",
      image: "assets/img/herb-roots-closeup.jpg",
      href: "#"
    },
    {
      id: "n2",
      tag: "新品上架",
      title: "內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容",
      date: "2026-12-04",
      image: "assets/img/chinese-herbs-chart.jpg",
      href: "#"
    },
    {
      id: "n3",
      tag: "新品上架",
      title: "內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容內容",
      date: "2026-12-04",
      image: "assets/img/ginseng-bowl.jpg",
      href: "#"
    }
  ],

  /* --- 照片帶 Photo strip（Figma 五張交錯排列）-------------------------- */
  photoStrip: [
    { image: "assets/img/chinese-herbs-chart.jpg", alt: "各式青草藥材一覽" },
    { image: "assets/img/herb-roots-closeup.jpg",  alt: "新鮮採集的青草藥根" },
    { image: "assets/img/dried-roots-bowl.jpg",    alt: "古法炮製的草本藥材" },
    { image: "assets/img/herbal-tea-blend.jpg",    alt: "日常草本茶飲配方" },
    { image: "assets/img/ginseng-bowl.jpg",        alt: "嚴選滋補草本選物" }
  ],

  /* --- 引言 Quote banner（Figma 98:861）-------------------------------- */
  quote: {
    text: "傳承草本智慧，細品養生時光。",   // render 會自動加上「」
    image: "assets/img/reishi-goji.jpg"
  }

};
