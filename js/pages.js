/**
 * MAISON AMOUR — Page Renderers
 * Home, Shop, Product Detail, Wishlist, Cart, About, Contact, FAQ, Policy
 */

(function () {
  const { escapeHtml, formatINR } = window.Store;
  const { Icons, renderProductCard, renderAccordion, renderOrnamentDivider } = window.UI;

  const benefitIcons = [Icons.shield, Icons.sparkle, Icons.infinity, Icons.crown];

  function renderHomePage() {
    const cfg = window.SITE_CONFIG;
    const featured = window.MAISON_PRODUCTS.filter((p) => p.featured).slice(0, 8);

    return `
      <div class="page-enter">
        <!-- OFFICIAL ROYAL BURGUNDY CHANDELIER HERO -->
        <section class="hero" aria-label="Maison Amour by Rahmat Brand Identity">
          <div class="hero__ambient-glow" aria-hidden="true"></div>
          <div class="container">
            <div class="hero__grid">
              <div class="hero__copy">
                <span class="monogram-crest hero__monogram-badge">
                  <img src="${escapeHtml(cfg.brandAssets.monogram)}" alt="Official MA monogram" />
                </span>
                <div>
                  <span class="eyebrow">${escapeHtml(cfg.hero.eyebrow)}</span>
                </div>
                <h1 class="hero__headline">Love, <em>Worn Beautifully.</em></h1>
                ${renderOrnamentDivider("left")}
                <p class="hero__tagline">&ldquo;${escapeHtml(cfg.tagline)}&rdquo;</p>
                <p class="hero__subheading">${escapeHtml(cfg.hero.subheading)}</p>
                <div class="hero__actions">
                  <a href="${cfg.hero.primaryCta.href}" class="btn btn--gold">
                    ${escapeHtml(cfg.hero.primaryCta.label)}
                    ${Icons.arrowRight}
                  </a>
                  <a href="${cfg.hero.secondaryCta.href}" class="btn btn--outline-light">
                    ${escapeHtml(cfg.hero.secondaryCta.label)}
                  </a>
                </div>
                <div class="hero__meta">
                  <span>Anti-Tarnish Collection</span>
                  <span>Signature Swan Keepsake</span>
                  <span>Order via WhatsApp</span>
                </div>
              </div>

              <div class="hero__poster">
                <div class="velvet-frame">
                  <div class="velvet-frame__inner">
                    <img
                      src="${escapeHtml(cfg.hero.image)}"
                      alt="${escapeHtml(cfg.hero.imageAlt)}"
                      fetchpriority="high"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- SHOP BY CATEGORY -->
        <section class="section-pad" aria-labelledby="categories-heading">
          <div class="container">
            <div class="section-header section-header--center reveal">
              <span class="eyebrow eyebrow--center">Curated Edits</span>
              <h2 id="categories-heading" class="section-heading">Shop by Category</h2>
              ${renderOrnamentDivider("center")}
              <p class="section-subheading">
                Thoughtfully styled silhouettes presented to be treasured solo or layered effortlessly every day.
              </p>
            </div>
            <div class="category-grid reveal">
              ${cfg.categories
                .map(
                  (cat) => `
                <a href="${cat.id === "all" ? "#/shop" : `#/shop?category=${escapeHtml(cat.id)}`}" class="category-card">
                  <img
                    src="${escapeHtml(cat.image)}"
                    alt="${escapeHtml(cat.alt)}"
                    class="category-card__img"
                    loading="lazy"
                    decoding="async"
                  />
                  <div class="category-card__overlay">
                    <h3 class="category-card__title">${escapeHtml(cat.name)}</h3>
                    <span class="category-card__cta">Explore ${Icons.arrowRight}</span>
                  </div>
                </a>`
                )
                .join("")}
            </div>
          </div>
        </section>

        <!-- LUXURY BRAND MARQUEE RIBBON -->
        <div class="luxury-marquee" aria-hidden="true">
          <div class="luxury-marquee__track">
            ${Array.from({ length: 2 })
              .map(
                () => `
              <div class="luxury-marquee__group">
                <span class="luxury-marquee__item script-item">Maison Amour by Rahmat</span>
                <span class="luxury-marquee__star"></span>
                <span class="luxury-marquee__item">Where every piece tells a love story</span>
                <span class="luxury-marquee__star"></span>
                <span class="luxury-marquee__item">Anti-Tarnish Collection</span>
                <span class="luxury-marquee__star"></span>
                <span class="luxury-marquee__item">Signature Swan Keepsake</span>
                <span class="luxury-marquee__star"></span>
                <span class="luxury-marquee__item">Order via WhatsApp</span>
                <span class="luxury-marquee__star"></span>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <!-- BESTSELLER / FEATURED COLLECTION -->
        <section class="section-pad section-velvet" aria-labelledby="featured-heading">
          <div class="container">
            <div class="section-header section-header--row reveal">
              <div>
                <span class="eyebrow">Signature Selection</span>
                <h2 id="featured-heading" class="section-heading">Featured Collection</h2>
                ${
                  cfg.samplePriceNotice
                    ? `<p class="price-note-inline" style="margin:0.55rem 0 0;">${escapeHtml(cfg.samplePriceNotice)}</p>`
                    : ""
                }
              </div>
              <a href="#/shop" class="btn-link">View All Pieces ${Icons.arrowRight}</a>
            </div>
            <div class="product-grid">
              ${featured.map((p) => renderProductCard(p, { reveal: true })).join("")}
            </div>
          </div>
        </section>

        <!-- ANTI-TARNISH COLLECTION -->
        <section class="section-pad" aria-labelledby="antitarnish-heading">
          <div class="container">
            <div class="split-feature">
              <div class="split-feature__media reveal">
                <div class="velvet-frame">
                  <div class="velvet-frame__inner split-feature__frame" style="aspect-ratio:3/4;">
                    <img
                      src="${escapeHtml(cfg.antiTarnish.image)}"
                      alt="${escapeHtml(cfg.antiTarnish.imageAlt)}"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>

              <div class="reveal">
                <span class="eyebrow">${escapeHtml(cfg.antiTarnish.eyebrow)}</span>
                <h2 id="antitarnish-heading" class="section-heading">${escapeHtml(cfg.antiTarnish.headline)}</h2>
                ${renderOrnamentDivider("left")}
                <p class="section-subheading">${escapeHtml(cfg.antiTarnish.subheading)}</p>

                <div class="benefit-grid">
                  ${cfg.antiTarnish.benefits
                    .map(
                      (b, idx) => `
                    <div class="benefit-card">
                      <div class="benefit-card__icon">${benefitIcons[idx % benefitIcons.length]}</div>
                      <h3 class="benefit-card__title">${escapeHtml(b.title)}</h3>
                      <p class="benefit-card__text">${escapeHtml(b.description)}</p>
                    </div>`
                    )
                    .join("")}
                </div>

                <p class="price-note-inline" style="margin:1.25rem 0 1.65rem;">
                  ${escapeHtml(cfg.antiTarnish.careNote)}
                </p>
                <a href="#/shop?filter=anti-tarnish" class="btn btn--gold">
                  Shop Anti-Tarnish ${Icons.arrowRight}
                </a>
              </div>
            </div>
          </div>
        </section>

        <!-- OFFICIAL ROMANTIC SWANS THANK-YOU CARD SHOWCASE -->
        <section class="section-pad section-deep" aria-labelledby="thankyou-heading">
          <div class="container">
            <div class="split-feature split-feature--reverse">
              <div class="split-feature__media reveal">
                <div class="thankyou-card-showcase velvet-frame">
                  <div class="velvet-frame__inner">
                    <img
                      src="${escapeHtml(cfg.thankYouCard.image)}"
                      alt="${escapeHtml(cfg.thankYouCard.imageAlt)}"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>

              <div class="reveal">
                <span class="eyebrow">${escapeHtml(cfg.thankYouCard.eyebrow)}</span>
                <h2 id="thankyou-heading" class="section-heading">
                  <span class="script-accent" style="font-size:1.28em; display:block;">Thank You</span>
                  ${escapeHtml(cfg.thankYouCard.headline)}
                </h2>
                ${renderOrnamentDivider("left")}
                <blockquote class="editorial-quote">
                  &ldquo;${escapeHtml(cfg.thankYouCard.quote)}&rdquo;
                </blockquote>
                <p class="section-subheading" style="margin-top:0;">
                  ${escapeHtml(cfg.thankYouCard.description)}
                </p>
                <div style="margin-top:2rem; display:flex; flex-wrap:wrap; gap:0.85rem;">
                  <a href="#/shop?filter=gifts" class="btn btn--gold">Explore Gift Pieces ${Icons.arrowRight}</a>
                  <a href="#/about" class="btn btn--outline">Our Atelier Story</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- BRAND PHILOSOPHY -->
        <section class="section-pad section-velvet" aria-labelledby="philosophy-heading">
          <div class="container">
            <div class="split-feature">
              <div class="split-feature__media reveal">
                <div class="velvet-frame">
                  <div class="velvet-frame__inner split-feature__frame" style="aspect-ratio:3/4;">
                    <img
                      src="${escapeHtml(cfg.brandStory.image)}"
                      alt="${escapeHtml(cfg.brandStory.imageAlt)}"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>

              <div class="reveal">
                <span class="eyebrow">${escapeHtml(cfg.brandStory.eyebrow)}</span>
                <h2 id="philosophy-heading" class="section-heading">${escapeHtml(cfg.brandStory.headline)}</h2>
                ${renderOrnamentDivider("left")}
                <blockquote class="editorial-quote">
                  &ldquo;${escapeHtml(cfg.brandStory.body)}&rdquo;
                </blockquote>
                <p class="section-subheading" style="margin-top:0;">
                  ${escapeHtml(cfg.brandStory.extendedBody[0])}
                </p>
                <div style="margin-top:2rem;">
                  <a href="#/about" class="btn-link">Read Our Full Story ${Icons.arrowRight}</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- GIFTING SECTION -->
        <section class="section-pad" aria-labelledby="gifting-heading">
          <div class="container">
            <div class="split-feature split-feature--reverse">
              <div class="split-feature__media reveal">
                <div class="velvet-frame">
                  <div class="velvet-frame__inner split-feature__frame" style="aspect-ratio:16/10;">
                    <img
                      src="${escapeHtml(cfg.gifting.image)}"
                      alt="${escapeHtml(cfg.gifting.imageAlt)}"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>

              <div class="reveal">
                <span class="eyebrow">${escapeHtml(cfg.gifting.eyebrow)}</span>
                <h2 id="gifting-heading" class="section-heading">${escapeHtml(cfg.gifting.headline)}</h2>
                ${renderOrnamentDivider("left")}
                <p class="section-subheading">${escapeHtml(cfg.gifting.subheading)}</p>
                <p class="price-note-inline" style="margin:1.1rem 0 1.8rem;">
                  ${escapeHtml(cfg.gifting.note)}
                </p>
                <a href="${cfg.gifting.ctaHref}" class="btn btn--outline">
                  ${escapeHtml(cfg.gifting.ctaLabel)} ${Icons.arrowRight}
                </a>
              </div>
            </div>
          </div>
        </section>

        <!-- SOCIAL GALLERY -->
        <section class="section-pad section-velvet" aria-labelledby="social-heading">
          <div class="container">
            <div class="section-header section-header--center reveal">
              <span class="eyebrow eyebrow--center">${escapeHtml(cfg.social.eyebrow)}</span>
              <h2 id="social-heading" class="section-heading">${escapeHtml(cfg.social.headline)}</h2>
              ${renderOrnamentDivider("center")}
              <p class="section-subheading">
                ${escapeHtml(cfg.social.caption)}
                <button
                  type="button"
                  data-action="instagram-placeholder"
                  style="color:var(--gold-light); font-weight:500; border-bottom:1px solid var(--gold); margin-left:0.25rem;"
                >${escapeHtml(cfg.contact.instagramHandle)}</button>
                <span class="price-note-inline"> (placeholder handle)</span>
              </p>
            </div>
            <div class="social-grid reveal">
              ${cfg.social.posts
                .map(
                  (post, idx) => `
                <button
                  type="button"
                  class="social-tile"
                  data-action="open-lightbox"
                  data-idx="${idx}"
                  aria-label="Preview gallery photo: ${escapeHtml(post.alt)}"
                >
                  <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.alt)}" loading="lazy" decoding="async" />
                  <span class="social-tile__overlay">
                    ${Icons.instagram}
                    <span style="font-size:0.65rem; letter-spacing:0.14em; text-transform:uppercase;">View</span>
                  </span>
                </button>`
                )
                .join("")}
            </div>
          </div>
        </section>

        <!-- FAQ PREVIEW -->
        <section class="section-pad" aria-labelledby="home-faq-heading">
          <div class="container" style="max-width:860px;">
            <div class="section-header section-header--center reveal">
              <span class="eyebrow eyebrow--center">Assistance</span>
              <h2 id="home-faq-heading" class="section-heading">Frequently Asked Questions</h2>
              ${renderOrnamentDivider("center")}
              <p class="section-subheading">
                Details about jewellery care, ordering on WhatsApp, and atelier information (editable placeholders).
              </p>
            </div>
            <div class="reveal">
              ${renderAccordion(
                cfg.faqs.slice(0, 5).map((f) => ({
                  title: f.question,
                  contentHtml: `<p style="margin:0;">${escapeHtml(f.answer)}</p>`,
                }))
              )}
              <div style="text-align:center; margin-top:2rem;">
                <a href="#/faq" class="btn-link">View All FAQs ${Icons.arrowRight}</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderShopPage(params = {}) {
    const cfg = window.SITE_CONFIG;
    const activeCat = params.category || "all";
    const activeFilter = params.filter || "";
    const query = params.q || "";
    const sort = params.sort || "featured";
    const maxPrice = Number(params.maxPrice) || 1500;

    const categoryButtons = [
      { id: "all", label: "All Pieces" },
      { id: "rings", label: "Rings" },
      { id: "chains", label: "Chains" },
      { id: "necklaces", label: "Necklaces" },
      { id: "bracelets", label: "Bracelets" },
      { id: "earrings", label: "Earrings" },
    ];

    const headingTitle =
      activeFilter === "gifts"
        ? "Gift Collection"
        : activeFilter === "anti-tarnish"
        ? "Anti-Tarnish Collection"
        : activeCat !== "all"
        ? activeCat.charAt(0).toUpperCase() + activeCat.slice(1)
        : "The Collection";

    const hasPopularityData = window.MAISON_PRODUCTS.some(
      (p) => typeof p.popularityRank === "number"
    );

    return `
      <div class="page-enter">
        <section class="page-hero">
          <div class="container">
            <span class="eyebrow eyebrow--center">Maison Amour Boutique</span>
            <h1 class="page-hero__title">${escapeHtml(headingTitle)}</h1>
            <p class="page-hero__subtitle">
              Timeless everyday jewellery crafted to celebrate love and quiet sophistication.
              ${cfg.samplePriceNotice ? `<br /><span class="price-note-inline">${escapeHtml(cfg.samplePriceNotice)}</span>` : ""}
            </p>
          </div>
        </section>

        <section class="section-pad" style="padding-top:2.8rem;">
          <div class="container">
            <div class="shop-toolbar">
              <div class="category-pills" role="tablist" aria-label="Filter by category">
                ${categoryButtons
                  .map(
                    (c) => `
                  <button
                    type="button"
                    class="pill ${activeCat === c.id && !activeFilter ? "is-active" : ""}"
                    data-shop-cat="${c.id}"
                  >
                    ${escapeHtml(c.label)}
                  </button>`
                  )
                  .join("")}
                <button
                  type="button"
                  class="pill ${activeFilter === "gifts" ? "is-active" : ""}"
                  data-shop-special="gifts"
                >Gifts</button>
                <button
                  type="button"
                  class="pill ${activeFilter === "anti-tarnish" ? "is-active" : ""}"
                  data-shop-special="anti-tarnish"
                >Anti-Tarnish</button>
              </div>

              <div class="shop-controls">
                <div class="search-inline">
                  ${Icons.search}
                  <input
                    id="shop-search-input"
                    type="search"
                    class="input-field"
                    placeholder="Search pieces..."
                    value="${escapeHtml(query)}"
                    aria-label="Search collection"
                  />
                </div>

                <label class="price-filter-wrap">
                  <span>Max: <strong id="shop-max-price-label">${formatINR(maxPrice)}</strong></span>
                  <input
                    id="shop-price-range"
                    type="range"
                    min="400"
                    max="1500"
                    step="50"
                    value="${maxPrice}"
                    class="price-range"
                    aria-label="Maximum price filter"
                  />
                </label>

                <select id="shop-sort-select" class="select-field" aria-label="Sort products">
                  <option value="featured" ${sort === "featured" ? "selected" : ""}>Sort: Featured</option>
                  <option value="newest" ${sort === "newest" ? "selected" : ""}>Newest First</option>
                  <option value="price-asc" ${sort === "price-asc" ? "selected" : ""}>Price: Low to High</option>
                  <option value="price-desc" ${sort === "price-desc" ? "selected" : ""}>Price: High to Low</option>
                  ${
                    hasPopularityData
                      ? `<option value="popular" ${sort === "popular" ? "selected" : ""}>Most Popular</option>`
                      : ""
                  }
                </select>
              </div>
            </div>

            <div class="shop-results-meta">
              <span id="shop-count-label"></span>
              <button type="button" class="btn-link" style="font-size:0.65rem;" data-action="reset-shop-filters">Clear Filters</button>
            </div>

            <div id="shop-products-container"></div>
          </div>
        </section>
      </div>
    `;
  }

  function renderProductDetailPage(productId) {
    const product = window.Store.getProductById(productId);
    if (!product) {
      return `
        <div class="container section-pad page-enter">
          <div class="empty-state">
            <h1 class="empty-state__title">Piece not found</h1>
            <p class="empty-state__text">This jewellery piece may have been moved or updated in the catalog.</p>
            <a href="#/shop" class="btn btn--primary">Return to Shop</a>
          </div>
        </div>
      `;
    }

    const wishlisted = window.Store.isWishlisted(product.id);
    const catLabel = product.category.charAt(0).toUpperCase() + product.category.slice(1);
    const related = window.MAISON_PRODUCTS.filter(
      (p) => p.id !== product.id && (p.category === product.category || p.featured)
    ).slice(0, 4);

    const accordionItems = [
      {
        title: "Material & Finish",
        contentHtml: `<p style="margin:0;">${escapeHtml(product.material)}</p>`,
      },
      {
        title: "Care Instructions",
        contentHtml: `<p style="margin:0;">${escapeHtml(product.care)}</p>`,
      },
      {
        title: "Product Details",
        contentHtml: `
          <ul style="list-style:none; padding:0; margin:0; display:flex; flex-direction:column; gap:0.5rem;">
            ${(product.details || [])
              .map(
                (d) =>
                  `<li><strong style="color:var(--gold-light);">${escapeHtml(d.label)}:</strong> ${escapeHtml(d.value)}</li>`
              )
              .join("")}
          </ul>`,
      },
      {
        title: "Delivery & Confirmation",
        contentHtml: `<p style="margin:0;">[Placeholder — replace before launch] Exact dispatch timelines, delivery charges, and piece availability are confirmed directly with you on WhatsApp prior to payment.</p>`,
      },
    ];

    return `
      <div class="page-enter">
        <section class="section-pad" style="padding-top:2.2rem;">
          <div class="container">
            <nav class="breadcrumb" aria-label="Breadcrumb">
              <a href="#/">Home</a>
              <span>/</span>
              <a href="#/shop">Shop</a>
              <span>/</span>
              <a href="#/shop?category=${escapeHtml(product.category)}">${escapeHtml(catLabel)}</a>
              <span>/</span>
              <span style="color:var(--gold-light);">${escapeHtml(product.name)}</span>
            </nav>

            <div class="pdp-grid">
              <!-- GALLERY -->
              <div class="pdp-gallery">
                <div class="pdp-main-img-wrap" id="pdp-stage" data-pdp-index="0" data-pdp-total="${product.images.length}">
                  <img
                    id="pdp-main-img"
                    src="${escapeHtml(product.images[0])}"
                    alt="${escapeHtml(product.name)} — ${escapeHtml(catLabel)} by Maison Amour"
                  />
                  ${
                    product.badge
                      ? `<span class="product-card__badge">${escapeHtml(product.badge)}</span>`
                      : ""
                  }
                  ${
                    product.images.length > 1
                      ? `
                  <button
                    type="button"
                    class="pdp-nav-btn pdp-nav-btn--prev"
                    data-action="pdp-prev"
                    aria-label="Previous lookbook photo"
                  >${Icons.chevronLeft}</button>
                  <button
                    type="button"
                    class="pdp-nav-btn pdp-nav-btn--next"
                    data-action="pdp-next"
                    aria-label="Next lookbook photo"
                  >${Icons.chevronRight}</button>
                  <span class="pdp-page-counter" id="pdp-page-counter" aria-live="polite">01 / ${String(product.images.length).padStart(2, "0")}</span>`
                      : ""
                  }
                </div>
                ${
                  product.images.length > 1
                    ? `
                  <div class="pdp-thumbs">
                    ${product.images
                      .map(
                        (img, idx) => `
                      <button
                        type="button"
                        class="pdp-thumb ${idx === 0 ? "is-active" : ""}"
                        data-action="pdp-thumb"
                        data-index="${idx}"
                        data-src="${escapeHtml(img)}"
                        aria-label="View image ${idx + 1} of ${escapeHtml(product.name)}"
                      >
                        <img src="${escapeHtml(img)}" alt="${escapeHtml(product.name)} view ${idx + 1}" />
                      </button>`
                      )
                      .join("")}
                  </div>`
                    : ""
                }
              </div>

              <!-- INFO -->
              <div>
                <span class="eyebrow">${escapeHtml(catLabel)}</span>
                <h1 class="pdp-title">${escapeHtml(product.name)}</h1>

                <div class="pdp-price-row">
                  <span class="pdp-price">${formatINR(product.price)}</span>
                  ${
                    product.isPricePlaceholder
                      ? `<span class="price-note-inline">Editable sample price — confirm final pricing on WhatsApp</span>`
                      : `<span class="price-note-inline">Inclusive of taxes (confirm before launch)</span>`
                  }
                </div>

                <p class="pdp-desc">${escapeHtml(product.description)}</p>

                <!-- Size selector -->
                <div>
                  <span class="pdp-label">Select Size / Variant</span>
                  <div class="size-options" id="pdp-size-options">
                    ${(product.sizes || ["Standard"])
                      .map(
                        (sz, idx) => `
                      <button
                        type="button"
                        class="size-btn ${idx === 0 ? "is-active" : ""}"
                        data-action="select-size"
                        data-size="${escapeHtml(sz)}"
                      >${escapeHtml(sz)}</button>`
                      )
                      .join("")}
                  </div>
                </div>

                <!-- Quantity -->
                <div style="margin-bottom:1.25rem;">
                  <span class="pdp-label">Quantity</span>
                  <div class="qty-control">
                    <button type="button" class="qty-btn" data-action="pdp-qty-dec" aria-label="Decrease quantity">&minus;</button>
                    <span id="pdp-qty-value" class="qty-value">1</span>
                    <button type="button" class="qty-btn" data-action="pdp-qty-inc" aria-label="Increase quantity">+</button>
                  </div>
                </div>

                <div class="pdp-actions">
                  <button
                    type="button"
                    class="btn btn--primary"
                    data-action="pdp-add-to-cart"
                    data-id="${escapeHtml(product.id)}"
                  >
                    ${Icons.bag} Add to Bag
                  </button>
                  <button
                    type="button"
                    class="btn btn--outline ${wishlisted ? "is-active" : ""}"
                    data-action="toggle-wishlist"
                    data-id="${escapeHtml(product.id)}"
                    aria-pressed="${wishlisted ? "true" : "false"}"
                    style="${wishlisted ? "color:var(--rose-heart); border-color:var(--rose-heart);" : ""}"
                  >
                    ${Icons.heart} ${wishlisted ? "Wishlisted" : "Wishlist"}
                  </button>
                </div>

                <button
                  type="button"
                  class="btn btn--whatsapp btn--full"
                  data-action="pdp-whatsapp-direct"
                  data-id="${escapeHtml(product.id)}"
                >
                  ${Icons.whatsapp} Inquire / Order on WhatsApp
                </button>

                <div class="pdp-delivery-box">
                  <strong style="color:var(--gold-light);">Delivery Information (Placeholder)</strong><br />
                  Dispatch timelines, shipping fees, and exact stock availability are confirmed individually via WhatsApp before you pay. No online payment is taken on this page.
                </div>

                ${renderAccordion(accordionItems)}
              </div>
            </div>

            <!-- RELATED PRODUCTS -->
            <div style="margin-top:clamp(3.8rem, 7vw, 5.5rem);">
              <div class="section-header section-header--row">
                <div>
                  <span class="eyebrow">You May Also Adore</span>
                  <h2 class="section-heading">Related Pieces</h2>
                </div>
                <a href="#/shop" class="btn-link">Explore All ${Icons.arrowRight}</a>
              </div>
              <div class="product-grid">
                ${related.map((p) => renderProductCard(p, { reveal: true })).join("")}
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderWishlistPage() {
    const items = window.Store.getWishlist();
    return `
      <div class="page-enter">
        <section class="page-hero">
          <div class="container">
            <span class="eyebrow eyebrow--center">Saved Pieces</span>
            <h1 class="page-hero__title">Your Wishlist</h1>
            <p class="page-hero__subtitle">Keep the designs you love close, saved locally in your browser.</p>
          </div>
        </section>

        <section class="section-pad">
          <div class="container">
            ${
              items.length === 0
                ? `
              <div class="empty-state">
                <div class="empty-state__icon">${Icons.heart}</div>
                <h2 class="empty-state__title">No saved pieces yet</h2>
                <p class="empty-state__text">Tap the heart icon on any ring, chain, or necklace to save your favourites here.</p>
                <a href="#/shop" class="btn btn--primary">Explore Collection</a>
              </div>
            `
                : `
              <div class="product-grid">
                ${items.map((p) => renderProductCard(p)).join("")}
              </div>
            `
            }
          </div>
        </section>
      </div>
    `;
  }

  function renderCartPage() {
    const items = window.Store.getCart();
    const subtotal = window.Store.getCartSubtotal();
    const cfg = window.SITE_CONFIG;

    return `
      <div class="page-enter">
        <section class="page-hero">
          <div class="container">
            <span class="eyebrow eyebrow--center">Maison Amour</span>
            <h1 class="page-hero__title">Shopping Bag</h1>
            <p class="page-hero__subtitle">Review your selected pieces and send your order inquiry directly on WhatsApp.</p>
          </div>
        </section>

        <section class="section-pad">
          <div class="container">
            ${
              items.length === 0
                ? `
              <div class="empty-state">
                <div class="empty-state__icon">${Icons.bag}</div>
                <h2 class="empty-state__title">Your shopping bag is empty</h2>
                <p class="empty-state__text">Explore our anti-tarnish collection and add something timeless to your bag.</p>
                <a href="#/shop" class="btn btn--primary">Continue Shopping</a>
              </div>
            `
                : `
              <div class="cart-page-grid">
                <div>
                  ${items
                    .map(
                      (item) => `
                    <div class="cart-item" style="grid-template-columns:108px 1fr; padding-bottom:1.4rem; margin-bottom:1.4rem;">
                      <a href="#/product/${escapeHtml(item.product.id)}">
                        <img src="${escapeHtml(item.product.images[0])}" alt="${escapeHtml(item.product.name)}" class="cart-item__img" style="width:108px; height:136px;" />
                      </a>
                      <div>
                        <a href="#/product/${escapeHtml(item.product.id)}" class="cart-item__name" style="font-size:1.35rem;">${escapeHtml(item.product.name)}</a>
                        <p class="cart-item__meta" style="font-size:0.79rem;">Size / Variant: ${escapeHtml(item.size)} · Unit Price: ${formatINR(item.product.price)}</p>
                        <div class="cart-item__row" style="margin-top:0.95rem;">
                          <div class="qty-control">
                            <button type="button" class="qty-btn" data-action="cart-dec" data-id="${escapeHtml(item.product.id)}" data-size="${escapeHtml(item.size)}" aria-label="Decrease quantity">&minus;</button>
                            <span class="qty-value">${item.qty}</span>
                            <button type="button" class="qty-btn" data-action="cart-inc" data-id="${escapeHtml(item.product.id)}" data-size="${escapeHtml(item.size)}" aria-label="Increase quantity">+</button>
                          </div>
                          <span class="cart-item__price" style="font-size:1.02rem;">${formatINR(item.lineTotal)}</span>
                        </div>
                        <button type="button" class="cart-remove-btn" style="margin-top:0.7rem;" data-action="cart-remove" data-id="${escapeHtml(item.product.id)}" data-size="${escapeHtml(item.size)}">Remove item</button>
                      </div>
                    </div>`
                    )
                    .join("")}
                  <a href="#/shop" class="btn-link" style="margin-top:0.75rem;">&larr; Continue Shopping</a>
                </div>

                <div class="order-summary-card">
                  <span class="eyebrow">Order Inquiry Summary</span>
                  <h2 style="font-family:var(--font-serif); font-size:1.75rem; font-weight:400; margin:0.5rem 0 1.25rem; color:var(--gold-light);">WhatsApp Checkout</h2>
                  <div class="subtotal-row">
                    <span class="subtotal-row__label">Estimated Subtotal</span>
                    <span class="subtotal-row__amount">${formatINR(subtotal)}</span>
                  </div>
                  <p style="font-size:0.8rem; color:var(--muted); line-height:1.65; margin:0.65rem 0 1.4rem;">
                    Delivery charges and availability will be confirmed directly on WhatsApp. No payment is processed on this website.
                    ${cfg.samplePriceNotice ? `<br /><em>${escapeHtml(cfg.samplePriceNotice)}</em>` : ""}
                  </p>
                  <button type="button" class="btn btn--whatsapp btn--full" data-action="checkout-whatsapp">
                    ${Icons.whatsapp}
                    Checkout / Order on WhatsApp
                  </button>
                  <p class="price-note-inline" style="margin:0.85rem 0 0; text-align:center;">
                    Your bag is automatically saved in this browser.
                  </p>
                </div>
              </div>
            `
            }
          </div>
        </section>
      </div>
    `;
  }

  function renderAboutPage() {
    const cfg = window.SITE_CONFIG;
    return `
      <div class="page-enter">
        <section class="page-hero">
          <div class="container">
            <span class="eyebrow eyebrow--center">${escapeHtml(cfg.brandFullName)}</span>
            <h1 class="page-hero__title">Our Story</h1>
            ${renderOrnamentDivider("center")}
            <p class="page-hero__subtitle">&ldquo;${escapeHtml(cfg.tagline)}&rdquo;</p>
          </div>
        </section>

        <section class="section-pad">
          <div class="container">
            <div class="split-feature">
              <div class="split-feature__media reveal">
                <div class="velvet-frame" style="max-width:460px; margin-inline:auto;">
                  <div class="velvet-frame__inner">
                    <img src="${escapeHtml(cfg.hero.image)}" alt="${escapeHtml(cfg.hero.imageAlt)}" />
                  </div>
                </div>
              </div>
              <div class="reveal">
                <span class="eyebrow">${escapeHtml(cfg.brandStory.eyebrow)}</span>
                <h2 class="section-heading">${escapeHtml(cfg.brandStory.headline)}</h2>
                ${renderOrnamentDivider("left")}
                <blockquote class="editorial-quote">&ldquo;${escapeHtml(cfg.brandStory.body)}&rdquo;</blockquote>
                ${cfg.brandStory.extendedBody
                  .map((p) => `<p class="section-subheading" style="margin-top:0.85rem;">${escapeHtml(p)}</p>`)
                  .join("")}
                <div style="margin-top:2rem; display:flex; flex-wrap:wrap; gap:0.85rem;">
                  <a href="#/shop" class="btn btn--gold">Explore Collection ${Icons.arrowRight}</a>
                  <a href="#/contact" class="btn btn--outline">Get in Touch</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="section-pad section-deep">
          <div class="container">
            <div class="split-feature split-feature--reverse">
              <div class="split-feature__media reveal">
                <div class="thankyou-card-showcase velvet-frame">
                  <div class="velvet-frame__inner">
                    <img src="${escapeHtml(cfg.thankYouCard.image)}" alt="${escapeHtml(cfg.thankYouCard.imageAlt)}" />
                  </div>
                </div>
              </div>
              <div class="reveal">
                <span class="eyebrow">Signature Keepsake Card</span>
                <h2 class="section-heading">${escapeHtml(cfg.thankYouCard.headline)}</h2>
                ${renderOrnamentDivider("left")}
                <blockquote class="editorial-quote">&ldquo;${escapeHtml(cfg.thankYouCard.quote)}&rdquo;</blockquote>
                <p class="section-subheading" style="margin-top:0;">${escapeHtml(cfg.thankYouCard.description)}</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderContactPage() {
    const cfg = window.SITE_CONFIG;
    return `
      <div class="page-enter">
        <section class="page-hero">
          <div class="container">
            <span class="eyebrow eyebrow--center">Personal Assistance</span>
            <h1 class="page-hero__title">Contact Maison Amour</h1>
            <p class="page-hero__subtitle">Questions about a piece, ring sizing, or gifting? We would love to hear from you.</p>
          </div>
        </section>

        <section class="section-pad">
          <div class="container">
            <div class="placeholder-banner" style="margin-bottom:2rem;">
              <span style="width:18px; height:18px; flex-shrink:0; color:var(--gold);">${Icons.info}</span>
              <span>
                <strong>Before publishing:</strong> Replace the placeholder WhatsApp number, Instagram handle, and email address inside <code>js/data/siteConfig.js</code>.
              </span>
            </div>

            <div class="contact-grid">
              <div>
                <div class="contact-card">
                  <span class="eyebrow">WhatsApp Concierge</span>
                  <h2 style="font-family:var(--font-serif); font-size:1.55rem; font-weight:400; margin:0.5rem 0;">Message Us Directly</h2>
                  <p style="font-size:0.85rem; color:var(--muted); margin:0 0 1.2rem;">
                    ${escapeHtml(cfg.contact.whatsappDisplay)}<br />
                    ${escapeHtml(cfg.contact.responseNote)}
                  </p>
                  <button type="button" class="btn btn--whatsapp btn--sm" data-action="open-wa-contact">
                    ${Icons.whatsapp} WhatsApp Contact
                  </button>
                </div>

                <div class="contact-card">
                  <span class="eyebrow">Email</span>
                  <p style="font-size:0.9rem; color:var(--cream); margin:0.55rem 0 0;">
                    <a href="mailto:${escapeHtml(cfg.contact.email)}" style="border-bottom:1px solid var(--gold);">
                      ${escapeHtml(cfg.contact.email)}
                    </a>
                    ${cfg.contact.isEmailPlaceholder ? `<span class="price-note-inline"> (placeholder)</span>` : ""}
                  </p>
                </div>

                <div class="contact-card">
                  <span class="eyebrow">Instagram</span>
                  <p style="font-size:0.9rem; color:var(--cream); margin:0.55rem 0 0.85rem;">
                    ${escapeHtml(cfg.contact.instagramHandle)}
                    <span class="price-note-inline"> (editable placeholder)</span>
                  </p>
                  ${
                    cfg.contact.instagramUrl
                      ? `<a href="${escapeHtml(cfg.contact.instagramUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">${Icons.instagram} Follow Us</a>`
                      : `<button type="button" class="btn btn--outline btn--sm" data-action="instagram-placeholder">${Icons.instagram} Instagram Preview</button>`
                  }
                </div>
              </div>

              <form id="contact-form" class="contact-form" novalidate>
                <span class="eyebrow">Write a Note</span>
                <h2 style="font-family:var(--font-serif); font-size:1.8rem; font-weight:400; margin:0.4rem 0 1.4rem; color:var(--gold-light);">Send an Inquiry</h2>

                <div class="form-group">
                  <label class="form-label" for="contact-name">Your Name</label>
                  <input id="contact-name" name="name" type="text" class="input-field" placeholder="Enter your name" required />
                </div>

                <div class="form-group">
                  <label class="form-label" for="contact-email">Email Address</label>
                  <input id="contact-email" name="email" type="email" class="input-field" placeholder="you@example.com" required />
                </div>

                <div class="form-group">
                  <label class="form-label" for="contact-message">Message</label>
                  <textarea id="contact-message" name="message" class="textarea-field" placeholder="Tell us about the piece, size, or gifting question..." required></textarea>
                </div>

                <button type="submit" class="btn btn--primary btn--full">Prepare Message for WhatsApp</button>
                <p class="price-note-inline" style="margin:0.85rem 0 0; line-height:1.55;">
                  Because this starter site uses free static hosting with no backend server, submitting this form prepares your message for WhatsApp (or copying to email) instead of silently pretending an email was sent.
                </p>
              </form>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderFaqPage() {
    const cfg = window.SITE_CONFIG;
    return `
      <div class="page-enter">
        <section class="page-hero">
          <div class="container">
            <span class="eyebrow eyebrow--center">Help &amp; Care</span>
            <h1 class="page-hero__title">Frequently Asked Questions</h1>
            <p class="page-hero__subtitle">
              Answers on jewellery care, anti-tarnish finishes, WhatsApp ordering, and ring sizing.
            </p>
          </div>
        </section>

        <section class="section-pad">
          <div class="container" style="max-width:840px;">
            <div class="placeholder-banner" style="margin-bottom:2rem;">
              <span style="width:18px; height:18px; flex-shrink:0; color:var(--gold);">${Icons.info}</span>
              <span>
                Editable FAQ entries live in <code>js/data/siteConfig.js</code>. Please replace shipping, return, and exchange placeholders with your confirmed business policies before publishing.
              </span>
            </div>

            ${renderAccordion(
              cfg.faqs.map((f) => ({
                title: `${f.category} — ${f.question}`,
                contentHtml: `<p style="margin:0;">${escapeHtml(f.answer)}</p>`,
              }))
            )}

            <div style="text-align:center; margin-top:2.8rem;">
              <p style="font-size:0.9rem; color:var(--muted); margin-bottom:1.1rem;">Still have a question about a piece?</p>
              <a href="#/contact" class="btn btn--primary">Contact Us</a>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderPolicyPage(key) {
    const policy = window.SITE_CONFIG.policies[key];
    if (!policy) {
      return `
        <div class="container section-pad page-enter">
          <div class="empty-state">
            <h1 class="empty-state__title">Policy page not found</h1>
            <a href="#/" class="btn btn--primary">Back to Home</a>
          </div>
        </div>
      `;
    }

    return `
      <div class="page-enter">
        <section class="page-hero">
          <div class="container">
            <span class="eyebrow eyebrow--center">${escapeHtml(policy.eyebrow)}</span>
            <h1 class="page-hero__title">${escapeHtml(policy.title)}</h1>
            <p class="page-hero__subtitle">${escapeHtml(policy.summary)}</p>
          </div>
        </section>

        <section class="section-pad">
          <div class="container policy-content">
            <div class="placeholder-banner" style="margin-bottom:2rem;">
              <span style="width:18px; height:18px; flex-shrink:0; color:var(--gold);">${Icons.info}</span>
              <span>
                <strong>Draft notice:</strong> This document is an editable template, not an official legal policy. Update it in <code>js/data/siteConfig.js</code> before launching your store.
              </span>
            </div>

            ${policy.sections
              .map(
                (s) => `
              <div class="policy-section">
                <h2>${escapeHtml(s.heading)}</h2>
                <p>${escapeHtml(s.body)}</p>
              </div>`
              )
              .join("")}
          </div>
        </section>
      </div>
    `;
  }

  window.Pages = {
    renderHomePage,
    renderShopPage,
    renderProductDetailPage,
    renderWishlistPage,
    renderCartPage,
    renderAboutPage,
    renderContactPage,
    renderFaqPage,
    renderPolicyPage,
  };
})();
