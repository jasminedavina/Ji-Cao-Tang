# 吉草堂 Homepage — Implementation Plan

Static homepage for 吉草堂 (Hsinchu herbal tea shop, est. 1931), hosted on GitHub Pages.
Built from the Figma wireframe, with a scroll-driven "enter the store" intro added.

- **Figma file:** `SfwBnra4FWCKMIX2zP3rLp` (服務科學導論)
- **Homepage frame:** `64:539` (首頁, 1440 × 4768)
- **Link:** https://www.figma.com/design/SfwBnra4FWCKMIX2zP3rLp/?node-id=64-539&m=dev

> Make sure the Figma MCP server is connected in Claude Code (VS Code) so it can read the node IDs below.

---

## 1. Wireframe breakdown (top → bottom)

| # | Section | Figma node(s) | Notes |
|---|---|---|---|
| 1 | Header | logo `68:554`, nav `64:540`–`64:544` | Logo left; nav: 關於吉草堂 / 吉草好物 / 吉草手札 / 入堂採買 / 吉草速報 |
| 2 | Hero | `82:562` + tagline `87:676` | 1440×720 image, 3-line tagline centered. **Replaced by the intro motion (section 6)** |
| 3 | About | `64:545`, `64:546` | Heading 一間吉草堂，一段青草歲月。 + two history paragraphs |
| 4 | 吉草好物 (products) | bg `82:563`, cards `87:774`–`87:776`, arrows `87:666` / `87:667`, dots `87:741` | Dark background, 3-card carousel, ‹ › arrows, dot pagination |
| 5 | 吉草速報 (news) | title `87:780`, button `97:831`, cards ~`97:788`–`97:830` | Title + 了解更多 on the left; 3 cards (image, 新品上架 tag, text, date) |
| 6 | Photo strip | `97:842`–`97:846` | Staggered photos overflowing both screen edges |
| 7 | Quote banner | `98:858`, `98:861` | 「傳承草本智慧，細品養生時光。」 over a background image |
| 8 | Footer | `98:867`–`98:890` | Logo, 吉草堂青草舖, address, phone, FB / IG / LINE icons, nav repeated |

---

## 2. Stack

**Plain HTML + CSS + vanilla JS. No framework, no build step.**

- One page, one carousel, one scroll animation: a framework adds a build/deploy pipeline with no benefit.
- GitHub Pages serves the files as-is.
- **GSAP + ScrollTrigger** via CDN, for the intro only.
- Move to Astro later **only if** the site grows to multiple pages sharing a header and footer.

### File structure

```
/
├── index.html            ← structural shell + mount points (front end)
├── css/
│   ├── tokens.css        ← design tokens pulled from Figma (colors, type, spacing, radii)
│   ├── base.css          ← reset, typography, layout utilities
│   └── components.css    ← button, tag, cards, carousel, header, footer, intro
├── js/
│   ├── render.js         ← builds every section FROM data/content.js (front end)
│   ├── main.js           ← mobile nav toggle, carousel
│   └── intro.js          ← "enter the store" scroll animation (GSAP + ScrollTrigger)
├── data/
│   └── content.js        ← ★ ALL editable content (the "back end") — edit here only
└── assets/
    ├── favicon.svg
    └── img/              ← WebP images (placeholders now; swap in real shop photos)
```

### 前台 / 後台分工 (front end vs. back end)

This is a static site (no server), so the "back end" is a **single data file**:

- **`data/content.js`** holds every piece of copy, every product, news item,
  photo, contact detail and social link. **To update the site, edit only this file.**
- **`js/render.js`** reads that data and rebuilds each section in the DOM — you
  never touch HTML/CSS to add a product or change the address.
- `index.html` + `css/` are the presentation layer; they don't contain content.

**Common edits (all in `data/content.js`):**
| Want to… | Change |
|---|---|
| Add / edit a product | the `products: [ … ]` array |
| Add / edit a news item | the `news: [ … ]` array |
| Change address / phone / socials | the `site: { … }` object |
| Change nav links | the `nav: [ … ]` array |
| Swap a photo | drop a file in `assets/img/` and update the path string |

**Hero intro.** The storefront photo is shown **whole** (`object-fit: contain`,
so it is never crop-zoomed), then it gently zooms + **crossfades into the
interior** photo as you scroll — this works with any flat storefront photo.
`--door-x` / `--door-y` in `css/components.css` set the zoom origin.

