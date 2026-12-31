/**
 * MAISON AMOUR — Main Application Controller & Hash Router
 */

(function () {
  const { escapeHtml, formatINR } = window.Store;
  const { Icons, renderProductCard, renderSkeletonGrid, showToast } = window.UI;

  let announcementTimer = null;
  let announcementIdx = 0;
  let revealObserver = null;

  const shopState = {
    category: "all",
    filter: "",
    q: "",
    sort: "featured",
    maxPrice: 1500,
  };

  let pdpState = {
    productId: null,
    size: null,
    qty: 1,
  };

  /* ------------------------------------------------------------------------
     Route Parsing & SEO Title Updates
     ------------------------------------------------------------------------ */
  function parseHash() {
    const raw = window.location.hash.replace(/^#\/?/, "");
    const [pathPart, queryPart] = raw.split("?");
    const path = pathPart || "";
    const params = {};
    if (queryPart) {
      new URLSearchParams(queryPart).forEach((val, key) => {
        params[key] = val;
      });
    }
    return { path, params };
  }

  function updateDocumentMeta(title, description) {
    document.title = `${title} | ${SITE_CONFIG.brandFullName || SITE_CONFIG.brandName}`;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl && description) descEl.setAttribute("content", description);
  }

  /* ------------------------------------------------------------------------
     Announcement Bar Rotation
     ------------------------------------------------------------------------ */
  function startAnnouncementRotation() {
    if (announcementTimer) clearInterval(announcementTimer);
    const msgs = window.SITE_CONFIG.announcements || [];
    if (msgs.length <= 1) return;

    announcementTimer = setInterval(() => {
      const textEl = document.getElementById("announcement-text");
      if (!textEl) return;
      textEl.classList.add("is-fading");
      setTimeout(() => {
        announcementIdx = (announcementIdx + 1) % msgs.length;
        textEl.textContent = msgs[announcementIdx];
        textEl.classList.remove("is-fading");
      }, 420);
    }, window.SITE_CONFIG.announcementIntervalMs || 4200);
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function initReveals() {
    if (revealObserver) revealObserver.disconnect();
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Header & Badges Sync
     ------------------------------------------------------------------------ */
  function syncBadges() {
    const cartCount = window.Store.getCartCount();
    const wishCount = window.Store.getWishlistCount();

    document.querySelectorAll("[data-cart-badge]").forEach((el) => {
      el.textContent = String(cartCount);
      el.classList.toggle("is-hidden", cartCount === 0);
      const btn = el.closest("button");
      if (btn) btn.setAttribute("aria-label", `Shopping bag (${cartCount} items)`);
    });
    document.querySelectorAll("[data-wishlist-badge]").forEach((el) => {
      el.textContent = String(wishCount);
      el.classList.toggle("is-hidden", wishCount === 0);
      const link = el.closest("a");
      if (link) link.setAttribute("aria-label", `Wishlist (${wishCount} items)`);
    });
  }

  function syncWishlistButtons() {
    document.querySelectorAll('[data-action="toggle-wishlist"]').forEach((btn) => {
      const id = btn.getAttribute("data-id");
      const active = window.Store.isWishlisted(id);
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      if (btn.classList.contains("btn")) {
        btn.style.color = active ? "var(--rose-heart)" : "";
        btn.style.borderColor = active ? "var(--rose-heart)" : "";
        btn.innerHTML = `${Icons.heart} ${active ? "Wishlisted" : "Wishlist"}`;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Shop Filtering, Sorting & Skeleton Transition
     ------------------------------------------------------------------------ */
  function getFilteredProducts() {
    const query = shopState.q.trim().toLowerCase();
    let list = window.MAISON_PRODUCTS.filter((p) => {
      if (shopState.filter === "gifts" && !p.giftWorthy) return false;
      if (shopState.filter === "anti-tarnish" && !p.antiTarnish) return false;
      if (!shopState.filter && shopState.category !== "all" && p.category !== shopState.category) {
        return false;
      }
      if (p.price > shopState.maxPrice) return false;
      if (query) {
        const hay = `${p.name} ${p.category} ${p.description} ${p.material}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    switch (shopState.sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort((a, b) => (b.releaseOrder || 0) - (a.releaseOrder || 0));
        break;
      case "popular":
        list.sort((a, b) => (a.popularityRank ?? 999) - (b.popularityRank ?? 999));
        break;
      default:
        list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }
    return list;
  }

  function renderShopGrid(withSkeleton = false) {
    const container = document.getElementById("shop-products-container");
    const countLabel = document.getElementById("shop-count-label");
    if (!container) return;

    const list = getFilteredProducts();
    if (countLabel) {
      countLabel.textContent = `Showing ${list.length} ${list.length === 1 ? "piece" : "pieces"}`;
    }

    const paint = () => {
      if (list.length === 0) {
        container.innerHTML = `
          <div class="empty-state">
            <div class="empty-state__icon">${Icons.search}</div>
            <h2 class="empty-state__title">No matching pieces found</h2>
            <p class="empty-state__text">Try clearing your search or exploring another category in the Maison Amour collection.</p>
            <button type="button" class="btn btn--primary btn--sm" data-action="reset-shop-filters">Show All Jewellery</button>
          </div>
        `;
      } else {
        container.innerHTML = `<div class="product-grid is-page-turn">${list.map((p) => renderProductCard(p)).join("")}</div>`;
      }
    };

    if (withSkeleton) {
      container.innerHTML = renderSkeletonGrid(Math.min(4, Math.max(2, list.length || 4)));
      setTimeout(paint, 190);
    } else {
      paint();
    }
  }

  function bindShopControls() {
    const searchInput = document.getElementById("shop-search-input");
    const rangeInput = document.getElementById("shop-price-range");
    const maxLabel = document.getElementById("shop-max-price-label");
    const sortSelect = document.getElementById("shop-sort-select");

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        shopState.q = e.target.value;
        renderShopGrid(false);
      });
    }
    if (rangeInput) {
      rangeInput.addEventListener("input", (e) => {
        shopState.maxPrice = Number(e.target.value);
        if (maxLabel) maxLabel.textContent = formatINR(shopState.maxPrice);
        renderShopGrid(false);
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        shopState.sort = e.target.value;
        renderShopGrid(true);
      });
    }

    document.querySelectorAll("[data-shop-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        shopState.category = btn.getAttribute("data-shop-cat");
        shopState.filter = "";
        window.location.hash =
          shopState.category === "all" ? "#/shop" : `#/shop?category=${shopState.category}`;
      });
    });

    document.querySelectorAll("[data-shop-special]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sp = btn.getAttribute("data-shop-special");
        shopState.filter = sp;
        shopState.category = "all";
        window.location.hash = `#/shop?filter=${sp}`;
      });
    });
  }

  /* ------------------------------------------------------------------------
     Overlays, Drawers & Modals
     ------------------------------------------------------------------------ */
  function closeOverlays() {
    ["cart-drawer", "cart-backdrop", "mobile-drawer", "menu-backdrop", "search-overlay", "search-backdrop"].forEach(
      (id) => document.getElementById(id)?.classList.remove("is-open")
    );
    const modalRoot = document.getElementById("modal-root");
    if (modalRoot) modalRoot.innerHTML = "";
    document.body.classList.remove("no-scroll");
  }

  function openCartDrawer() {
    closeOverlays();
    window.UI.renderCartDrawerShell();
    requestAnimationFrame(() => {
      document.getElementById("cart-backdrop")?.classList.add("is-open");
      document.getElementById("cart-drawer")?.classList.add("is-open");
      document.body.classList.add("no-scroll");
    });
  }

  function openMobileMenu() {
    closeOverlays();
    document.getElementById("menu-backdrop")?.classList.add("is-open");
    document.getElementById("mobile-drawer")?.classList.add("is-open");
    document.body.classList.add("no-scroll");
    setTimeout(() => {
      root.querySelector(".modal-close")?.focus({ preventScroll: true });
    }, 30);
  }

  function openSearchOverlay() {
    closeOverlays();
    document.getElementById("search-backdrop")?.classList.add("is-open");
    document.getElementById("search-overlay")?.classList.add("is-open");
    document.body.classList.add("no-scroll");
    setTimeout(() => {
      const input = document.getElementById("global-search-input");
      if (input) {
        input.value = "";
        input.focus();
        updateGlobalSearch("");
      }
    }, 80);
  }

  function updateGlobalSearch(query) {
    const out = document.getElementById("global-search-results");
    if (!out) return;
    const q = query.trim().toLowerCase();
    const matches = (q
      ? window.MAISON_PRODUCTS.filter((p) =>
          `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(q)
        )
      : window.MAISON_PRODUCTS.filter((p) => p.featured)
    ).slice(0, 4);

    if (matches.length === 0) {
      out.innerHTML = `<p style="padding-top:1.25rem; font-size:0.86rem; color:var(--muted);">No jewellery pieces found for &ldquo;${escapeHtml(query)}&rdquo;.</p>`;
      return;
    }

    out.innerHTML = `
      <div class="search-results-grid">
        ${matches
          .map(
            (p) => `
          <a href="#/product/${escapeHtml(p.id)}" class="search-mini-card" data-action="close-overlays">
            <img src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.name)}" />
            <div>
              <p style="font-family:var(--font-serif); font-size:1.05rem; margin:0; color:var(--gold-light); line-height:1.15;">${escapeHtml(p.name)}</p>
              <p style="font-size:0.75rem; margin:0.2rem 0 0; color:var(--muted);">${formatINR(p.price)}</p>
            </div>
          </a>`
          )
          .join("")}
      </div>
      ${
        q
          ? `<div style="margin-top:1.1rem;"><a href="#/shop?q=${encodeURIComponent(query)}" class="btn-link" data-action="close-overlays">View all results in Shop ${Icons.arrowRight}</a></div>`
          : ""
      }
    `;
  }

  function openModal(html, narrow = false) {
    closeOverlays();
    const root = document.getElementById("modal-root");
    if (!root) return;
    root.innerHTML = `
      <div class="backdrop is-open" data-action="close-overlays"></div>
      <div class="modal-wrap is-open" role="dialog" aria-modal="true">
        <div class="modal-panel ${narrow ? "modal-panel--narrow" : ""}">
          <button type="button" class="modal-close" data-action="close-overlays" aria-label="Close modal">
            ${Icons.close}
          </button>
          ${html}
        </div>
      </div>
    `;
    document.body.classList.add("no-scroll");
    setTimeout(() => {
      root.querySelector(".modal-close")?.focus({ preventScroll: true });
    }, 30);
  }

  function openQuickView(productId) {
    const p = window.Store.getProductById(productId);
    if (!p) return;
    const catLabel = p.category.charAt(0).toUpperCase() + p.category.slice(1);
    openModal(`
      <div class="quickview-grid">
        <img src="${escapeHtml(p.images[0])}" alt="${escapeHtml(p.name)}" class="quickview-grid__img" />
        <div class="quickview-grid__body">
          <span class="eyebrow">${escapeHtml(catLabel)}</span>
          <h2 style="font-family:var(--font-serif); font-size:2rem; font-weight:400; color:var(--gold-light); margin:0.4rem 0 0.55rem; line-height:1.12;">${escapeHtml(p.name)}</h2>
          <p style="font-size:1.18rem; font-weight:500; margin:0 0 0.9rem; color:var(--cream);">
            ${formatINR(p.price)}
            ${p.isPricePlaceholder ? `<span class="price-note-inline" style="margin-left:0.4rem;">(Sample price)</span>` : ""}
          </p>
          <p style="font-size:0.86rem; line-height:1.7; color:var(--cream-soft); margin:0 0 1.2rem;">${escapeHtml(p.description)}</p>
          <p style="font-size:0.76rem; color:var(--muted); margin:0 0 1.4rem;"><strong style="color:var(--gold-light);">Material:</strong> ${escapeHtml(p.material)}</p>
          <div style="display:flex; flex-direction:column; gap:0.65rem;">
            <button type="button" class="btn btn--gold btn--full" data-action="add-to-cart" data-id="${escapeHtml(p.id)}">
              ${Icons.bag} Add to Bag
            </button>
            <a href="#/product/${escapeHtml(p.id)}" class="btn btn--outline btn--full btn--sm" data-action="close-overlays">
              View Full Details ${Icons.arrowRight}
            </a>
          </div>
        </div>
      </div>
    `);
  }

  function openLightbox(idx) {
    const post = window.SITE_CONFIG.social.posts[idx];
    if (!post) return;
    openModal(
      `
      <div style="padding:0.25rem 0 1.2rem; text-align:center;">
        <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.alt)}" style="width:100%; max-height:68vh; object-fit:contain; background:var(--burgundy-deep);" />
        <p style="font-family:var(--font-serif); font-size:1.25rem; color:var(--gold-light); margin:1.1rem 1.5rem 0.35rem;">${escapeHtml(post.caption)}</p>
        <p class="price-note-inline" style="margin:0;">${escapeHtml(SITE_CONFIG.contact.instagramHandle)} (editable placeholder handle)</p>
      </div>
    `,
      false
    );
  }

  function openWhatsAppFlow(customMessage) {
    const wa = window.Store.buildWhatsAppUrl(customMessage);
    if (!wa.isPlaceholder) {
      window.open(wa.url, "_blank", "noopener,noreferrer");
      showToast("Opening WhatsApp with your prepared message.");
      return;
    }

    openModal(
      `
      <div>
        <div style="display:flex; align-items:center; gap:0.85rem; margin-bottom:0.5rem;">
          <span class="monogram-crest" style="width:48px; height:40px; flex-shrink:0;">
            <img src="${escapeHtml(SITE_CONFIG.brandAssets.monogram)}" alt="MA monogram" />
          </span>
          <div>
            <span class="eyebrow">WhatsApp Order Inquiry</span>
            <h2 style="font-family:var(--font-serif); font-size:1.78rem; font-weight:400; color:var(--gold-light); margin:0.15rem 0 0; line-height:1.15;">
              Preview Your Prefilled Message
            </h2>
          </div>
        </div>
        <div class="placeholder-banner" style="margin-bottom:0.85rem;">
          <span style="width:17px; height:17px; color:var(--gold); flex-shrink:0;">${Icons.info}</span>
          <span>
            <strong>WhatsApp number placeholder active:</strong> Replace <code>whatsappNumber</code> in <code>js/data/siteConfig.js</code> with your real number (e.g. <code>919876543210</code>) to send directly. No order or payment has been processed.
          </span>
        </div>
        <div class="wa-message-box" id="wa-preview-text">${escapeHtml(wa.message)}</div>
        <p style="font-family:var(--font-serif); font-style:italic; font-size:0.95rem; color:var(--gold-light); margin:0 0 1.1rem; text-align:center;">
          &ldquo;${escapeHtml(SITE_CONFIG.thankYouCard.quote)}&rdquo;
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
          <button type="button" class="btn btn--whatsapp" data-action="copy-wa-message">
            ${Icons.copy} Copy Order Message
          </button>
          <button type="button" class="btn btn--outline" data-action="close-overlays">
            Close Preview
          </button>
        </div>
      </div>
    `,
      true
    );
  }

  /* ------------------------------------------------------------------------
     Router Render Engine
     ------------------------------------------------------------------------ */
  function renderRoute() {
    closeOverlays();
    const { path, params } = parseHash();
    const main = document.getElementById("main-content");
    if (!main) return;

    let activeNav = "home";

    if (path === "" || path === "home") {
      activeNav = "home";
      updateDocumentMeta(
        SITE_CONFIG.tagline,
        "Discover Maison Amour by Rahmat — royal, romantic anti-tarnish jewellery and everyday luxury accessories for women in India."
      );
      main.innerHTML = window.Pages.renderHomePage();
    } else if (path === "shop") {
      shopState.category = params.category || "all";
      shopState.filter = params.filter || "";
      shopState.q = params.q || "";
      shopState.sort = params.sort || "featured";
      shopState.maxPrice = Number(params.maxPrice) || 1500;
      activeNav = ["rings", "chains", "bracelets"].includes(shopState.category)
        ? shopState.category
        : "shop";
      updateDocumentMeta("Shop Collection", "Browse gold-tone rings, fashion chains, necklaces, bracelets, and romantic jewellery gifts.");
      main.innerHTML = window.Pages.renderShopPage(shopState);
      bindShopControls();
      renderShopGrid(true);
    } else if (path.startsWith("product/")) {
      const productId = path.replace("product/", "");
      const product = window.Store.getProductById(productId);
      pdpState = {
        productId,
        size: product && product.sizes?.length ? product.sizes[0] : "Standard",
        qty: 1,
      };
      activeNav = "shop";
      updateDocumentMeta(
        product ? product.name : "Product",
        product ? product.description : "Explore Maison Amour jewellery."
      );
      main.innerHTML = window.Pages.renderProductDetailPage(productId);
    } else if (path === "wishlist") {
      activeNav = "wishlist";
      updateDocumentMeta("Wishlist", "Your saved Maison Amour jewellery pieces.");
      main.innerHTML = window.Pages.renderWishlistPage();
    } else if (path === "cart") {
      activeNav = "cart";
      updateDocumentMeta("Shopping Bag", "Review your selected Maison Amour jewellery and send your WhatsApp inquiry.");
      main.innerHTML = window.Pages.renderCartPage();
    } else if (path === "about") {
      activeNav = "about";
      updateDocumentMeta("Our Story", "The philosophy behind Maison Amour — jewellery chosen to celebrate love and everyday elegance.");
      main.innerHTML = window.Pages.renderAboutPage();
    } else if (path === "contact") {
      activeNav = "contact";
      updateDocumentMeta("Contact Us", "Get in touch with Maison Amour via WhatsApp, Instagram, or email.");
      main.innerHTML = window.Pages.renderContactPage();
      bindContactForm();
    } else if (path === "faq") {
      activeNav = "faq";
      updateDocumentMeta("FAQs", "Frequently asked questions about jewellery care, anti-tarnish finishes, ordering, and ring sizing.");
      main.innerHTML = window.Pages.renderFaqPage();
    } else if (path.startsWith("policy/")) {
      const key = path.replace("policy/", "");
      const policy = window.SITE_CONFIG.policies[key];
      activeNav = "";
      updateDocumentMeta(policy ? policy.title : "Policy", "Editable draft store policy template for Maison Amour.");
      main.innerHTML = window.Pages.renderPolicyPage(key);
    } else {
      activeNav = "home";
      main.innerHTML = window.Pages.renderHomePage();
    }

    window.UI.renderHeader(activeNav);
    syncBadges();
    initReveals();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function bindContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      if (!name || !email || !message) {
        showToast("Please complete your name, email, and message.");
        return;
      }
      const composed = [
        `Hello ${SITE_CONFIG.brandName},`,
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        message,
      ].join("\n");
      openWhatsAppFlow(composed);
    });
  }

  /* ------------------------------------------------------------------------
     Global Event Delegation
     ------------------------------------------------------------------------ */
  let pdpFlipTimer = null;

  function flipPdpPage(targetIdx, direction) {
    const stage = document.getElementById("pdp-stage");
    const mainImg = document.getElementById("pdp-main-img");
    const thumbs = Array.from(document.querySelectorAll(".pdp-thumb"));
    if (!stage || !mainImg || !thumbs.length) return;

    const total = thumbs.length;
    const currentIdx = Math.max(0, Math.min(total - 1, parseInt(stage.getAttribute("data-pdp-index") || "0", 10)));
    const nextIdx = ((targetIdx % total) + total) % total;
    if (nextIdx === currentIdx) return;

    const nextThumb = thumbs[nextIdx];
    const nextSrc = nextThumb.getAttribute("data-src");
    if (!nextSrc) return;

    const dir = direction || (nextIdx > currentIdx ? "next" : "prev");
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    stage.setAttribute("data-pdp-index", String(nextIdx));
    const counter = document.getElementById("pdp-page-counter");
    if (counter) {
      counter.textContent = `${String(nextIdx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }

    thumbs.forEach((el) => el.classList.remove("is-active"));
    nextThumb.classList.add("is-active");

    stage.querySelectorAll(".pdp-page-leaf").forEach((el) => el.remove());
    clearTimeout(pdpFlipTimer);

    if (prefersReduced) {
      mainImg.src = nextSrc;
      return;
    }

    // Create outgoing lookbook page leaf showing the previous photo
    const leaf = document.createElement("div");
    leaf.className = `pdp-page-leaf pdp-page-leaf--${dir}`;
    leaf.setAttribute("aria-hidden", "true");
    const leafImg = document.createElement("img");
    leafImg.src = mainImg.currentSrc || mainImg.src;
    leafImg.alt = "";
    leaf.appendChild(leafImg);
    stage.appendChild(leaf);

    // Reveal the new page underneath with a gentle settle
    mainImg.classList.remove("pdp-page-incoming");
    mainImg.src = nextSrc;
    void mainImg.offsetWidth;
    mainImg.classList.add("pdp-page-incoming");

    pdpFlipTimer = setTimeout(() => {
      leaf.remove();
      mainImg.classList.remove("pdp-page-incoming");
    }, 740);
  }

  function bindGlobalEvents() {
    window.addEventListener("hashchange", renderRoute);

    window.addEventListener("scroll", () => {
      const header = document.getElementById("site-header");
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
    });

    document.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape" || e.code === "Escape") {
          closeOverlays();
        } else if (
          (e.key === "ArrowLeft" || e.key === "ArrowRight") &&
          document.getElementById("pdp-stage") &&
          !["INPUT", "TEXTAREA", "SELECT"].includes((document.activeElement?.tagName || "").toUpperCase())
        ) {
          const stage = document.getElementById("pdp-stage");
          const cur = parseInt(stage.getAttribute("data-pdp-index") || "0", 10);
          flipPdpPage(cur + (e.key === "ArrowRight" ? 1 : -1), e.key === "ArrowRight" ? "next" : "prev");
        }
      },
      true
    );

    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "global-search-input") {
        updateGlobalSearch(e.target.value);
      }
    });

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-action]");
      if (!trigger) return;
      const action = trigger.getAttribute("data-action");

      if (action === "open-cart") {
        openCartDrawer();
      } else if (action === "open-menu") {
        openMobileMenu();
      } else if (action === "open-search") {
        openSearchOverlay();
      } else if (action === "close-overlays") {
        closeOverlays();
      } else if (action === "add-to-cart") {
        const id = trigger.getAttribute("data-id");
        const p = window.Store.getProductById(id);
        if (p && window.Store.addToCart(id, 1)) {
          showToast(`${p.name} added to your bag.`);
          openCartDrawer();
        }
      } else if (action === "pdp-add-to-cart") {
        const id = trigger.getAttribute("data-id");
        const p = window.Store.getProductById(id);
        if (p && window.Store.addToCart(id, pdpState.qty, pdpState.size)) {
          showToast(`${p.name} (${pdpState.qty}) added to your bag.`);
          openCartDrawer();
        }
      } else if (action === "pdp-whatsapp-direct") {
        const id = trigger.getAttribute("data-id");
        const p = window.Store.getProductById(id);
        if (!p) return;
        const msg = [
          `Hello ${SITE_CONFIG.brandName},`,
          "",
          `I would like to inquire about:`,
          `- ${p.name} (${pdpState.size || "Standard"})`,
          `- Qty: ${pdpState.qty}`,
          `- Listed Price: ${formatINR(p.price * pdpState.qty)} (${formatINR(p.price)} each)`,
          "",
          "Please confirm availability, final pricing, and delivery charges.",
        ].join("\n");
        openWhatsAppFlow(msg);
      } else if (action === "toggle-wishlist") {
        const id = trigger.getAttribute("data-id");
        const p = window.Store.getProductById(id);
        const added = window.Store.toggleWishlist(id);
        trigger.classList.add("heart-pulse");
        setTimeout(() => trigger.classList.remove("heart-pulse"), 450);
        syncWishlistButtons();
        showToast(added ? `Saved ${p?.name || "piece"} to wishlist.` : `Removed ${p?.name || "piece"} from wishlist.`);
        if (parseHash().path === "wishlist") renderRoute();
      } else if (action === "quick-view") {
        openQuickView(trigger.getAttribute("data-id"));
      } else if (action === "open-lightbox") {
        openLightbox(Number(trigger.getAttribute("data-idx")));
      } else if (action === "cart-inc") {
        window.Store.updateCartQty(trigger.getAttribute("data-id"), trigger.getAttribute("data-size"), 1);
        window.UI.renderCartDrawerShell();
        if (parseHash().path === "cart") renderRoute();
      } else if (action === "cart-dec") {
        window.Store.updateCartQty(trigger.getAttribute("data-id"), trigger.getAttribute("data-size"), -1);
        window.UI.renderCartDrawerShell();
        if (parseHash().path === "cart") renderRoute();
      } else if (action === "cart-remove") {
        window.Store.removeFromCart(trigger.getAttribute("data-id"), trigger.getAttribute("data-size"));
        window.UI.renderCartDrawerShell();
        showToast("Item removed from your bag.");
        if (parseHash().path === "cart") renderRoute();
      } else if (action === "checkout-whatsapp") {
        if (window.Store.getCartCount() === 0) {
          showToast("Your bag is empty.");
          return;
        }
        openCheckoutInquiryModal();
      } else if (action === "open-wa-contact") {
        openWhatsAppFlow(`Hello ${SITE_CONFIG.brandName}, I would love to know more about your jewellery collection.`);
      } else if (action === "copy-wa-message") {
        const text = document.getElementById("wa-preview-text")?.textContent || "";
        if (navigator.clipboard && text) {
          navigator.clipboard.writeText(text).then(
            () => showToast("Order message copied to clipboard."),
            () => showToast("Select and copy the message box above.")
          );
        } else {
          showToast("Select and copy the message box above.");
        }
      } else if (action === "instagram-placeholder") {
        showToast(`Placeholder handle (${SITE_CONFIG.contact.instagramHandle}). Update instagramUrl in js/data/siteConfig.js.`);
      } else if (action === "pdp-thumb") {
        const idx = parseInt(trigger.getAttribute("data-index") || "0", 10);
        flipPdpPage(idx);
      } else if (action === "pdp-prev") {
        const stage = document.getElementById("pdp-stage");
        const cur = parseInt(stage?.getAttribute("data-pdp-index") || "0", 10);
        flipPdpPage(cur - 1, "prev");
      } else if (action === "pdp-next") {
        const stage = document.getElementById("pdp-stage");
        const cur = parseInt(stage?.getAttribute("data-pdp-index") || "0", 10);
        flipPdpPage(cur + 1, "next");
      } else if (action === "select-size") {
        pdpState.size = trigger.getAttribute("data-size");
        document.querySelectorAll(".size-btn").forEach((el) => el.classList.remove("is-active"));
        trigger.classList.add("is-active");
      } else if (action === "pdp-qty-inc") {
        pdpState.qty = Math.min(20, pdpState.qty + 1);
        const val = document.getElementById("pdp-qty-value");
        if (val) val.textContent = String(pdpState.qty);
      } else if (action === "pdp-qty-dec") {
        pdpState.qty = Math.max(1, pdpState.qty - 1);
        const val = document.getElementById("pdp-qty-value");
        if (val) val.textContent = String(pdpState.qty);
      } else if (action === "reset-shop-filters") {
        shopState.category = "all";
        shopState.filter = "";
        shopState.q = "";
        shopState.sort = "featured";
        shopState.maxPrice = 1500;
        if (window.location.hash === "#/shop") {
          renderRoute();
        } else {
          window.location.hash = "#/shop";
        }
      } else if (action === "toggle-accordion") {
        const item = trigger.closest("[data-accordion-item]");
        if (!item) return;
        const panel = item.querySelector(".accordion-panel");
        const isOpen = item.classList.contains("is-open");
        item.classList.toggle("is-open", !isOpen);
        trigger.setAttribute("aria-expanded", String(!isOpen));
        if (panel) {
          panel.style.maxHeight = !isOpen ? `${panel.scrollHeight}px` : "0px";
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap Application
     ------------------------------------------------------------------------ */
  function openCheckoutInquiryModal() {
    openModal(
      `
      <div>
        <div style="display:flex; align-items:center; gap:0.85rem; margin-bottom:0.85rem;">
          <span class="monogram-crest" style="width:48px; height:40px; flex-shrink:0;">
            <img src="${escapeHtml(SITE_CONFIG.brandAssets.monogram)}" alt="MA monogram" />
          </span>
          <div>
            <span class="eyebrow">WhatsApp Order Inquiry</span>
            <h2 style="font-family:var(--font-serif); font-size:1.78rem; font-weight:400; color:var(--gold-light); margin:0.15rem 0 0; line-height:1.15;">
              Your Details
            </h2>
          </div>
        </div>
        <p style="font-size:0.84rem; color:var(--cream-soft); margin:0 0 1.15rem; line-height:1.65;">
          Share your details so we can prepare your order inquiry (${formatINR(window.Store.getCartSubtotal())} estimated subtotal). Availability &amp; delivery charges are confirmed on WhatsApp.
        </p>
        <form id="checkout-inquiry-form">
          <div class="form-group">
            <label class="form-label" for="co-name">Your Name</label>
            <input id="co-name" name="customerName" type="text" class="input-field" placeholder="e.g. Aanya Sharma" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="co-phone">WhatsApp Number</label>
            <input id="co-phone" name="customerPhone" type="tel" class="input-field" placeholder="e.g. 9876543210" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="co-city">City / State</label>
            <input id="co-city" name="customerCity" type="text" class="input-field" placeholder="e.g. Mumbai, Maharashtra" />
          </div>
          <div class="form-group">
            <label class="form-label" for="co-note">Gift Note / Sizing Note (Optional)</label>
            <input id="co-note" name="customerNote" type="text" class="input-field" placeholder="Birthday gift, ring size help..." />
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:0.65rem; margin-top:1.1rem;">
            <button type="submit" class="btn btn--whatsapp" style="flex:1;">
              ${Icons.whatsapp} Continue to WhatsApp
            </button>
            <button type="button" class="btn btn--outline" data-action="close-overlays">Cancel</button>
          </div>
        </form>
      </div>
    `,
      true
    );

    const form = document.getElementById("checkout-inquiry-form");
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const customerName = String(fd.get("customerName") || "").trim();
        const customerPhone = String(fd.get("customerPhone") || "").trim();
        const customerCity = String(fd.get("customerCity") || "").trim();
        const customerNote = String(fd.get("customerNote") || "").trim();

        const items = window.Store.getCart();
        const subtotal = window.Store.getCartSubtotal();

        let orderCode = null;
        if (window.Backend) {
          const result = await window.Backend.submitOrderInquiry({
            customerName,
            customerPhone,
            customerCity,
            customerNote,
            items,
            subtotal,
          });
          orderCode = result.orderCode;
          if (result.saved) {
            showToast(`Inquiry ${orderCode} recorded!`);
          }
        }

        const msg = window.Store.buildWhatsAppOrderMessage({
          orderCode,
          customerName,
          customerPhone,
          customerCity,
          customerNote,
        });
        openWhatsAppFlow(msg);
      };
    }
  }

  function init() {
    window.UI.renderAnnouncementBar();
    window.UI.renderHeader("home");
    window.UI.renderFooter();
    window.UI.renderMobileMenu();
    window.UI.renderSearchOverlay();
    window.UI.renderCartDrawerShell();

    window.Store.subscribe(() => {
      syncBadges();
    });

    bindGlobalEvents();
    startAnnouncementRotation();
    renderRoute();
    renderOwnerPreviewBar();

    // Seamlessly sync live products & brand settings from Supabase if configured
    if (window.Backend && window.Backend.isConfigured()) {
      window.Backend.syncStorefrontData().then((res) => {
        if (res.source === "supabase") {
          window.UI.renderAnnouncementBar();
          window.UI.renderFooter();
          window.UI.renderCartDrawerShell();
          renderRoute();
        }
      });
    }
  }

  function renderOwnerPreviewBar() {
    try {
      if (
        !window.SITE_CONFIG?.comingSoonMode ||
        sessionStorage.getItem("ma_owner_preview") !== "1" ||
        document.getElementById("owner-preview-pill")
      ) {
        return;
      }
      const bar = document.createElement("div");
      bar.id = "owner-preview-pill";
      bar.style.cssText =
        "position:fixed;bottom:1rem;left:1rem;z-index:1800;display:flex;align-items:center;gap:0.7rem;padding:0.55rem 0.95rem;background:rgba(24,3,6,0.96);border:1px solid rgba(216,184,132,0.55);border-radius:999px;font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:#F0DDB9;box-shadow:0 12px 30px rgba(0,0,0,0.45);";
      bar.innerHTML =
        '<span>Owner Preview</span>' +
        '<a href="index.html?preview=0" style="color:#F5EBDA;border-bottom:1px solid #D8B884;">Customer View</a>' +
        '<a href="admin.html" style="color:#D8B884;border-bottom:1px solid rgba(216,184,132,0.45);">Admin</a>';
      document.body.appendChild(bar);
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
