# Maison Amour by Rahmat — Full-Stack Luxury E-Commerce Platform

> *Where every piece tells a love story.*

A zero-build, full-stack anti-tarnish jewellery storefront and private **Atelier Admin CMS** powered by **Vanilla JavaScript**, **Supabase (PostgreSQL, Auth, Storage)**, and **Netlify**. Built around a royal burgundy and champagne-gold editorial identity with WhatsApp-based conversational checkout and strict database-level security.

**[Live Storefront (Full Preview)](https://maison-amour-by-rahmat-netlifyapp.netlify.app/index.html?preview=1)** · **[Coming Soon Launch Gate](https://maison-amour-by-rahmat-netlifyapp.netlify.app/)** · **[Admin CMS Guide](supabase/SETUP-GUIDE.md)** · **[Database Schema (Example)](supabase/schema.example.sql)**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=240609)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%7C%20Auth%20%7C%20Storage-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![Netlify](https://img.shields.io/badge/Deployed%20on-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

---

## Preview

| Storefront (Home & Hero) | Featured Collection | Atelier Admin CMS (Local Export Mode) |
| :---: | :---: | :---: |
| ![Maison Amour Storefront Home](docs/storefront-home.png) | ![Maison Amour Featured Collection](docs/featured-collection.png) | ![Maison Amour Atelier Admin CMS](docs/admin-cms.png) |

---

## Overview

**Maison Amour by Rahmat** solves two real needs for an early-stage D2C jewellery brand in India:
1. **Low-friction buying experience** — Instead of forcing account creation or complex payment gateways on day one, shoppers browse a fast, mobile-first boutique and place orders via a prefilled **WhatsApp checkout** backed by unique order codes (`MA-YYYY-XXXX`) logged in PostgreSQL.
2. **Self-service store management** — The brand owner manages products, pricing, stock, images, store settings, FAQs, policies, and order statuses directly from a protected admin dashboard (`admin.html`) with **no code deploys required**.

---

## Key Features

### Storefront SPA (`index.html`)
- **Hash-based client-side routing** — `#/`, `#/shop`, `#/product/:id`, `#/wishlist`, `#/cart`, `#/about`, `#/contact`, `#/faq`, and `#/policy/:slug`.
- **Live discovery & filtering** — Category filtering (`rings`, `chains`, `necklaces`, `bracelets`, `earrings`), global search overlay, and sorting (`popular`, `newest`, `price-asc`, `price-desc`).
- **Persistent shopping state** — Cart and wishlist persisted via `localStorage` with reactive subscriber updates, INR currency formatting (`Intl.NumberFormat`), and slide-out bag drawer.
- **Launch gate mode** — Optional `coming-soon.html` redirect controlled by `comingSoonMode` in `js/data/siteConfig.js`, with `?preview=1` / `?preview=0` owner preview bypass via `sessionStorage`.
- **Accessible luxury motion** — Scroll progress hairline, `requestAnimationFrame`-lerped parallax, 3D frame tilt, magnetic button hovers, floating hero sparkles, sparkle bursts on wishlist actions, and full `prefers-reduced-motion` support.
- **SEO & sharing ready** — Semantic markup, skip link, Open Graph & Twitter Card metadata, inline SVG monogram favicon, `robots.txt`, and `sitemap.xml`.

### Private Atelier Admin CMS (`admin.html`)
- **Role-verified authentication** — Supabase Email/Password sign-in checked against a server-side `admin_users` allowlist.
- **Full product CRUD** — Create, edit, delete, reorder, mark featured/new/anti-tarnish/gift-worthy, manage sizes, and toggle stock status & quantities.
- **Direct image uploads** — Upload product photography straight to the `product-images` Supabase Storage bucket.
- **Order inquiry pipeline** — View and update WhatsApp order inquiries across lifecycle statuses (`new` → `confirmed` → `paid` → `shipped` → `delivered` / `cancelled`) with private owner notes.
- **Live settings & policy editor** — Update announcements, contact info, FAQs, and store policies synced live to the storefront.
- **Offline Export Studio** — When Supabase isn't configured, edits run in local preview mode and export ready-to-replace `products.js` and `siteConfig.js` files.

### Dual-Mode Backend Adapter (`js/backend.js`)
- Automatically connects to **Supabase** when `window.SUPABASE_CONFIG` is configured.
- Gracefully falls back to local static data (`js/data/products.js` and `js/data/siteConfig.js`) if offline or unconfigured, keeping the storefront functional with zero downtime.
- Cleanly maps database `snake_case` columns to frontend `camelCase` models (`rowToProduct` / `productToRow`).

---

## Architecture

```mermaid
flowchart LR
  subgraph Client["Browser (Zero-Build Static SPA)"]
    StoreUI["Storefront (index.html, app.js, pages.js)"]
    AdminUI["Atelier Admin CMS (admin.html, admin.js)"]
    State["Client State (store.js, localStorage)"]
    Adapter["Backend Adapter (js/backend.js)"]
    LocalData["Local Fallback (products.js, siteConfig.js)"]
  end

  subgraph Supabase["Supabase Backend"]
    Auth["Supabase Auth (JWT Email/Password)"]
    PG["PostgreSQL + RLS (products, site_settings, orders, admin_users)"]
    Storage["Storage Bucket (product-images)"]
  end

  WA["WhatsApp Deep Link (Prefilled MA-YYYY-XXXX)"]
  Netlify["Netlify Hosting (HTTPS, Security Headers, Cache)"]

  Netlify --> StoreUI
  Netlify --> AdminUI
  StoreUI --> State
  StoreUI --> Adapter
  StoreUI --> WA
  AdminUI --> Adapter
  Adapter -. fallback .-> LocalData
  Adapter --> Auth
  Adapter --> PG
  Adapter --> Storage
```

---

## Database Schema & Security (RLS)

All tables in [supabase/schema.sql](supabase/schema.sql) have **Row-Level Security (RLS)** enabled with explicit SQL grants:

| Table / Bucket | Public (`anon`) Access | Admin (`authenticated` + `is_admin()`) Access |
| :--- | :--- | :--- |
| `products` | `SELECT` only | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| `site_settings` | `SELECT` only (single row `id = 'main'`) | `SELECT`, `INSERT`, `UPDATE`, `DELETE` |
| `orders` | `INSERT` only (`status = 'new'`, `subtotal >= 0`, non-empty `order_code`) | `SELECT`, `UPDATE`, `DELETE` |
| `admin_users` | None | `SELECT` only |
| `storage.objects` (`product-images`) | `SELECT` only | `INSERT`, `UPDATE`, `DELETE` |

**Security highlights:**
- `public.is_admin()` is a `SECURITY DEFINER` SQL function pinned with `set search_path = ''` to prevent search-path hijacking, revoked from `anon`/`public`, and granted only to `authenticated`.
- Frontend code uses only the **public publishable/anon key** — never the `service_role` secret key.
- Schema enforces integrity with `CHECK` constraints (allowed categories, non-negative prices/subtotals, valid order statuses) and automated `handle_updated_at()` triggers.
- HTTP security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`) configured in [netlify.toml](netlify.toml).

---

## Tech Stack

- **Frontend:** HTML5, CSS3 (custom design system), Vanilla ES6+ JavaScript (zero-build modular IIFEs)
- **Backend & Database:** Supabase (PostgreSQL, Row-Level Security, Auth, Storage) via `@supabase/supabase-js` v2
- **Typography:** Google Fonts (`Alex Brush`, `Cormorant Garamond`, `Montserrat`)
- **Hosting & Edge Config:** Netlify (`netlify.toml` security headers + immutable asset caching)

---

## Project Structure

```text
maison-amour/
├── index.html                  # Storefront SPA shell, SEO & Open Graph tags
├── admin.html                  # Private Atelier Admin CMS (noindex, nofollow)
├── coming-soon.html            # Optional launch gate page
├── css/
│   ├── styles.css              # Brand design system & responsive storefront styles
│   └── admin.css               # Admin dashboard layout & component styles
├── js/
│   ├── data/
│   │   ├── siteConfig.js           # Local fallback brand config, FAQs & policies
│   │   ├── products.js             # Local fallback product catalog
│   │   ├── supabaseConfig.js       # Public Supabase URL, publishable key & bucket name
│   │   └── supabaseConfig.example.js # Redacted template for public repositories
│   ├── backend.js              # Unified Supabase adapter + local fallback
│   ├── store.js                # Cart/wishlist state (localStorage) & WhatsApp builder
│   ├── components.js           # Reusable UI templates & inline SVG icons
│   ├── pages.js                # Route views (Home, Shop, PDP, Cart, Wishlist, etc.)
│   ├── app.js                  # SPA router, search/filter/sort, drawers & modals
│   ├── animations.js           # Scroll progress, parallax, tilt & reveal engine
│   └── admin.js                # Admin CMS controller & offline Export Studio
├── docs/                       # README portfolio screenshots
│   ├── storefront-home.png
│   ├── featured-collection.png
│   └── admin-cms.png
├── images/                     # Brand & product photography (19 assets)
├── supabase/
│   ├── schema.sql              # Working schema (replace or ignore before public push)
│   ├── schema.example.sql      # Redacted public template (tables, RLS, storage & seed)
│   └── SETUP-GUIDE.md          # Step-by-step Supabase setup walkthrough
├── .gitignore                  # Ignores OS junk, env files, backups & optional secrets
├── netlify.toml                # Security headers & cache-control rules
├── robots.txt                  # Search crawler rules
└── sitemap.xml                 # Sitemap definition
```

---

## Getting Started

### 1. Run Locally (Storefront Only / Fallback Mode)
No build step or package installation is required. Serve the folder with any static server:

```bash
# Option A: VS Code Live Server extension (open index.html)
# Option B: Python
python -m http.server 8000
# Then open http://localhost:8000
```

Without Supabase configured, both `index.html` and `admin.html` run seamlessly in **local mode** (and `admin.html` lets you export updated config files).

### 2. Connect Supabase (Full-Stack Mode)
Follow [supabase/SETUP-GUIDE.md](supabase/SETUP-GUIDE.md):
1. Create a free Supabase project and run [supabase/schema.example.sql](supabase/schema.example.sql) in the SQL Editor (replace the placeholder admin email and contact details with your own before running).
2. Create an Auth user matching your `admin_users` email.
3. Copy `js/data/supabaseConfig.example.js` to `js/data/supabaseConfig.js` and paste your project's URL and **publishable/anon key**.

### 3. Deploy to Netlify
- **Drag & Drop:** Upload the `maison-amour` folder at [app.netlify.com/drop](https://app.netlify.com/drop).
- **Git-based CI/CD:** Push to GitHub and import into Netlify. Leave **Build command** empty and set **Publish directory** to `.` — headers and caching are automatically applied from [netlify.toml](netlify.toml).

---

## Engineering Trade-offs & Decisions

- **Vanilla JS over React/Next.js:** Eliminated build tooling and bundle overhead for instant static deploys and direct control over DOM rendering, CSS, and animation performance.
- **WhatsApp checkout over online payments:** Reduced purchase friction for an early-stage D2C brand while still capturing structured orders (`MA-YYYY-XXXX`) inside PostgreSQL for tracking.
- **Dual-mode adapter pattern:** Allows safe local demos, instant offline previews, and easy static recovery even if the external backend is unavailable.
- **RLS-enforced security:** Kept the frontend serverless by moving all authorization rules into PostgreSQL rather than maintaining a custom Node/Express API.

---

## Roadmap

- [ ] Replace placeholder domain in `robots.txt` and `sitemap.xml` with the live production URL
- [ ] Add automated Playwright end-to-end tests for cart, search, and admin auth flows
- [ ] Migrate from hash routing (`/#/shop`) to History API routes for improved per-page SEO indexing
- [ ] Add optional online payment integration (e.g., Razorpay) alongside WhatsApp checkout
- [ ] Add WebP/AVIF responsive image optimization and publish Lighthouse scores

---

## Pre-Launch Checklist (Store Owner)

Before going live with a real store:
- [ ] Replace sample contact info, WhatsApp number, Instagram URL, and email in `site_settings` / `js/data/siteConfig.js`
- [ ] Confirm final prices and set `isPricePlaceholder: false` (clear `samplePriceNotice`)
- [ ] Verify exact material specs, sizes, care details, and real product photography in `images/` or Supabase Storage
- [ ] Finalize Shipping, Return/Exchange, Privacy, and Terms policies
- [x] Replace `YOUR-SITE-URL.netlify.app` in `robots.txt`, `sitemap.xml`, and this README
- [ ] Scrub personal contact details before publishing the repository publicly
