/**
 * MAISON AMOUR by Rahmat — Private Owner Atelier Admin Panel
 * Supports:
 *   1. LIVE Supabase Mode (Auth + Database + Photo Storage + Live Orders)
 *   2. Preview / Export Studio Mode (before Supabase keys are pasted — edits
 *      live in memory & lets you export updated products.js / siteConfig.js!)
 */

(function () {
  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const inr = (n) => `₹${(Number(n) || 0).toLocaleString("en-IN")}`;

  const state = {
    mode: "local", // "local" | "live"
    session: null,
    isAdmin: false,
    tab: "overview", // overview | products | orders | settings | policies | export
    products: [],
    orders: [],
    settings: null,
    productSearch: "",
    editingProduct: null,
  };

  function toast(msg) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(() => {
      el.classList.add("is-leaving");
      setTimeout(() => el.remove(), 280);
    }, 3200);
  }

  function cloneLocalSettings() {
    const c = window.SITE_CONFIG;
    return {
      brand_name: c.brandName,
      brand_subtitle: c.brandSubtitle,
      tagline: c.tagline,
      sample_price_notice: c.samplePriceNotice || "",
      announcements: [...(c.announcements || [])],
      contact: { ...(c.contact || {}) },
      faqs: (c.faqs || []).map((f) => ({ ...f })),
      policies: JSON.parse(JSON.stringify(c.policies || {})),
    };
  }

  function slugify(text) {
    return String(text || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `piece-${Date.now()}`;
  }

  function downloadFile(filename, content) {
    const blob = new Blob([content], { type: "text/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function init() {
    state.products = (window.MAISON_PRODUCTS || []).map((p) => ({
      inStock: p.inStock !== false,
      stockQty: p.stockQty ?? null,
      ...p,
    }));
    state.settings = cloneLocalSettings();

    if (window.Backend && window.Backend.isConfigured()) {
      state.mode = "live";
      const session = await window.Backend.getSession();
      state.session = session;
      if (session) {
        state.isAdmin = await window.Backend.verifyAdminAccess();
        if (state.isAdmin) {
          await loadLiveData();
        }
      }
    } else {
      state.mode = "local";
    }
    render();
  }

  async function loadLiveData() {
    try {
      const [prods, setRow, orders] = await Promise.all([
        window.Backend.fetchProducts(),
        window.Backend.fetchSettings(),
        window.Backend.fetchOrders(),
      ]);
      state.products = prods;
      state.orders = orders;
      if (setRow) {
        const local = cloneLocalSettings();
        state.settings = {
          brand_name: setRow.brand_name || local.brand_name,
          brand_subtitle: setRow.brand_subtitle ?? local.brand_subtitle,
          tagline: setRow.tagline || local.tagline,
          sample_price_notice: setRow.sample_price_notice ?? "",
          announcements: Array.isArray(setRow.announcements) && setRow.announcements.length ? setRow.announcements : local.announcements,
          contact: { ...local.contact, ...(setRow.contact || {}) },
          faqs: Array.isArray(setRow.faqs) && setRow.faqs.length ? setRow.faqs : local.faqs,
          policies: setRow.policies && Object.keys(setRow.policies).length ? setRow.policies : local.policies,
        };
      }
    } catch (err) {
      toast(`Could not load live data: ${err.message}`);
    }
  }

  function render() {
    const root = document.getElementById("admin-root");
    if (!root) return;

    if (state.mode === "live" && (!state.session || !state.isAdmin)) {
      root.innerHTML = renderLoginScreen();
      bindLogin();
      return;
    }

    root.innerHTML = `
      <div class="admin-shell">
        <aside class="admin-sidebar">
          <div class="admin-brand">
            <span class="monogram-crest" style="width:42px; height:36px; flex-shrink:0;">
              <img src="images/ma-monogram.jpg" alt="MA monogram" />
            </span>
            <div>
              <div style="font-family:var(--font-script); font-size:1.55rem; color:var(--gold-light); line-height:0.95;">Maison Amour</div>
              <div style="font-size:0.58rem; letter-spacing:0.2em; text-transform:uppercase; color:var(--gold); margin-top:0.25rem;">Atelier Admin</div>
            </div>
          </div>

          <nav class="admin-nav">
            <button type="button" class="admin-nav-btn ${state.tab === "overview" ? "is-active" : ""}" data-tab="overview">Overview</button>
            <button type="button" class="admin-nav-btn ${state.tab === "products" ? "is-active" : ""}" data-tab="products">
              <span>Products</span>
              <span class="admin-nav-count">${state.products.length}</span>
            </button>
            <button type="button" class="admin-nav-btn ${state.tab === "orders" ? "is-active" : ""}" data-tab="orders">
              <span>Orders</span>
              ${state.orders.filter((o) => o.status === "new").length ? `<span class="admin-nav-count">${state.orders.filter((o) => o.status === "new").length}</span>` : ""}
            </button>
            <button type="button" class="admin-nav-btn ${state.tab === "settings" ? "is-active" : ""}" data-tab="settings">Brand &amp; FAQs</button>
            <button type="button" class="admin-nav-btn ${state.tab === "policies" ? "is-active" : ""}" data-tab="policies">Policies</button>
            <button type="button" class="admin-nav-btn ${state.tab === "export" ? "is-active" : ""}" data-tab="export">Backup &amp; Setup</button>
          </nav>

          <div style="border-top:1px solid var(--border); padding-top:1rem; display:flex; flex-direction:column; gap:0.5rem;">
            <a href="index.html" class="btn btn--outline btn--sm btn--full">View Storefront &rarr;</a>
            ${
              state.mode === "live"
                ? `<button type="button" class="btn btn--sm" style="color:var(--muted);" id="admin-signout-btn">Sign Out</button>`
                : ""
            }
          </div>
        </aside>

        <main class="admin-main">
          ${renderTopbar()}
          ${
            state.mode === "local"
              ? `
            <div class="placeholder-banner" style="margin-bottom:1.5rem;">
              <span>
                <strong>Offline / Setup Mode:</strong> Supabase isn't connected yet in <code>js/data/supabaseConfig.js</code>. You can still edit products, prices, FAQs &amp; policies right here and download updated files in <strong>Backup &amp; Setup</strong> — or follow <code>supabase/SETUP-GUIDE.md</code> (5 mins, ₹0/month) for live cloud saving, photo uploads &amp; order tracking.
              </span>
            </div>`
              : ""
          }
          ${renderActiveTab()}
        </main>
      </div>
    `;

    bindShellEvents();
  }

  function renderLoginScreen() {
    const unauthorized = state.session && !state.isAdmin;
    return `
      <div class="admin-login-wrap">
        <div class="admin-login-card">
          <span class="monogram-crest" style="width:92px; height:74px; margin:0 auto 0.5rem;">
            <img src="images/ma-monogram.jpg" alt="MA monogram" />
          </span>
          <h1 style="font-family:var(--font-script); font-size:2.6rem; font-weight:400; color:var(--gold-light); margin:0; line-height:1;">Maison Amour</h1>
          <p style="font-family:var(--font-serif); font-style:italic; color:var(--gold); margin:0.25rem 0 1.4rem;">Private Owner Atelier</p>

          ${
            unauthorized
              ? `
            <div class="placeholder-banner" style="text-align:left; margin-bottom:1.25rem;">
              <span>Signed in as <strong>${esc(state.session.user?.email)}</strong>, which is not yet listed in <code>public.admin_users</code> inside Supabase. Add your email in Supabase SQL Editor and refresh.</span>
            </div>
            <button type="button" class="btn btn--outline btn--full" id="login-signout-btn">Sign Out</button>
          `
              : `
            <form id="admin-login-form" style="text-align:left;">
              <div class="form-group">
                <label class="form-label" for="login-email">Owner Email</label>
                <input id="login-email" type="email" class="input-field" placeholder="you@example.com" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="login-password">Password</label>
                <input id="login-password" type="password" class="input-field" placeholder="Enter your password" required />
              </div>
              <p id="login-error" style="color:var(--rose-heart); font-size:0.8rem; min-height:1.2rem; margin:0 0 0.75rem;"></p>
              <button type="submit" class="btn btn--gold btn--full">Enter Atelier Admin</button>
            </form>
            <a href="index.html" class="btn-link" style="margin-top:1.5rem; font-size:0.65rem;">&larr; Return to Storefront</a>
          `
          }
        </div>
      </div>
    `;
  }

  function renderTopbar() {
    const titles = {
      overview: "Atelier Overview",
      products: "Products & Inventory",
      orders: "Customer Orders",
      settings: "Brand, Contact & FAQs",
      policies: "Store Policies",
      export: "Backup & Backend Setup",
    };
    return `
      <div class="admin-topbar">
        <div>
          <span class="eyebrow">Maison Amour by Rahmat</span>
          <h1 class="admin-title">${titles[state.tab] || "Admin"}</h1>
        </div>
        <div style="display:flex; align-items:center; gap:0.75rem; flex-wrap:wrap;">
          <span class="mode-pill ${state.mode === "live" ? "mode-pill--live" : ""}">
            <span class="mode-pill__dot"></span>
            ${state.mode === "live" ? "Supabase Live" : "Local Export Mode"}
          </span>
          ${
            state.tab === "products"
              ? `<button type="button" class="btn btn--gold btn--sm" id="add-product-btn">+ Add New Piece</button>`
              : ""
          }
        </div>
      </div>
    `;
  }

  function renderActiveTab() {
    switch (state.tab) {
      case "products": return renderProductsTab();
      case "orders": return renderOrdersTab();
      case "settings": return renderSettingsTab();
      case "policies": return renderPoliciesTab();
      case "export": return renderExportTab();
      default: return renderOverviewTab();
    }
  }

  function renderOverviewTab() {
    const inStock = state.products.filter((p) => p.inStock !== false).length;
    const newOrders = state.orders.filter((o) => o.status === "new").length;
    const recentOrders = state.orders.slice(0, 5);

    return `
      <div class="stat-grid">
        <div class="stat-card">
          <div class="stat-card__label">Total Pieces</div>
          <div class="stat-card__value">${state.products.length}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card__label">In Stock</div>
          <div class="stat-card__value">${inStock}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card__label">Total Orders</div>
          <div class="stat-card__value">${state.orders.length}</div>
        </div>
        <div class="stat-card">
          <div class="stat-card__label">New Inquiries</div>
          <div class="stat-card__value">${newOrders}</div>
        </div>
      </div>

      <div class="admin-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1rem;">
          <h2 style="font-family:var(--font-serif); font-size:1.5rem; font-weight:400; color:var(--gold-light); margin:0;">Quick Actions</h2>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.75rem;">
          <button type="button" class="btn btn--gold btn--sm" data-quick-add="true">+ Add Product</button>
          <button type="button" class="btn btn--outline btn--sm" data-tab="settings">Update WhatsApp &amp; Contact</button>
          <button type="button" class="btn btn--outline btn--sm" data-tab="orders">View Order Inquiries</button>
          <button type="button" class="btn btn--outline btn--sm" data-tab="export">Download File Backups</button>
        </div>
      </div>

      <div class="admin-panel">
        <h2 style="font-family:var(--font-serif); font-size:1.5rem; font-weight:400; color:var(--gold-light); margin:0 0 1rem;">Recent Customer Inquiries</h2>
        ${
          recentOrders.length === 0
            ? `<p style="color:var(--muted); font-size:0.86rem; margin:0;">${state.mode === "live" ? "No customer inquiries logged yet. Whenever someone clicks Order on WhatsApp, it will appear here automatically." : "Connect Supabase to record WhatsApp order inquiries automatically."}</p>`
            : renderOrdersTable(recentOrders)
        }
      </div>
    `;
  }

  function renderProductsTab() {
    const q = state.productSearch.trim().toLowerCase();
    const list = state.products.filter(
      (p) => !q || `${p.name} ${p.category} ${p.badge || ""}`.toLowerCase().includes(q)
    );

    return `
      <div class="admin-panel">
        <div style="display:flex; flex-wrap:wrap; gap:0.75rem; justify-content:space-between; align-items:center; margin-bottom:1.1rem;">
          <input id="admin-prod-search" type="search" class="input-field" style="min-width:240px;" placeholder="Search products..." value="${esc(state.productSearch)}" />
          <span class="price-note-inline">${list.length} piece(s)</span>
        </div>

        <div class="table-scroll">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th>Flags</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${list
                .map(
                  (p) => `
                <tr>
                  <td><img src="${esc(p.images?.[0] || "images/brand-chandelier.jpg")}" alt="" class="table-thumb" /></td>
                  <td>
                    <strong style="color:var(--gold-light); font-family:var(--font-serif); font-size:1.1rem;">${esc(p.name)}</strong><br />
                    <span style="font-size:0.68rem; color:var(--muted);">${esc(p.id)}</span>
                  </td>
                  <td style="text-transform:capitalize;">${esc(p.category)}</td>
                  <td>
                    <strong style="color:var(--cream);">${inr(p.price)}</strong>
                    ${p.isPricePlaceholder ? `<br /><span class="price-note-inline">Sample</span>` : ""}
                  </td>
                  <td>
                    <span class="status-badge ${p.inStock !== false ? "status-badge--ok" : "status-badge--off"}">
                      ${p.inStock !== false ? (p.stockQty !== null && p.stockQty !== undefined ? `In Stock (${p.stockQty})` : "In Stock") : "Sold Out"}
                    </span>
                  </td>
                  <td style="font-size:0.72rem; color:var(--muted);">
                    ${[p.featured ? "Featured" : "", p.antiTarnish ? "Anti-Tarnish" : "", p.giftWorthy ? "Gift" : ""].filter(Boolean).join(" · ") || "—"}
                  </td>
                  <td style="white-space:nowrap;">
                    <button type="button" class="btn btn--outline btn--sm" data-edit-product="${esc(p.id)}">Edit</button>
                    <button type="button" class="btn btn--sm" style="color:var(--rose-heart);" data-delete-product="${esc(p.id)}">Delete</button>
                  </td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderOrdersTable(orders) {
    return `
      <div class="table-scroll">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Pieces</th>
              <th>Subtotal</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${orders
              .map(
                (o) => `
              <tr>
                <td><strong style="color:var(--gold-light);">${esc(o.order_code)}</strong></td>
                <td>
                  ${esc(o.customer_name || "Guest")}<br />
                  <span style="font-size:0.72rem; color:var(--muted);">${esc(o.customer_phone || "—")} ${o.customer_city ? `· ${esc(o.customer_city)}` : ""}</span>
                </td>
                <td style="font-size:0.76rem; max-width:260px;">
                  ${(o.items || []).map((i) => `${esc(i.name)} (${esc(i.size)}) ×${i.qty}`).join("<br />")}
                  ${o.customer_note ? `<div style="margin-top:0.35rem; color:var(--gold); font-style:italic;">Note: ${esc(o.customer_note)}</div>` : ""}
                </td>
                <td><strong style="color:var(--cream);">${inr(o.subtotal)}</strong></td>
                <td>
                  <select class="select-field" style="padding:0.4rem 0.6rem; font-size:0.72rem;" data-order-status="${esc(o.id)}">
                    ${["new", "confirmed", "paid", "shipped", "delivered", "cancelled"]
                      .map((st) => `<option value="${st}" ${o.status === st ? "selected" : ""}>${st.toUpperCase()}</option>`)
                      .join("")}
                  </select>
                </td>
                <td style="font-size:0.72rem; color:var(--muted); white-space:nowrap;">${o.created_at ? new Date(o.created_at).toLocaleDateString("en-IN") : "—"}</td>
                <td>
                  ${
                    o.customer_phone
                      ? `<a class="btn btn--whatsapp btn--sm" target="_blank" rel="noopener noreferrer" href="https://wa.me/${String(o.customer_phone).replace(/\D/g, "")}?text=${encodeURIComponent(`Hello ${o.customer_name || ""}, regarding your Maison Amour by Rahmat inquiry ${o.order_code}:`)}">WhatsApp</a>`
                      : "—"
                  }
                </td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderOrdersTab() {
    return `
      <div class="admin-panel">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:1.1rem;">
          <p style="margin:0; font-size:0.84rem; color:var(--muted);">
            Every order inquiry sent from your storefront's <strong>Order on WhatsApp</strong> flow is recorded here automatically when Supabase is connected.
          </p>
          ${state.mode === "live" ? `<button type="button" class="btn btn--outline btn--sm" id="refresh-orders-btn">Refresh Orders</button>` : ""}
        </div>
        ${
          state.orders.length === 0
            ? `<p style="color:var(--cream-soft); font-size:0.9rem; text-align:center; padding:2rem 0;">${state.mode === "live" ? "No orders yet — ready for your first customer!" : "Connect Supabase in js/data/supabaseConfig.js to start logging orders."}</p>`
            : renderOrdersTable(state.orders)
        }
      </div>
    `;
  }

  function renderSettingsTab() {
    const s = state.settings;
    const c = s.contact || {};
    return `
      <form id="admin-settings-form">
        <div class="admin-panel">
          <h2 style="font-family:var(--font-serif); font-size:1.5rem; font-weight:400; color:var(--gold-light); margin:0 0 1.2rem;">Brand Identity &amp; Announcements</h2>
          <div class="admin-form-grid">
            <div class="form-group">
              <label class="form-label">Brand Name</label>
              <input name="brand_name" class="input-field" value="${esc(s.brand_name)}" required />
            </div>
            <div class="form-group">
              <label class="form-label">Subtitle</label>
              <input name="brand_subtitle" class="input-field" value="${esc(s.brand_subtitle)}" />
            </div>
            <div class="form-group admin-form-full">
              <label class="form-label">Tagline</label>
              <input name="tagline" class="input-field" value="${esc(s.tagline)}" required />
            </div>
            <div class="form-group admin-form-full">
              <label class="form-label">Sample Price Notice (Leave blank once final prices are confirmed)</label>
              <input name="sample_price_notice" class="input-field" value="${esc(s.sample_price_notice)}" placeholder="Leave blank to hide notice" />
            </div>
            <div class="form-group admin-form-full">
              <label class="form-label">Announcement Bar Messages (one per line)</label>
              <textarea name="announcements" class="textarea-field" style="min-height:95px;">${esc((s.announcements || []).join("\n"))}</textarea>
            </div>
          </div>
        </div>

        <div class="admin-panel">
          <h2 style="font-family:var(--font-serif); font-size:1.5rem; font-weight:400; color:var(--gold-light); margin:0 0 1.2rem;">WhatsApp, Instagram &amp; Contact Details</h2>
          <div class="admin-form-grid">
            <div class="form-group">
              <label class="form-label">WhatsApp Number (digits only, with 91)</label>
              <input name="whatsappNumber" class="input-field" value="${esc(c.whatsappNumber || "")}" placeholder="919876543210" />
            </div>
            <div class="form-group">
              <label class="form-label">WhatsApp Display Text</label>
              <input name="whatsappDisplay" class="input-field" value="${esc(c.whatsappDisplay || "")}" placeholder="+91 98765 43210" />
            </div>
            <div class="form-group">
              <label class="form-label">Instagram Handle</label>
              <input name="instagramHandle" class="input-field" value="${esc(c.instagramHandle || "")}" placeholder="@maisonamour" />
            </div>
            <div class="form-group">
              <label class="form-label">Instagram Profile URL</label>
              <input name="instagramUrl" class="input-field" value="${esc(c.instagramUrl || "")}" placeholder="https://instagram.com/..." />
            </div>
            <div class="form-group admin-form-full">
              <label class="form-label">Business Email</label>
              <input name="email" type="email" class="input-field" value="${esc(c.email || "")}" />
            </div>
            <div class="form-group admin-form-full">
              <label class="toggle-check">
                <input name="isWhatsappPlaceholder" type="checkbox" ${c.isWhatsappPlaceholder ? "checked" : ""} />
                <span>Keep WhatsApp in preview/placeholder mode (uncheck once real number is entered!)</span>
              </label>
            </div>
          </div>
        </div>

        <div class="admin-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
            <h2 style="font-family:var(--font-serif); font-size:1.5rem; font-weight:400; color:var(--gold-light); margin:0;">Editable FAQs</h2>
            <button type="button" class="btn btn--outline btn--sm" id="add-faq-btn">+ Add FAQ</button>
          </div>
          <div id="faq-editor-list">
            ${(s.faqs || [])
              .map(
                (f, idx) => `
              <div class="faq-editor-card" data-faq-idx="${idx}">
                <div class="admin-form-grid">
                  <div class="form-group">
                    <label class="form-label">Category</label>
                    <input class="input-field" data-faq-field="category" value="${esc(f.category)}" />
                  </div>
                  <div class="form-group">
                    <label class="form-label">Question</label>
                    <input class="input-field" data-faq-field="question" value="${esc(f.question)}" />
                  </div>
                  <div class="form-group admin-form-full" style="margin-bottom:0.5rem;">
                    <label class="form-label">Answer</label>
                    <textarea class="textarea-field" style="min-height:80px;" data-faq-field="answer">${esc(f.answer)}</textarea>
                  </div>
                </div>
                <button type="button" class="btn btn--sm" style="color:var(--rose-heart); padding:0.2rem 0;" data-remove-faq="${idx}">Remove FAQ</button>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <button type="submit" class="btn btn--gold">Save Brand Settings &amp; FAQs</button>
      </form>
    `;
  }

  function renderPoliciesTab() {
    const policies = state.settings.policies || {};
    const keys = ["shipping", "returns", "privacy", "terms"];
    return `
      <form id="admin-policies-form">
        ${keys
          .map((key) => {
            const p = policies[key] || { title: key, summary: "", sections: [] };
            return `
            <div class="admin-panel" data-policy-key="${key}">
              <h2 style="font-family:var(--font-serif); font-size:1.5rem; font-weight:400; color:var(--gold-light); margin:0 0 0.8rem;">${esc(p.title)}</h2>
              <div class="form-group">
                <label class="form-label">Summary Note</label>
                <input class="input-field" style="width:100%;" data-policy-summary="${key}" value="${esc(p.summary)}" />
              </div>
              ${(p.sections || [])
                .map(
                  (sec, idx) => `
                <div class="form-group">
                  <label class="form-label">${esc(sec.heading)}</label>
                  <textarea class="textarea-field" style="width:100%; min-height:76px;" data-policy-sec="${key}:${idx}">${esc(sec.body)}</textarea>
                </div>`
                )
                .join("")}
            </div>`;
          })
          .join("")}
        <button type="submit" class="btn btn--gold">Save Store Policies</button>
      </form>
    `;
  }

  function renderExportTab() {
    return `
      <div class="admin-panel">
        <h2 style="font-family:var(--font-serif); font-size:1.65rem; font-weight:400; color:var(--gold-light); margin:0 0 0.6rem;">One-Click File Backups</h2>
        <p style="font-size:0.86rem; color:var(--cream-soft); line-height:1.7; max-width:680px;">
          Download your latest edited catalog and settings as ready-to-replace <code>products.js</code> and <code>siteConfig.js</code> files anytime. Replace them inside <code>js/data/</code> and re-upload to Netlify if you ever want to run without a database.
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:0.8rem; margin-top:1.25rem;">
          <button type="button" class="btn btn--gold" id="export-products-btn">Download products.js</button>
          <button type="button" class="btn btn--outline" id="export-settings-btn">Download siteConfig.js</button>
        </div>
      </div>

      <div class="admin-panel">
        <h2 style="font-family:var(--font-serif); font-size:1.65rem; font-weight:400; color:var(--gold-light); margin:0 0 0.7rem;">Connect Free Live Supabase Backend (5 Steps)</h2>
        <ol style="font-size:0.86rem; color:var(--cream-soft); line-height:1.9; padding-left:1.3rem;">
          <li>Create a free account at <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" style="color:var(--gold-light); border-bottom:1px solid var(--gold);">supabase.com</a> and click <strong>New Project</strong>.</li>
          <li>Open <strong>SQL Editor</strong>, paste <code>supabase/schema.sql</code>, replace <code>owner@your-domain.example</code> with your real email, and click <strong>Run</strong>.</li>
          <li>Go to <strong>Authentication &rarr; Users &rarr; Add User</strong> and create your owner login with that exact same email &amp; password.</li>
          <li>Go to <strong>Project Settings &rarr; API</strong> and copy your <strong>Project URL</strong> and <strong>anon public key</strong> into <code>js/data/supabaseConfig.js</code>.</li>
          <li>Re-upload the updated folder to Netlify — your Admin Panel will now require login and save all edits &amp; photos live!</li>
        </ol>
        <p class="price-note-inline" style="margin:0.9rem 0 0;">Full step-by-step instructions are saved in <code>supabase/SETUP-GUIDE.md</code>.</p>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Product Add / Edit Modal (with Direct Photo Upload!)
     ------------------------------------------------------------------------ */
  function openProductModal(product = null) {
    const isNew = !product;
    const p = product
      ? JSON.parse(JSON.stringify(product))
      : {
          id: "",
          name: "",
          category: "rings",
          price: 499,
          isPricePlaceholder: false,
          images: [],
          description: "",
          material: "Gold-tone anti-tarnish finish",
          care: "Store in a dry pouch away from perfume and moisture.",
          sizes: ["Standard"],
          badge: "",
          featured: false,
          antiTarnish: true,
          giftWorthy: true,
          isNew: true,
          inStock: true,
          stockQty: null,
          releaseOrder: Math.max(0, ...state.products.map((x) => Number(x.releaseOrder) || 0)) + 1,
          details: [],
        };

    state.editingProduct = p;

    const modalRoot = document.getElementById("admin-modal-root");
    modalRoot.innerHTML = `
      <div class="backdrop is-open" id="admin-modal-backdrop"></div>
      <div class="modal-wrap is-open" role="dialog" aria-modal="true">
        <div class="modal-panel" style="padding:1.8rem;">
          <button type="button" class="modal-close" id="admin-modal-close" aria-label="Close">&times;</button>
          <span class="eyebrow">${isNew ? "Add Piece" : "Edit Piece"}</span>
          <h2 style="font-family:var(--font-serif); font-size:2rem; font-weight:400; color:var(--gold-light); margin:0.35rem 0 1.25rem;">
            ${isNew ? "New Jewellery Piece" : esc(p.name)}
          </h2>

          <form id="product-edit-form">
            <div class="admin-form-grid">
              <div class="form-group">
                <label class="form-label">Piece Name *</label>
                <input name="name" class="input-field" value="${esc(p.name)}" required />
              </div>
              <div class="form-group">
                <label class="form-label">URL ID (auto-filled)</label>
                <input name="id" class="input-field" value="${esc(p.id)}" placeholder="eternal-love-ring" ${isNew ? "" : "readonly"} />
              </div>
              <div class="form-group">
                <label class="form-label">Category *</label>
                <select name="category" class="select-field" style="width:100%;">
                  ${["rings", "chains", "necklaces", "bracelets", "earrings"]
                    .map((cat) => `<option value="${cat}" ${p.category === cat ? "selected" : ""}>${cat.charAt(0).toUpperCase() + cat.slice(1)}</option>`)
                    .join("")}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Price (INR ₹) *</label>
                <input name="price" type="number" min="0" class="input-field" value="${esc(p.price)}" required />
              </div>
              <div class="form-group">
                <label class="form-label">Optional Badge (e.g. Signature, New)</label>
                <input name="badge" class="input-field" value="${esc(p.badge || "")}" placeholder="Leave blank for none" />
              </div>
              <div class="form-group">
                <label class="form-label">Stock Quantity (optional)</label>
                <input name="stockQty" type="number" min="0" class="input-field" value="${p.stockQty ?? ""}" placeholder="Blank = untracked" />
              </div>
              <div class="form-group admin-form-full">
                <label class="form-label">Available Sizes (comma separated)</label>
                <input name="sizes" class="input-field" value="${esc((p.sizes || []).join(", "))}" placeholder="6 (US), 7 (US), 8 (US), Adjustable" />
              </div>
              <div class="form-group admin-form-full">
                <label class="form-label">Description</label>
                <textarea name="description" class="textarea-field" style="min-height:90px;">${esc(p.description)}</textarea>
              </div>
              <div class="form-group">
                <label class="form-label">Material / Finish</label>
                <input name="material" class="input-field" value="${esc(p.material)}" />
              </div>
              <div class="form-group">
                <label class="form-label">Care Instructions</label>
                <input name="care" class="input-field" value="${esc(p.care)}" />
              </div>

              <div class="form-group admin-form-full">
                <label class="form-label">Product Images</label>
                <div style="display:flex; flex-wrap:wrap; gap:0.65rem; align-items:center;">
                  <input id="img-url-input" class="input-field" style="flex:1; min-width:200px;" placeholder="Paste image URL or path (images/...)" />
                  <button type="button" class="btn btn--outline btn--sm" id="add-img-url-btn">Add URL</button>
                  ${
                    state.mode === "live"
                      ? `<label class="btn btn--gold btn--sm" style="cursor:pointer;">Upload Photo<input id="img-file-upload" type="file" accept="image/*" hidden /></label>`
                      : `<span class="price-note-inline">(Connect Supabase for direct phone/PC photo uploads)</span>`
                  }
                </div>
                <div id="modal-image-strip" class="image-preview-strip"></div>
              </div>

              <div class="form-group admin-form-full">
                <div class="toggle-row">
                  <label class="toggle-check"><input name="inStock" type="checkbox" ${p.inStock !== false ? "checked" : ""} /> In Stock</label>
                  <label class="toggle-check"><input name="featured" type="checkbox" ${p.featured ? "checked" : ""} /> Featured</label>
                  <label class="toggle-check"><input name="antiTarnish" type="checkbox" ${p.antiTarnish ? "checked" : ""} /> Anti-Tarnish</label>
                  <label class="toggle-check"><input name="giftWorthy" type="checkbox" ${p.giftWorthy ? "checked" : ""} /> Gift Collection</label>
                  <label class="toggle-check"><input name="isNew" type="checkbox" ${p.isNew ? "checked" : ""} /> New</label>
                  <label class="toggle-check"><input name="isPricePlaceholder" type="checkbox" ${p.isPricePlaceholder ? "checked" : ""} /> Sample Price</label>
                </div>
              </div>
            </div>

            <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:1.25rem;">
              <button type="submit" class="btn btn--gold">${isNew ? "Create Piece" : "Save Changes"}</button>
              <button type="button" class="btn btn--outline" id="admin-modal-cancel">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const paintImages = () => {
      const strip = document.getElementById("modal-image-strip");
      if (!strip) return;
      strip.innerHTML = (p.images || [])
        .map(
          (src, idx) => `
        <div class="image-chip">
          <img src="${esc(src)}" alt="" />
          <button type="button" class="image-chip__rm" data-rm-img="${idx}" aria-label="Remove image">&times;</button>
        </div>`
        )
        .join("");
      strip.querySelectorAll("[data-rm-img]").forEach((btn) => {
        btn.addEventListener("click", () => {
          p.images.splice(Number(btn.getAttribute("data-rm-img")), 1);
          paintImages();
        });
      });
    };
    paintImages();

    const closeModal = () => {
      modalRoot.innerHTML = "";
      state.editingProduct = null;
    };
    document.getElementById("admin-modal-close").onclick = closeModal;
    document.getElementById("admin-modal-cancel").onclick = closeModal;
    document.getElementById("admin-modal-backdrop").onclick = closeModal;

    document.getElementById("add-img-url-btn").onclick = () => {
      const inp = document.getElementById("img-url-input");
      const val = inp.value.trim();
      if (!val) return;
      p.images.push(val);
      inp.value = "";
      paintImages();
    };

    const fileInput = document.getElementById("img-file-upload");
    if (fileInput) {
      fileInput.onchange = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        toast("Uploading image...");
        try {
          const url = await window.Backend.uploadImage(file);
          p.images.push(url);
          paintImages();
          toast("Photo uploaded!");
        } catch (err) {
          toast(`Upload failed: ${err.message}`);
        }
      };
    }

    document.getElementById("product-edit-form").onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const name = String(fd.get("name") || "").trim();
      const id = String(fd.get("id") || "").trim() || slugify(name);
      const updated = {
        ...p,
        id,
        name,
        category: String(fd.get("category")),
        price: Number(fd.get("price")) || 0,
        badge: String(fd.get("badge") || "").trim() || null,
        stockQty: fd.get("stockQty") === "" ? null : Number(fd.get("stockQty")),
        sizes: String(fd.get("sizes") || "Standard")
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
        description: String(fd.get("description") || "").trim(),
        material: String(fd.get("material") || "").trim(),
        care: String(fd.get("care") || "").trim(),
        inStock: fd.has("inStock"),
        featured: fd.has("featured"),
        antiTarnish: fd.has("antiTarnish"),
        giftWorthy: fd.has("giftWorthy"),
        isNew: fd.has("isNew"),
        isPricePlaceholder: fd.has("isPricePlaceholder"),
        images: p.images.length ? p.images : ["images/brand-chandelier.jpg"],
      };

      try {
        if (state.mode === "live") {
          const saved = await window.Backend.upsertProduct(updated);
          const idx = state.products.findIndex((x) => x.id === saved.id);
          if (idx === -1) state.products.unshift(saved);
          else state.products[idx] = saved;
          toast(`Saved "${saved.name}" live to Supabase!`);
        } else {
          const idx = state.products.findIndex((x) => x.id === updated.id);
          if (idx === -1) state.products.unshift(updated);
          else state.products[idx] = updated;
          toast(`Updated "${updated.name}" locally (export products.js to save permanently).`);
        }
        closeModal();
        render();
      } catch (err) {
        toast(`Could not save product: ${err.message}`);
      }
    };
  }

  /* ------------------------------------------------------------------------
     Event Binding
     ------------------------------------------------------------------------ */
  function bindLogin() {
    const form = document.getElementById("admin-login-form");
    if (form) {
      form.onsubmit = async (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-password").value;
        const errEl = document.getElementById("login-error");
        errEl.textContent = "";
        try {
          state.session = await window.Backend.signIn(email, password);
          state.isAdmin = await window.Backend.verifyAdminAccess();
          if (state.isAdmin) await loadLiveData();
          render();
        } catch (err) {
          errEl.textContent = err.message || "Sign-in failed.";
        }
      };
    }
    const out = document.getElementById("login-signout-btn");
    if (out) {
      out.onclick = async () => {
        await window.Backend.signOut();
        state.session = null;
        state.isAdmin = false;
        render();
      };
    }
  }

  function bindShellEvents() {
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.onclick = () => {
        state.tab = btn.getAttribute("data-tab");
        render();
      };
    });

    const signout = document.getElementById("admin-signout-btn");
    if (signout) {
      signout.onclick = async () => {
        await window.Backend.signOut();
        state.session = null;
        state.isAdmin = false;
        render();
      };
    }

    const addBtn = document.getElementById("add-product-btn");
    if (addBtn) addBtn.onclick = () => openProductModal(null);

    document.querySelectorAll("[data-quick-add]").forEach((b) => {
      b.onclick = () => {
        state.tab = "products";
        render();
        openProductModal(null);
      };
    });

    const search = document.getElementById("admin-prod-search");
    if (search) {
      search.oninput = (e) => {
        state.productSearch = e.target.value;
        render();
        const next = document.getElementById("admin-prod-search");
        if (next) {
          next.focus();
          next.setSelectionRange(next.value.length, next.value.length);
        }
      };
    }

    document.querySelectorAll("[data-edit-product]").forEach((btn) => {
      btn.onclick = () => {
        const p = state.products.find((x) => x.id === btn.getAttribute("data-edit-product"));
        if (p) openProductModal(p);
      };
    });

    document.querySelectorAll("[data-delete-product]").forEach((btn) => {
      btn.onclick = async () => {
        const id = btn.getAttribute("data-delete-product");
        if (!confirm(`Delete "${id}" permanently?`)) return;
        try {
          if (state.mode === "live") await window.Backend.deleteProduct(id);
          state.products = state.products.filter((x) => x.id !== id);
          toast(`Deleted "${id}".`);
          render();
        } catch (err) {
          toast(`Delete failed: ${err.message}`);
        }
      };
    });

    document.querySelectorAll("[data-order-status]").forEach((sel) => {
      sel.onchange = async () => {
        const id = sel.getAttribute("data-order-status");
        const status = sel.value;
        try {
          await window.Backend.updateOrder(id, { status });
          const ord = state.orders.find((o) => o.id === id);
          if (ord) ord.status = status;
          toast(`Order marked ${status.toUpperCase()}.`);
        } catch (err) {
          toast(`Could not update order: ${err.message}`);
        }
      };
    });

    const refreshOrders = document.getElementById("refresh-orders-btn");
    if (refreshOrders) {
      refreshOrders.onclick = async () => {
        await loadLiveData();
        toast("Orders refreshed.");
        render();
      };
    }

    /* Brand Settings & FAQs */
    const settingsForm = document.getElementById("admin-settings-form");
    if (settingsForm) {
      const addFaq = document.getElementById("add-faq-btn");
      if (addFaq) {
        addFaq.onclick = () => {
          state.settings.faqs.push({ category: "General", question: "", answer: "" });
          render();
        };
      }
      document.querySelectorAll("[data-remove-faq]").forEach((btn) => {
        btn.onclick = () => {
          state.settings.faqs.splice(Number(btn.getAttribute("data-remove-faq")), 1);
          render();
        };
      });

      settingsForm.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(settingsForm);
        const faqs = [...document.querySelectorAll("[data-faq-idx]")].map((card) => ({
          category: card.querySelector('[data-faq-field="category"]').value.trim(),
          question: card.querySelector('[data-faq-field="question"]').value.trim(),
          answer: card.querySelector('[data-faq-field="answer"]').value.trim(),
        })).filter((f) => f.question);

        const payload = {
          brand_name: String(fd.get("brand_name")).trim(),
          brand_subtitle: String(fd.get("brand_subtitle") || "").trim(),
          tagline: String(fd.get("tagline")).trim(),
          sample_price_notice: String(fd.get("sample_price_notice") || "").trim(),
          announcements: String(fd.get("announcements") || "")
            .split("\n")
            .map((l) => l.trim())
            .filter(Boolean),
          contact: {
            ...state.settings.contact,
            whatsappNumber: String(fd.get("whatsappNumber") || "").trim(),
            whatsappDisplay: String(fd.get("whatsappDisplay") || "").trim(),
            instagramHandle: String(fd.get("instagramHandle") || "").trim(),
            instagramUrl: String(fd.get("instagramUrl") || "").trim(),
            email: String(fd.get("email") || "").trim(),
            isWhatsappPlaceholder: fd.has("isWhatsappPlaceholder"),
          },
          faqs,
          policies: state.settings.policies,
        };

        try {
          if (state.mode === "live") {
            await window.Backend.saveSettings(payload);
            toast("Brand settings saved live to Supabase!");
          } else {
            toast("Settings updated locally (export siteConfig.js to save permanently).");
          }
          state.settings = payload;
        } catch (err) {
          toast(`Save failed: ${err.message}`);
        }
      };
    }

    /* Policies Form */
    const policiesForm = document.getElementById("admin-policies-form");
    if (policiesForm) {
      policiesForm.onsubmit = async (e) => {
        e.preventDefault();
        const updated = JSON.parse(JSON.stringify(state.settings.policies));
        document.querySelectorAll("[data-policy-summary]").forEach((inp) => {
          const k = inp.getAttribute("data-policy-summary");
          if (updated[k]) updated[k].summary = inp.value.trim();
        });
        document.querySelectorAll("[data-policy-sec]").forEach((ta) => {
          const [k, idx] = ta.getAttribute("data-policy-sec").split(":");
          if (updated[k]?.sections?.[Number(idx)]) {
            updated[k].sections[Number(idx)].body = ta.value.trim();
          }
        });
        state.settings.policies = updated;

        try {
          if (state.mode === "live") {
            await window.Backend.saveSettings({
              brand_name: state.settings.brand_name,
              brand_subtitle: state.settings.brand_subtitle,
              tagline: state.settings.tagline,
              sample_price_notice: state.settings.sample_price_notice,
              announcements: state.settings.announcements,
              contact: state.settings.contact,
              faqs: state.settings.faqs,
              policies: updated,
            });
            toast("Policies saved live to Supabase!");
          } else {
            toast("Policies updated locally (export siteConfig.js to save permanently).");
          }
        } catch (err) {
          toast(`Save failed: ${err.message}`);
        }
      };
    }

    /* File Export */
    const expProd = document.getElementById("export-products-btn");
    if (expProd) {
      expProd.onclick = () => {
        const content = `/**\n * MAISON AMOUR by Rahmat — Exported Product Catalog\n * Exported on ${new Date().toISOString()}\n */\nwindow.MAISON_PRODUCTS = ${JSON.stringify(state.products, null, 2)};\n`;
        downloadFile("products.js", content);
        toast("Downloaded products.js backup!");
      };
    }
    const expSet = document.getElementById("export-settings-btn");
    if (expSet) {
      expSet.onclick = () => {
        const merged = {
          ...window.SITE_CONFIG,
          brandName: state.settings.brand_name,
          brandSubtitle: state.settings.brand_subtitle,
          brandFullName: `${state.settings.brand_name} ${state.settings.brand_subtitle}`.trim(),
          tagline: state.settings.tagline,
          samplePriceNotice: state.settings.sample_price_notice,
          announcements: state.settings.announcements,
          contact: state.settings.contact,
          faqs: state.settings.faqs,
          policies: state.settings.policies,
        };
        const content = `/**\n * MAISON AMOUR by Rahmat — Exported Site Config\n * Exported on ${new Date().toISOString()}\n */\nwindow.SITE_CONFIG = ${JSON.stringify(merged, null, 2)};\n`;
        downloadFile("siteConfig.js", content);
        toast("Downloaded siteConfig.js backup!");
      };
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
