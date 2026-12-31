/**
 * MAISON AMOUR by Rahmat — Unified Backend Adapter (Supabase + Graceful Fallback)
 * -------------------------------------------------------------------------------
 * - When SUPABASE_CONFIG has your URL & anon key, the storefront automatically
 *   syncs live products & settings from Supabase, and logs WhatsApp order inquiries.
 * - When not configured yet, the site continues working seamlessly using
 *   js/data/products.js and js/data/siteConfig.js.
 */

(function () {
  let client = null;

  function isConfigured() {
    const cfg = window.SUPABASE_CONFIG || {};
    return Boolean(
      cfg.SUPABASE_URL &&
        cfg.SUPABASE_ANON_KEY &&
        cfg.SUPABASE_URL.startsWith("https://") &&
        window.supabase &&
        typeof window.supabase.createClient === "function"
    );
  }

  function getClient() {
    if (!isConfigured()) return null;
    if (!client) {
      const cfg = window.SUPABASE_CONFIG;
      client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      });
    }
    return client;
  }

  /* Map DB snake_case row <-> Frontend camelCase product object */
  function rowToProduct(row) {
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      price: Number(row.price) || 0,
      isPricePlaceholder: Boolean(row.is_price_placeholder),
      images: Array.isArray(row.images) && row.images.length ? row.images : ["images/brand-chandelier.jpg"],
      description: row.description || "",
      material: row.material || "",
      care: row.care || "",
      sizes: Array.isArray(row.sizes) && row.sizes.length ? row.sizes : ["Standard"],
      badge: row.badge || null,
      featured: Boolean(row.featured),
      antiTarnish: Boolean(row.anti_tarnish),
      giftWorthy: Boolean(row.gift_worthy),
      isNew: Boolean(row.is_new),
      inStock: row.in_stock !== false,
      stockQty: row.stock_qty === null || row.stock_qty === undefined ? null : Number(row.stock_qty),
      releaseOrder: Number(row.release_order) || 0,
      popularityRank: row.popularity_rank === null ? null : Number(row.popularity_rank),
      details: Array.isArray(row.details) ? row.details : [],
    };
  }

  function productToRow(p) {
    return {
      id: p.id,
      name: p.name,
      category: p.category,
      price: Math.max(0, Math.round(Number(p.price) || 0)),
      is_price_placeholder: Boolean(p.isPricePlaceholder),
      images: Array.isArray(p.images) ? p.images.filter(Boolean) : [],
      description: p.description || "",
      material: p.material || "",
      care: p.care || "",
      sizes: Array.isArray(p.sizes) && p.sizes.length ? p.sizes : ["Standard"],
      badge: p.badge ? String(p.badge).trim() : null,
      featured: Boolean(p.featured),
      anti_tarnish: Boolean(p.antiTarnish),
      gift_worthy: Boolean(p.giftWorthy),
      is_new: Boolean(p.isNew),
      in_stock: p.inStock !== false,
      stock_qty: p.stockQty === "" || p.stockQty === null || p.stockQty === undefined ? null : Math.max(0, parseInt(p.stockQty, 10) || 0),
      release_order: Number(p.releaseOrder) || 0,
      popularity_rank: p.popularityRank === null || p.popularityRank === undefined ? null : Number(p.popularityRank),
      details: Array.isArray(p.details) ? p.details : [],
    };
  }

  function generateOrderCode() {
    const year = new Date().getFullYear();
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `MA-${year}-${rand}`;
  }

  const Backend = {
    isConfigured,
    getClient,
    rowToProduct,
    productToRow,
    generateOrderCode,

    /* ----------------------------------------------------------------------
       Public Storefront Methods
       ---------------------------------------------------------------------- */
    async syncStorefrontData() {
      const sb = getClient();
      if (!sb) {
        return { source: "local", products: window.MAISON_PRODUCTS, settingsUpdated: false };
      }

      try {
        const [prodRes, setRes] = await Promise.all([
          sb.from("products").select("*").order("release_order", { ascending: false }),
          sb.from("site_settings").select("*").eq("id", "main").maybeSingle(),
        ]);

        if (!prodRes.error && Array.isArray(prodRes.data) && prodRes.data.length > 0) {
          window.MAISON_PRODUCTS = prodRes.data.map(rowToProduct);
        }

        let settingsUpdated = false;
        if (!setRes.error && setRes.data) {
          const s = setRes.data;
          if (s.brand_name) window.SITE_CONFIG.brandName = s.brand_name;
          if (s.brand_subtitle !== undefined) window.SITE_CONFIG.brandSubtitle = s.brand_subtitle;
          window.SITE_CONFIG.brandFullName = `${window.SITE_CONFIG.brandName} ${window.SITE_CONFIG.brandSubtitle}`.trim();
          if (s.tagline) window.SITE_CONFIG.tagline = s.tagline;
          if (s.sample_price_notice !== null && s.sample_price_notice !== undefined) {
            window.SITE_CONFIG.samplePriceNotice = s.sample_price_notice;
          }
          if (Array.isArray(s.announcements) && s.announcements.length > 0) {
            window.SITE_CONFIG.announcements = s.announcements;
          }
          if (s.contact && typeof s.contact === "object" && Object.keys(s.contact).length > 0) {
            window.SITE_CONFIG.contact = { ...window.SITE_CONFIG.contact, ...s.contact };
          }
          if (Array.isArray(s.faqs) && s.faqs.length > 0) {
            window.SITE_CONFIG.faqs = s.faqs;
          }
          if (s.policies && typeof s.policies === "object" && Object.keys(s.policies).length > 0) {
            window.SITE_CONFIG.policies = { ...window.SITE_CONFIG.policies, ...s.policies };
          }
          settingsUpdated = true;
        }

        return { source: "supabase", products: window.MAISON_PRODUCTS, settingsUpdated };
      } catch (err) {
        console.warn("Maison Amour backend sync skipped (using local fallback):", err);
        return { source: "local", products: window.MAISON_PRODUCTS, settingsUpdated: false };
      }
    },

    async submitOrderInquiry({ customerName, customerPhone, customerCity, customerNote, items, subtotal }) {
      const orderCode = generateOrderCode();
      const sb = getClient();
      if (!sb) {
        return { saved: false, orderCode, reason: "not_configured" };
      }

      try {
        const cleanItems = (items || []).map((it) => ({
          productId: it.product.id,
          name: it.product.name,
          size: it.size,
          qty: it.qty,
          unitPrice: it.product.price,
          lineTotal: it.lineTotal,
        }));

        const { error } = await sb.from("orders").insert({
          order_code: orderCode,
          customer_name: customerName || "",
          customer_phone: customerPhone || "",
          customer_city: customerCity || "",
          customer_note: customerNote || "",
          items: cleanItems,
          subtotal: Math.max(0, Math.round(Number(subtotal) || 0)),
          status: "new",
        });

        if (error) {
          console.warn("Could not log order to Supabase:", error.message);
          return { saved: false, orderCode, error: error.message };
        }
        return { saved: true, orderCode };
      } catch (err) {
        return { saved: false, orderCode, error: err.message };
      }
    },

    /* ----------------------------------------------------------------------
       Admin Auth & Management Methods
       ---------------------------------------------------------------------- */
    async getSession() {
      const sb = getClient();
      if (!sb) return null;
      const { data } = await sb.auth.getSession();
      return data?.session || null;
    },

    async signIn(email, password) {
      const sb = getClient();
      if (!sb) throw new Error("Supabase is not configured yet in js/data/supabaseConfig.js.");
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data.session;
    },

    async signOut() {
      const sb = getClient();
      if (!sb) return;
      await sb.auth.signOut();
    },

    async verifyAdminAccess() {
      const sb = getClient();
      if (!sb) return false;
      const { data, error } = await sb.rpc("is_admin");
      if (error) return false;
      return Boolean(data);
    },

    async fetchProducts() {
      const sb = getClient();
      if (!sb) return window.MAISON_PRODUCTS || [];
      const { data, error } = await sb
        .from("products")
        .select("*")
        .order("release_order", { ascending: false });
      if (error) throw error;
      return (data || []).map(rowToProduct);
    },

    async upsertProduct(product) {
      const sb = getClient();
      if (!sb) throw new Error("Supabase is not connected.");
      const row = productToRow(product);
      const { data, error } = await sb.from("products").upsert(row).select().single();
      if (error) throw error;
      return rowToProduct(data);
    },

    async deleteProduct(id) {
      const sb = getClient();
      if (!sb) throw new Error("Supabase is not connected.");
      const { error } = await sb.from("products").delete().eq("id", id);
      if (error) throw error;
    },

    async uploadImage(file) {
      const sb = getClient();
      if (!sb) throw new Error("Supabase is not connected.");
      const bucket = window.SUPABASE_CONFIG.STORAGE_BUCKET || "product-images";
      const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
      const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const path = `products/${safeName}`;

      const { error } = await sb.storage.from(bucket).upload(path, file, {
        cacheControl: "31536000",
        upsert: false,
      });
      if (error) throw error;

      const { data } = sb.storage.from(bucket).getPublicUrl(path);
      return data.publicUrl;
    },

    async fetchSettings() {
      const sb = getClient();
      if (!sb) return null;
      const { data, error } = await sb.from("site_settings").select("*").eq("id", "main").maybeSingle();
      if (error) throw error;
      return data;
    },

    async saveSettings(payload) {
      const sb = getClient();
      if (!sb) throw new Error("Supabase is not connected.");
      const { data, error } = await sb
        .from("site_settings")
        .upsert({ id: "main", ...payload })
        .select()
        .single();
      if (error) throw error;
      return data;
    },

    async fetchOrders() {
      const sb = getClient();
      if (!sb) return [];
      const { data, error } = await sb
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data || [];
    },

    async updateOrder(id, patch) {
      const sb = getClient();
      if (!sb) throw new Error("Supabase is not connected.");
      const { data, error } = await sb.from("orders").update(patch).eq("id", id).select().single();
      if (error) throw error;
      return data;
    },

    async deleteOrder(id) {
      const sb = getClient();
      if (!sb) throw new Error("Supabase is not connected.");
      const { error } = await sb.from("orders").delete().eq("id", id);
      if (error) throw error;
    },
  };

  window.Backend = Backend;
})();
