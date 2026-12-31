/**
 * MAISON AMOUR — Client State & localStorage Store
 * Handles Shopping Bag, Wishlist, INR formatting, and WhatsApp order message generation.
 */

(function () {
  const CART_KEY = "maison_amour_cart_v1";
  const WISHLIST_KEY = "maison_amour_wishlist_v1";

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private browsing errors gracefully
    }
  }

  function formatINR(amount) {
    const num = Number(amount) || 0;
    try {
      return new Intl.NumberFormat(SITE_CONFIG.locale || "en-IN", {
        style: "currency",
        currency: SITE_CONFIG.currencyCode || "INR",
        maximumFractionDigits: 0,
      }).format(num);
    } catch {
      return `${SITE_CONFIG.currencySymbol || "₹"}${num.toLocaleString("en-IN")}`;
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getProductById(id) {
    return (window.MAISON_PRODUCTS || []).find((p) => p.id === id) || null;
  }

  const listeners = new Set();

  const state = {
    cart: safeRead(CART_KEY, []), // [{ productId, size, qty }]
    wishlist: safeRead(WISHLIST_KEY, []), // [productId]
  };

  function emit() {
    safeWrite(CART_KEY, state.cart);
    safeWrite(WISHLIST_KEY, state.wishlist);
    listeners.forEach((fn) => fn(state));
  }

  const Store = {
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    getCart() {
      // Filter out any product IDs that were removed from products.js
      return state.cart
        .map((entry) => {
          const product = getProductById(entry.productId);
          if (!product) return null;
          return {
            ...entry,
            product,
            lineTotal: product.price * entry.qty,
          };
        })
        .filter(Boolean);
    },

    getCartCount() {
      return this.getCart().reduce((sum, item) => sum + item.qty, 0);
    },

    getCartSubtotal() {
      return this.getCart().reduce((sum, item) => sum + item.lineTotal, 0);
    },

    addToCart(productId, qty = 1, size = null) {
      const product = getProductById(productId);
      if (!product) return false;
      const chosenSize =
        size || (product.sizes && product.sizes.length ? product.sizes[0] : "Standard");
      const quantity = Math.max(1, parseInt(qty, 10) || 1);

      const existing = state.cart.find(
        (item) => item.productId === productId && item.size === chosenSize
      );
      if (existing) {
        existing.qty += quantity;
      } else {
        state.cart.push({ productId, size: chosenSize, qty: quantity });
      }
      emit();
      return true;
    },

    updateCartQty(productId, size, delta) {
      const idx = state.cart.findIndex(
        (item) => item.productId === productId && item.size === size
      );
      if (idx === -1) return;
      state.cart[idx].qty += delta;
      if (state.cart[idx].qty <= 0) {
        state.cart.splice(idx, 1);
      }
      emit();
    },

    removeFromCart(productId, size) {
      state.cart = state.cart.filter(
        (item) => !(item.productId === productId && item.size === size)
      );
      emit();
    },

    clearCart() {
      state.cart = [];
      emit();
    },

    getWishlist() {
      return state.wishlist.map((id) => getProductById(id)).filter(Boolean);
    },

    getWishlistCount() {
      return this.getWishlist().length;
    },

    isWishlisted(productId) {
      return state.wishlist.includes(productId);
    },

    toggleWishlist(productId) {
      const idx = state.wishlist.indexOf(productId);
      let added = false;
      if (idx === -1) {
        state.wishlist.push(productId);
        added = true;
      } else {
        state.wishlist.splice(idx, 1);
      }
      emit();
      return added;
    },

    buildWhatsAppOrderMessage(extra = {}) {
      const items = this.getCart();
      const subtotal = this.getCartSubtotal();
      const lines = [
        `Hello ${SITE_CONFIG.brandFullName || SITE_CONFIG.brandName},`,
        "",
        extra.orderCode
          ? `Order Inquiry ID: ${extra.orderCode}`
          : "I would like to inquire about ordering the following piece(s):",
        "",
      ];

      if (extra.customerName || extra.customerPhone || extra.customerCity) {
        if (extra.customerName) lines.push(`Name: ${extra.customerName}`);
        if (extra.customerPhone) lines.push(`Phone: ${extra.customerPhone}`);
        if (extra.customerCity) lines.push(`City: ${extra.customerCity}`);
        lines.push("");
      }

      items.forEach((item, index) => {
        lines.push(
          `${index + 1}. ${item.product.name} (${item.size})`
        );
        lines.push(
          `   Qty: ${item.qty} | Unit Price: ${formatINR(item.product.price)} | Subtotal: ${formatINR(item.lineTotal)}`
        );
      });

      lines.push("");
      lines.push(`Estimated Total: ${formatINR(subtotal)}`);
      if (SITE_CONFIG.samplePriceNotice) {
        lines.push("(Note: Listed prices may be indicative placeholders.)");
      }
      if (extra.customerNote) {
        lines.push("");
        lines.push(`Note / Gift Message: ${extra.customerNote}`);
      }
      lines.push("");
      lines.push(
        "Please confirm availability, final pricing, and delivery charges to my location."
      );
      lines.push("Thank you!");

      return lines.join("\n");
    },

    buildWhatsAppUrl(customMessage) {
      const raw = String(SITE_CONFIG.contact.whatsappNumber || "");
      const digits = raw.replace(/\D/g, "");
      const text = encodeURIComponent(customMessage || this.buildWhatsAppOrderMessage());
      const isPlaceholder =
        SITE_CONFIG.contact.isWhatsappPlaceholder || /x/i.test(raw) || digits.length < 10;
      return {
        url: isPlaceholder ? "" : `https://wa.me/${digits}?text=${text}`,
        previewUrl: `https://wa.me/${digits || "91XXXXXXXXXX"}?text=${text}`,
        isPlaceholder,
        message: customMessage || this.buildWhatsAppOrderMessage(),
      };
    },

    formatINR,
    escapeHtml,
    getProductById,
  };

  window.Store = Store;
})();
