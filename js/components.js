/**
 * MAISON AMOUR — Shared Luxury UI Components & Icons
 */

(function () {
  const { escapeHtml, formatINR } = window.Store;

  const Icons = {
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7.2"/><path d="m20 20-3.8-3.8"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.4s-7.5-4.7-9.6-9C.9 8.2 2.8 4.8 6.4 4.8c2.1 0 3.7 1.1 4.6 2.5.4.5.6.8 1 .8s.6-.3 1-.8c.9-1.4 2.5-2.5 4.6-2.5 3.6 0 5.5 3.4 4 6.6-2.1 4.3-9.6 9-9.6 9z"/></svg>`,
    bag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
    sparkle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6-5.6-1.9 5.6-1.9L12 3z"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7.5 3v6c0 4.6-3.2 8-7.5 9.3C7.7 20 4.5 16.6 4.5 12V6L12 3z"/><path d="m9 12 2 2 4-4"/></svg>`,
    infinity: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18.2 8.2a3.8 3.8 0 0 1 0 7.6c-3 0-4.9-7.6-12.4-7.6a3.8 3.8 0 0 0 0 7.6c3 0 4.9-7.6 12.4-7.6z"/></svg>`,
    crown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18h18M4.5 14l-1.5-7 5 3.5L12 5l4 5.5 5-3.5-1.5 7H4.5z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.8a8 8 0 0 1-11.9 7L4 20l1.2-3.9A8 8 0 1 1 20 11.8z"/><path d="M9.6 9.3c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.8 4.4 3.8 2.1.8 2.6.7 3 .6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.4l-1.4-.7c-.2-.1-.4-.1-.5.1-.2.2-.6.7-.7.9-.1.2-.3.2-.5.1a6.4 6.4 0 0 1-3-2.6c-.2-.3 0-.5.1-.6l.4-.5c.1-.1.2-.3.1-.5l-.7-1.6z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="m3.5 6 8.5 6.5L20.5 6"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="1.5"/><path d="M5 15H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 3h9a1.5 1.5 0 0 1 1.5 1.5V5"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>`,
  };

  function renderAnnouncementBar() {
    const el = document.getElementById("announcement-bar");
    if (!el) return;
    const msgs = window.SITE_CONFIG.announcements || [];
    if (!msgs.length) {
      el.style.display = "none";
      return;
    }
    el.innerHTML = `
      <div class="announcement-bar__inner">
        <span class="announcement-bar__dot" aria-hidden="true"></span>
        <span id="announcement-text" class="announcement-bar__text">${escapeHtml(msgs[0])}</span>
        <span class="announcement-bar__dot" aria-hidden="true"></span>
      </div>
    `;
  }

  function renderOrnamentDivider(align = "center") {
    return `
      <div class="ornament-divider ${align === "left" ? "ornament-divider--left" : ""}" aria-hidden="true">
        <span class="ornament-divider__line"></span>
        <span class="ornament-divider__star"></span>
        <span class="ornament-divider__line"></span>
      </div>
    `;
  }

  function renderHeader(currentRoute = "home") {
    const header = document.getElementById("site-header");
    if (!header) return;
    const cartCount = window.Store.getCartCount();
    const wishCount = window.Store.getWishlistCount();

    const leftLinks = [
      { label: "Home", href: "#/", key: "home" },
      { label: "Shop", href: "#/shop", key: "shop" },
      { label: "Rings", href: "#/shop?category=rings", key: "rings" },
      { label: "Chains", href: "#/shop?category=chains", key: "chains" },
      { label: "Bracelets", href: "#/shop?category=bracelets", key: "bracelets" },
    ];
    const rightLinks = [
      { label: "About Us", href: "#/about", key: "about" },
      { label: "Contact", href: "#/contact", key: "contact" },
    ];

    header.innerHTML = `
      <div class="container header-inner">
        <div class="header-left">
          <button type="button" class="icon-btn hamburger-btn" data-action="open-menu" aria-label="Open navigation menu">
            ${Icons.menu}
          </button>
          <nav class="header-nav" aria-label="Primary navigation">
            ${leftLinks
              .map(
                (l) =>
                  `<a href="${l.href}" class="nav-link ${currentRoute === l.key ? "is-active" : ""}">${escapeHtml(l.label)}</a>`
              )
              .join("")}
          </nav>
        </div>

        <a href="#/" class="brand-logo" aria-label="${escapeHtml(SITE_CONFIG.brandFullName)} home">
          <span class="monogram-crest brand-logo__crest">
            <img src="${escapeHtml(SITE_CONFIG.brandAssets.monogram)}" alt="MA monogram" />
          </span>
          <span class="brand-logo__text">
            <span class="brand-logo__wordmark">${escapeHtml(SITE_CONFIG.brandName)}</span>
            <span class="brand-logo__sub">${escapeHtml(SITE_CONFIG.brandSubtitle)}</span>
          </span>
        </a>

        <div class="header-actions">
          <nav class="header-nav-secondary" aria-label="Secondary navigation">
            ${rightLinks
              .map(
                (l) =>
                  `<a href="${l.href}" class="nav-link ${currentRoute === l.key ? "is-active" : ""}">${escapeHtml(l.label)}</a>`
              )
              .join("")}
          </nav>
          <button type="button" class="icon-btn" data-action="open-search" aria-label="Search jewellery">
            ${Icons.search}
          </button>
          <a href="#/wishlist" class="icon-btn" aria-label="Wishlist (${wishCount} items)">
            ${Icons.heart}
            <span class="icon-badge ${wishCount === 0 ? "is-hidden" : ""}" data-wishlist-badge>${wishCount}</span>
          </a>
          <button type="button" class="icon-btn" data-action="open-cart" aria-label="Shopping bag (${cartCount} items)">
            ${Icons.bag}
            <span class="icon-badge ${cartCount === 0 ? "is-hidden" : ""}" data-cart-badge>${cartCount}</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const year = new Date().getFullYear();
    const igUrl = SITE_CONFIG.contact.instagramUrl || "";
    const waData = window.Store.buildWhatsAppUrl(`Hello ${SITE_CONFIG.brandFullName}, I have a question about your jewellery collection.`);

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <span class="monogram-crest footer-crest">
              <img src="${escapeHtml(SITE_CONFIG.brandAssets.monogram)}" alt="MA monogram crest" />
            </span>
            <p class="footer-brand__name">${escapeHtml(SITE_CONFIG.brandName)}</p>
            <p class="footer-brand__sub">${escapeHtml(SITE_CONFIG.brandSubtitle)}</p>
            ${renderOrnamentDivider("left")}
            <p class="footer-brand__tagline">&ldquo;${escapeHtml(SITE_CONFIG.tagline)}&rdquo;</p>
            <p class="footer-brand__desc">
              Timeless anti-tarnish jewellery and romantic everyday accessories thoughtfully curated for modern women across India.
            </p>
            <div class="footer-socials">
              ${
                igUrl
                  ? `<a class="footer-social-btn" href="${escapeHtml(igUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Instagram ${escapeHtml(SITE_CONFIG.contact.instagramHandle)}">${Icons.instagram}</a>`
                  : `<button type="button" class="footer-social-btn" data-action="instagram-placeholder" aria-label="Instagram handle placeholder">${Icons.instagram}</button>`
              }
              <button type="button" class="footer-social-btn" data-action="open-wa-contact" aria-label="Contact on WhatsApp">${Icons.whatsapp}</button>
              <a class="footer-social-btn" href="mailto:${escapeHtml(SITE_CONFIG.contact.email)}" aria-label="Email ${escapeHtml(SITE_CONFIG.brandFullName)}">${Icons.mail}</a>
            </div>
          </div>

          <div>
            <h3 class="footer-col__title">Shop</h3>
            <ul class="footer-links">
              <li><a href="#/shop">All Jewellery</a></li>
              <li><a href="#/shop?category=rings">Rings</a></li>
              <li><a href="#/shop?category=chains">Chains</a></li>
              <li><a href="#/shop?category=necklaces">Necklaces</a></li>
              <li><a href="#/shop?category=bracelets">Bracelets</a></li>
              <li><a href="#/shop?category=earrings">Earrings</a></li>
              <li><a href="#/shop?filter=gifts">Gift Collection</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-col__title">${escapeHtml(SITE_CONFIG.brandName)}</h3>
            <ul class="footer-links">
              <li><a href="#/about">About Us</a></li>
              <li><a href="#/contact">Contact Us</a></li>
              <li><a href="#/faq">FAQs</a></li>
              <li><a href="#/wishlist">Wishlist</a></li>
              <li><a href="#/cart">Shopping Bag</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-col__title">Policies (Draft Templates)</h3>
            <ul class="footer-links">
              <li><a href="#/policy/shipping">Shipping Policy</a></li>
              <li><a href="#/policy/returns">Return Policy</a></li>
              <li><a href="#/policy/privacy">Privacy Policy</a></li>
              <li><a href="#/policy/terms">Terms &amp; Conditions</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-swans">
          <img src="${escapeHtml(SITE_CONFIG.brandAssets.swansDetail)}" alt="Romantic mirrored ivory swans of Maison Amour by Rahmat" loading="lazy" />
        </div>

        <div class="footer-bottom">
          <span>&copy; ${year} ${escapeHtml(SITE_CONFIG.brandFullName)}. All rights reserved.</span>
          <span>${waData.isPlaceholder ? "Owner preview mode — replace placeholder contacts &amp; policies before launch." : escapeHtml(SITE_CONFIG.tagline)}</span>
        </div>
      </div>
    `;
  }

  function renderProductCard(product, options = {}) {
    const wishlisted = window.Store.isWishlisted(product.id);
    const categoryLabel =
      product.category.charAt(0).toUpperCase() + product.category.slice(1);
    const shortMat =
      product.material && product.material.includes("Gold-tone anti-tarnish")
        ? "Anti-tarnish gold-tone finish"
        : product.material;

    return `
      <article class="product-card ${options.reveal ? "reveal" : ""}" data-product-id="${escapeHtml(product.id)}">
        <div class="product-card__media">
          <a href="#/product/${escapeHtml(product.id)}" class="product-card__link" aria-label="View ${escapeHtml(product.name)}">
            <img
              src="${escapeHtml(product.images[0])}"
              alt="${escapeHtml(product.name)} — ${escapeHtml(categoryLabel)} by Maison Amour"
              class="product-card__img"
              loading="lazy"
              decoding="async"
            />
          </a>
          ${
            product.inStock === false
              ? `<span class="product-card__badge" style="background:rgba(128,34,48,0.92); color:#FFE3E7; border-color:rgba(242,165,176,0.5);">Sold Out</span>`
              : product.badge
              ? `<span class="product-card__badge">${escapeHtml(product.badge)}</span>`
              : ""
          }
          <button
            type="button"
            class="product-card__wishlist ${wishlisted ? "is-active" : ""}"
            data-action="toggle-wishlist"
            data-id="${escapeHtml(product.id)}"
            aria-label="${wishlisted ? "Remove from" : "Add to"} wishlist: ${escapeHtml(product.name)}"
            aria-pressed="${wishlisted ? "true" : "false"}"
          >
            ${Icons.heart}
          </button>

          <div class="product-card__hover-actions">
            <button
              type="button"
              class="product-card__action-btn"
              data-action="add-to-cart"
              data-id="${escapeHtml(product.id)}"
            >
              Add to Bag
            </button>
            <button
              type="button"
              class="product-card__action-btn product-card__action-btn--ghost"
              data-action="quick-view"
              data-id="${escapeHtml(product.id)}"
              aria-label="Quick view ${escapeHtml(product.name)}"
              title="Quick view"
            >
              ${Icons.eye}
            </button>
          </div>
        </div>

        <div class="product-card__body">
          <span class="product-card__category">${escapeHtml(categoryLabel)}</span>
          <h3 class="product-card__title">
            <a href="#/product/${escapeHtml(product.id)}">${escapeHtml(product.name)}</a>
          </h3>
          ${
            shortMat
              ? `<p class="product-card__material">${escapeHtml(shortMat)}</p>`
              : ""
          }
          <div class="product-card__footer">
            <span class="product-card__price">${formatINR(product.price)}</span>
            ${
              product.isPricePlaceholder
                ? `<span class="product-card__price-tag">Sample price</span>`
                : ""
            }
          </div>

          <div class="product-card__mobile-actions">
            <button
              type="button"
              class="product-card__action-btn"
              data-action="add-to-cart"
              data-id="${escapeHtml(product.id)}"
            >
              Add to Bag
            </button>
            <button
              type="button"
              class="product-card__action-btn product-card__action-btn--ghost"
              data-action="quick-view"
              data-id="${escapeHtml(product.id)}"
              aria-label="Quick view ${escapeHtml(product.name)}"
            >
              ${Icons.eye}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderSkeletonGrid(count = 4) {
    return `
      <div class="product-grid" aria-hidden="true">
        ${Array.from({ length: count })
          .map(
            () => `
          <div>
            <div class="skeleton" style="aspect-ratio: 3/4; width: 100%;"></div>
            <div class="skeleton" style="height: 12px; width: 42%; margin-top: 0.9rem;"></div>
            <div class="skeleton" style="height: 18px; width: 78%; margin-top: 0.45rem;"></div>
            <div class="skeleton" style="height: 14px; width: 32%; margin-top: 0.55rem;"></div>
          </div>`
          )
          .join("")}
      </div>
    `;
  }

  function renderCartDrawerShell() {
    const root = document.getElementById("cart-drawer-root");
    if (!root) return;
    const items = window.Store.getCart();
    const subtotal = window.Store.getCartSubtotal();
    const count = window.Store.getCartCount();

    const wasOpen = Boolean(document.getElementById("cart-drawer")?.classList.contains("is-open"));

    root.innerHTML = `
      <div id="cart-backdrop" class="backdrop ${wasOpen ? "is-open" : ""}" data-action="close-overlays"></div>
      <aside
        id="cart-drawer"
        class="drawer ${wasOpen ? "is-open" : ""}"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
      >
        <div class="drawer__header">
          <h2 class="drawer__title">Your Bag (${count})</h2>
          <button type="button" class="icon-btn" data-action="close-overlays" aria-label="Close shopping bag">
            ${Icons.close}
          </button>
        </div>

        <div class="drawer__body">
          ${
            items.length === 0
              ? `
            <div class="empty-state" style="border:none; background:transparent; padding-block:3rem;">
              <div class="empty-state__icon">${Icons.bag}</div>
              <h3 class="empty-state__title">Your bag is empty</h3>
              <p class="empty-state__text">Discover timeless rings, chains, and delicate keepsakes crafted for everyday love.</p>
              <a href="#/shop" class="btn btn--primary btn--sm" data-action="close-overlays">Explore Collection</a>
            </div>
          `
              : items
                  .map(
                    (item) => `
            <div class="cart-item">
              <a href="#/product/${escapeHtml(item.product.id)}" data-action="close-overlays">
                <img src="${escapeHtml(item.product.images[0])}" alt="${escapeHtml(item.product.name)}" class="cart-item__img" />
              </a>
              <div>
                <a href="#/product/${escapeHtml(item.product.id)}" class="cart-item__name" data-action="close-overlays">
                  ${escapeHtml(item.product.name)}
                </a>
                <p class="cart-item__meta">Size: ${escapeHtml(item.size)} · ${formatINR(item.product.price)} each</p>
                <div class="cart-item__row">
                  <div class="qty-control" aria-label="Quantity for ${escapeHtml(item.product.name)}">
                    <button type="button" class="qty-btn" style="width:30px;height:30px;" data-action="cart-dec" data-id="${escapeHtml(item.product.id)}" data-size="${escapeHtml(item.size)}" aria-label="Decrease quantity">&minus;</button>
                    <span class="qty-value" style="min-width:26px;font-size:0.8rem;">${item.qty}</span>
                    <button type="button" class="qty-btn" style="width:30px;height:30px;" data-action="cart-inc" data-id="${escapeHtml(item.product.id)}" data-size="${escapeHtml(item.size)}" aria-label="Increase quantity">+</button>
                  </div>
                  <span class="cart-item__price">${formatINR(item.lineTotal)}</span>
                </div>
                <button type="button" class="cart-remove-btn" style="margin-top:0.45rem;" data-action="cart-remove" data-id="${escapeHtml(item.product.id)}" data-size="${escapeHtml(item.size)}">Remove</button>
              </div>
            </div>
          `
                  )
                  .join("")
          }
        </div>

        ${
          items.length > 0
            ? `
          <div class="drawer__footer">
            <div class="subtotal-row">
              <span class="subtotal-row__label">Subtotal</span>
              <span class="subtotal-row__amount">${formatINR(subtotal)}</span>
            </div>
            <p class="price-note-inline" style="margin:0 0 1rem;">
              ${escapeHtml(SITE_CONFIG.samplePriceNotice || "Delivery charges & availability are confirmed via WhatsApp.")}
            </p>
            <div style="display:flex; flex-direction:column; gap:0.6rem;">
              <button type="button" class="btn btn--whatsapp btn--full" data-action="checkout-whatsapp">
                ${Icons.whatsapp}
                Order on WhatsApp
              </button>
              <a href="#/cart" class="btn btn--outline btn--full btn--sm" data-action="close-overlays">
                View Full Bag
              </a>
              <button type="button" class="btn btn--sm" style="color:var(--muted);" data-action="close-overlays">
                Continue Shopping
              </button>
            </div>
          </div>
        `
            : ""
        }
      </aside>
    `;
  }

  function renderMobileMenu() {
    const root = document.getElementById("mobile-menu-root");
    if (!root) return;
    const links = [
      { label: "Home", href: "#/" },
      { label: "Shop All", href: "#/shop" },
      { label: "Rings", href: "#/shop?category=rings" },
      { label: "Chains", href: "#/shop?category=chains" },
      { label: "Necklaces", href: "#/shop?category=necklaces" },
      { label: "Bracelets", href: "#/shop?category=bracelets" },
      { label: "Earrings", href: "#/shop?category=earrings" },
      { label: "Gift Collection", href: "#/shop?filter=gifts" },
      { label: "About Us", href: "#/about" },
      { label: "FAQs", href: "#/faq" },
      { label: "Contact", href: "#/contact" },
      { label: "Wishlist", href: "#/wishlist" },
    ];

    root.innerHTML = `
      <div id="menu-backdrop" class="backdrop" data-action="close-overlays"></div>
      <aside id="mobile-drawer" class="drawer drawer--left" role="dialog" aria-modal="true" aria-label="Navigation menu">
        <div class="drawer__header">
          <div style="display:flex; align-items:center; gap:0.5rem;">
            <span class="monogram-crest" style="width:36px; height:32px;">
              <img src="${escapeHtml(SITE_CONFIG.brandAssets.monogram)}" alt="MA monogram" />
            </span>
            <span class="brand-logo__wordmark" style="font-size:1.45rem;">${escapeHtml(SITE_CONFIG.brandName)}</span>
          </div>
          <button type="button" class="icon-btn" data-action="close-overlays" aria-label="Close navigation menu">
            ${Icons.close}
          </button>
        </div>
        <div class="drawer__body">
          <nav class="mobile-nav-list" aria-label="Mobile navigation">
            ${links
              .map(
                (l) => `
              <a href="${l.href}" class="mobile-nav-link" data-action="close-overlays">
                <span>${escapeHtml(l.label)}</span>
                <span style="color:var(--gold); font-size:0.9rem;">&rarr;</span>
              </a>`
              )
              .join("")}
          </nav>
          <p class="price-note-inline" style="margin-top:1.8rem;">${escapeHtml(SITE_CONFIG.tagline)}</p>
        </div>
      </aside>
    `;
  }

  function renderSearchOverlay() {
    const root = document.getElementById("search-overlay-root");
    if (!root) return;
    root.innerHTML = `
      <div id="search-backdrop" class="backdrop" data-action="close-overlays"></div>
      <div id="search-overlay" class="search-overlay" role="dialog" aria-modal="true" aria-label="Search Maison Amour">
        <div class="container">
          <div class="search-overlay__bar">
            <span style="color:var(--gold); width:22px; height:22px; display:inline-flex;">${Icons.search}</span>
            <input
              id="global-search-input"
              type="search"
              class="search-overlay__input"
              placeholder="Search rings, chains, pearl necklaces, gifts..."
              aria-label="Search products"
              autocomplete="off"
            />
            <button type="button" class="icon-btn" data-action="close-overlays" aria-label="Close search">
              ${Icons.close}
            </button>
          </div>
          <div id="global-search-results"></div>
        </div>
      </div>
    `;
  }

  function renderAccordion(items) {
    return `
      <div class="accordion-list">
        ${items
          .map(
            (item, idx) => `
          <div class="accordion-item" data-accordion-item>
            <button
              type="button"
              class="accordion-trigger"
              data-action="toggle-accordion"
              aria-expanded="false"
              aria-controls="acc-panel-${idx}"
            >
              <span>${escapeHtml(item.title)}</span>
              <span class="accordion-trigger__icon">${Icons.plus}</span>
            </button>
            <div id="acc-panel-${idx}" class="accordion-panel" role="region">
              <div class="accordion-panel__inner">${item.contentHtml}</div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function showToast(message) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span style="width:16px;height:16px;color:var(--gold);display:inline-flex;">${Icons.check}</span><span>${escapeHtml(message)}</span>`;
    root.appendChild(toast);
    setTimeout(() => {
      toast.classList.add("is-leaving");
      setTimeout(() => toast.remove(), 300);
    }, 3100);
  }

  window.UI = {
    Icons,
    renderOrnamentDivider,
    renderAnnouncementBar,
    renderHeader,
    renderFooter,
    renderProductCard,
    renderSkeletonGrid,
    renderCartDrawerShell,
    renderMobileMenu,
    renderSearchOverlay,
    renderAccordion,
    showToast,
  };
})();