> To get the more dramatic "zoom *through* the open door" reveal instead of a
> crossfade, you need a **high-resolution** storefront (≥ 2000px wide) with the
> **doorway cut out to transparent** (RGBA WebP/PNG). The current
> `storefront-cutout.webp` is small (259px) and fully opaque, so a big zoom would
> pixelate and can't show the interior through a hole. Swap in a hi-res
> transparent-door image, then raise the storefront `scale` in `js/intro.js`.

### Run locally
No build step. Serve the folder over HTTP (needed because `content.js` loads):
```
python -m http.server 8000     # then open http://localhost:8000
```
Opening `index.html` directly (file://) also works here since scripts are plain
`<script>` tags, but a local server matches GitHub Pages behaviour.

> **Images are brand-coloured placeholders** (labelled PRODUCT/NEWS/INTERIOR/…).
> Replace the files in `assets/img/` with real shop photos at the same names.
> The intro needs `interior.webp` + `storefront-cutout.webp` (door area transparent).

---

## 3. Build order

1. **Tokens.** Run `get_variable_defs` on `64:539`. If no Figma variables exist (no design system yet), take the values from `get_design_context` and write them to `tokens.css` as CSS custom properties.
   - Palette (approx., from screenshot): cream background, dark olive-charcoal (products + footer), tan accent (buttons).
   - Fonts: Noto Serif TC (headings), Noto Sans TC (body).
   - Spacing scale on an 8px grid; shared radius values.
2. **Shared components.** 了解更多 button with arrow (`87:769`), tag chip (`87:764`), section title.
3. **Sections, one per prompt**, each from its own node via `get_design_context`. Don't try to process the whole 4768px frame in one go.
   Order: header → intro/hero → about → 吉草好物 → 吉草速報 → photo strip → quote → footer.
4. **JS.** Mobile nav, carousel, then the intro animation.
5. **Deploy** (section 9).

---

## 4. RWD breakpoints

Mobile-first. Breakpoints at **768px** and **1200px**.

| Width | Behavior |
|---|---|
| ≥ 1200 | Matches Figma; content capped at ~1200px |
| 768 – 1199 | Product carousel shows 2 cards; news cards wrap below the title |
| < 768 | Hamburger nav; carousel shows 1 card with swipe (CSS `scroll-snap`, works without JS); news cards stack; photo strip becomes one horizontal scroll row (no stagger); footer single column |

---

## 5. States

- **Product cards:** in Figma, card 1 shows tag + description + price + button; cards 2–3 show only the name.
  Interpreted as **hover/active vs. default**: everything appears on hover/focus; **always expanded on touch devices** (no hover there). → *Confirm with designer.*
- **Buttons / nav links:** hover, `:focus-visible`, active.
- **Carousel arrows:** disabled state at either end (unless the carousel loops).
- **Photo strip:** if it auto-scrolls, stop under `prefers-reduced-motion`.

---

## 6. Intro motion: "entering the store"

### Choice

| Option | Description | Verdict |
|---|---|---|
| **A. Scroll-driven zoom through the door** | User scrolls; camera zooms into the storefront door, revealing the interior | ✅ **Chosen.** Feels like walking in, user controls the pace, nothing is blocked |
| B. Intro that plays on load | Same zoom, plays by itself (~2.5s) | Blocks every visit; if ever used: once per session, ≤ 2.5s, with a 略過 (skip) button |
| C. Real walk-in video | Filmed walk-through as hero background | Most realistic, but needs filming + heavy compression |

### Technique (two layers)

Scaling a single photo 5× turns it to mush. Use two stacked layers instead:

```
[ Layer 2 (front): storefront photo, DOOR area cut out (transparent WebP/PNG) ]
[ Layer 1 (back):  interior photo                                              ]
```

Scale the storefront up around the door's center. The interior shows through the hole; once the door fills the screen, fade the storefront out. The interior photo **becomes the hero**.

### Timeline (pinned section, ~250vh)

| Scroll progress | What happens |
|---|---|
| 0 – 10% | Storefront at rest, "scroll ↓" hint |
| 10 – 70% | Storefront scale 1 → ~6 (`transform-origin` = door center); interior scale 1.3 → 1 (parallax) |
| 70 – 85% | Storefront fades out; header fades in |
| 85 – 100% | Tagline fades in; section unpins; normal scroll to About |

- Door position as CSS vars: `--door-x`, `--door-y` (so swapping photos = changing two values).
- Animate **only `transform` and `opacity`** (60fps).
- GSAP ScrollTrigger over CSS `animation-timeline: scroll()`: browser support for the CSS version is still patchy, and the whole site depends on this effect.

### Required fallbacks

- **`prefers-reduced-motion`** → skip the animation; static interior hero.
- **Mobile (< 768px)** → shorter pin (~150vh) or a simple storefront → interior crossfade (pinned scroll can stutter on iOS Safari).
- **Loading** → preload both images; don't initialize until both have loaded.
- **No JS** → the interior hero shows as a normal static image; the rest of the page works.

### Assets needed from the shop

1. **Storefront**: straight-on, steady/tripod, door roughly centered, landscape, **≥ 2400px wide**.
2. **Interior**: shot from just inside the door looking in, same time of day (matching light).
3. **Door cut-out**: remove the door area from the storefront (Figma / Photoshop / Photopea).

Until the real photos arrive: build with any storefront image + a rough cut-out to tune the timing.

---

## 7. Open questions for the designer

Send these as one message (she isn't always at her computer):

1. **Nav targets:** only the homepage is designed. Do the 5 nav items scroll to sections on this page, or link to future pages? 吉草手札 has no homepage section.
2. **入堂採買:** GitHub Pages is static, so there's no cart or payments. Link out to what? (LINE official account / Shopee / Google Form?)
3. **Product card states:** is card 1 the hover/expanded state, or is the wireframe just unfinished?
4. **Intro motion:** it replaces the current hero. OK? Could she add a simple storyboard frame (storefront → door → interior) in Figma?
5. **Real photos:** who is getting them from the shop, and do we have permission to use them?

---

## 8. Content & quality checklist

- [ ] **Replace all placeholder images** (sushi/cat stock photos can't ship); use real shop photos with permission
- [ ] Product names are all 草本香包 and news text is 內容內容…: keep content in `data/content.js`, render cards from it
- [ ] Hero/quote text over photos: add a dark gradient overlay for contrast
- [ ] `<html lang="zh-Hant">`
- [ ] Alt text on every image
- [ ] `loading="lazy"` on everything below the intro
- [ ] Images as WebP, ≤ ~300KB each (intro images can be larger, but preload them)
- [ ] Open Graph meta tags (title, description, image) for LINE / FB link previews
- [ ] Footer: address 新竹市北區長安街 37 號, phone 03-522-4773; real FB / IG / LINE URLs

---

## 9. Deploy (GitHub Pages)

1. Push to a GitHub repo.
2. Settings → Pages → Deploy from branch → `main` / root.
3. **Relative paths only** (`css/tokens.css`, not `/css/tokens.css`): project pages are served from `username.github.io/repo-name/`, so absolute paths break.

---

## 10. Prompts for Claude Code

**Prompt 1: setup + tokens + sections**

> Build a static homepage for 吉草堂 (Hsinchu herbal tea shop) for GitHub Pages using plain HTML/CSS/vanilla JS, no build step. Follow README.md. Figma file `SfwBnra4FWCKMIX2zP3rLp`, frame `64:539`. Step 1: pull tokens with get_variable_defs / get_design_context and write `css/tokens.css` as CSS custom properties. Then implement one section at a time (header → hero → about → 吉草好物 carousel → 吉草速報 → photo strip → quote → footer), each from its own node ID. Mobile-first, breakpoints at 768 and 1200. Relative asset paths only. Keep product/news content in `data/content.js`, not hardcoded.

**Prompt 2: intro motion**

> Replace the hero with a scroll-driven "enter the store" intro using GSAP + ScrollTrigger (CDN). Two stacked layers: `interior.webp` behind, `storefront-cutout.webp` (door area transparent) in front. Pin the section for ~250vh; scale the storefront 1→6 around the door's center (configurable CSS vars `--door-x`, `--door-y`), scale the interior 1.3→1, fade the storefront out at 70–85%, then fade in the header and tagline. Respect `prefers-reduced-motion` (static interior hero), shorten to a crossfade under 768px, wait for both images to load before initializing, and keep a no-JS fallback.
