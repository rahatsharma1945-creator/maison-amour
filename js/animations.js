/**
 * MAISON AMOUR by Rahmat — Cinematic Luxury Animation Engine
 * -----------------------------------------------------------
 * Features:
 *  1. Brief velvet curtain intro (once per browser session)
 *  2. Soft golden candlelight cursor aura (desktop)
 *  3. Floating chandelier sparkles (Hero & Swan Keepsake sections)
 *  4. Champagne-gold scroll progress hairline
 *  5. Smooth rAF-lerped scroll parallax on editorial photography
 *  6. Subtle 3D perspective tilt on signature velvet frames
 *  7. Tactile magnetic hover on primary gold buttons
 *  8. Staggered grid cascades & split editorial slide-ins
 *  9. Drawing diamond ornamental dividers
 * 10. Wishlist golden sparkle burst & badge pop feedback
 *
 * Fully respects prefers-reduced-motion.
 */

(function () {
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice =
    window.matchMedia && window.matchMedia("(hover: none)").matches;

  /* ------------------------------------------------------------------------
     1. Soft Golden Candlelight Cursor Glow (Desktop Only)
     ------------------------------------------------------------------------ */
  function initCandlelightCursor() {
    // Disabled fixed radial-gradient cursor overlay for silky 60fps on laptops in Chrome
    const existing = document.getElementById("candle-aura");
    if (existing) existing.remove();
  }

  /* ------------------------------------------------------------------------
     3. Champagne-Gold Scroll Progress Hairline
     ------------------------------------------------------------------------ */
  function initScrollProgress() {
    if (document.getElementById("scroll-progress-bar")) return;
    const bar = document.createElement("div");
    bar.id = "scroll-progress-bar";
    bar.className = "scroll-progress-bar";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    let docHeight = 1;
    let ticking = false;
    const measure = () => {
      docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
    };
    const update = () => {
      ticking = false;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const pct = Math.min(1, Math.max(0, scrollTop / docHeight));
      bar.style.transform = `scaleX(${pct.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      measure();
      onScroll();
    }, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(() => { measure(); onScroll(); }, 120));
    measure();
    update();
  }

  /* ------------------------------------------------------------------------
     4. Floating Chandelier Sparkle Motes (Hero + Swan Keepsake Sections)
     ------------------------------------------------------------------------ */
  function injectSparkles(container, count) {
    if (!container || container.querySelector(".hero-sparkles")) return;
    const layer = document.createElement("div");
    layer.className = "hero-sparkles";
    layer.setAttribute("aria-hidden", "true");

    for (let i = 0; i < count; i++) {
      const mote = document.createElement("span");
      mote.className = i % 3 === 0 ? "sparkle-mote sparkle-mote--diamond" : "sparkle-mote";
      const size = 2.5 + Math.random() * 5.2;
      const left = Math.random() * 100;
      const top = Math.random() * 100;
      const dur = 5 + Math.random() * 6.5;
      const delay = -(Math.random() * 10);
      const driftX = (Math.random() - 0.5) * 44;

      mote.style.width = `${size}px`;
      mote.style.height = `${size}px`;
      mote.style.left = `${left}%`;
      mote.style.top = `${top}%`;
      mote.style.animationDuration = `${dur}s`;
      mote.style.animationDelay = `${delay}s`;
      mote.style.setProperty("--drift-x", `${driftX}px`);
      layer.appendChild(mote);
    }

    container.appendChild(layer);
  }

  /* ------------------------------------------------------------------------
     5. Smooth rAF-Lerped Scroll Parallax on Ambient Glow & Editorial Frames
     ------------------------------------------------------------------------ */
  function refreshParallaxTargets() {}
  function initSmoothParallax() {
    // Removed continuous getBoundingClientRect() scroll parallax to prevent Chrome scroll stutter
  }

  /* ------------------------------------------------------------------------
     6. Gentle 3D Velvet-Frame Tilt (Hero Poster & Thank-You Swans Card)
     ------------------------------------------------------------------------ */
  function bindFrameTilt() {
    document
      .querySelectorAll(".hero__poster .velvet-frame, .thankyou-card-showcase")
      .forEach((card) => {
        card.classList.add("tilt-ready");
      });
  }

  /* ------------------------------------------------------------------------
     7. Tactile Soft Magnetic Pull on Primary Gold Buttons (Desktop)
     ------------------------------------------------------------------------ */
  function bindMagneticButtons() {
    if (prefersReduced || isTouchDevice) return;
    document.querySelectorAll(".btn--gold, .btn--primary").forEach((btn) => {
      if (btn.dataset.magBound) return;
      btn.dataset.magBound = "1";

      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Staggered Grid Cascades, Split Editorial Slide-Ins & Dividers
     ------------------------------------------------------------------------ */
  function applyChoreography() {
    // Stagger cards inside grids
    document
      .querySelectorAll(".category-grid, .product-grid, .benefit-grid, .social-grid")
      .forEach((grid) => {
        const items = grid.querySelectorAll(
          ".category-card, .product-card, .benefit-card, .social-tile"
        );
        items.forEach((item, idx) => {
          item.classList.add("reveal-item");
          item.style.setProperty("--stagger-delay", `${Math.min(idx * 70, 560)}ms`);
        });
      });

    // Subtle directional slide-in on split editorial blocks
    document.querySelectorAll(".split-feature").forEach((split) => {
      const isRev = split.classList.contains("split-feature--reverse");
      const children = Array.from(split.children);
      if (children[0]) children[0].classList.add(isRev ? "reveal-from-right" : "reveal-from-left");
      if (children[1]) children[1].classList.add(isRev ? "reveal-from-left" : "reveal-from-right");
    });

    // Ornamental diamond dividers draw open
    const dividers = document.querySelectorAll(".ornament-divider");
    document.querySelectorAll(".hero .ornament-divider").forEach((d) => {
      setTimeout(() => d.classList.add("is-drawn"), 320);
    });

    if (!("IntersectionObserver" in window) || prefersReduced) {
      dividers.forEach((d) => d.classList.add("is-drawn"));
      return;
    }

    const unobserved = Array.from(dividers).filter((d) => !d.dataset.dividerObs);
    if (!unobserved.length) return;

    const divObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-drawn");
            divObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    unobserved.forEach((d) => {
      d.dataset.dividerObs = "1";
      divObs.observe(d);
    });
  }

  /* ------------------------------------------------------------------------
     9. Wishlist Golden Sparkle Burst & Badge Pop
     ------------------------------------------------------------------------ */
  function spawnSparkleBurst(x, y) {
    if (prefersReduced) return;
    const burst = document.createElement("div");
    burst.className = "sparkle-burst";
    burst.style.left = `${x}px`;
    burst.style.top = `${y}px`;
    burst.setAttribute("aria-hidden", "true");

    const sparks = 12;
    for (let i = 0; i < sparks; i++) {
      const s = document.createElement("span");
      const angle = (Math.PI * 2 * i) / sparks + (Math.random() - 0.5) * 0.28;
      const dist = 26 + Math.random() * 28;
      s.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      s.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
      burst.appendChild(s);
    }

    document.body.appendChild(burst);
    setTimeout(() => burst.remove(), 780);
  }

  function pulseBadge(selector) {
    document.querySelectorAll(selector).forEach((badge) => {
      badge.classList.remove("badge-pop");
      void badge.offsetWidth;
      badge.classList.add("badge-pop");
    });
  }

  /* ------------------------------------------------------------------------
     10. Hook All Dynamic Views
     ------------------------------------------------------------------------ */
  function enhanceCurrentView() {
    if (!prefersReduced) {
      injectSparkles(document.querySelector(".hero"), window.innerWidth < 768 ? 4 : 6);
    }
    refreshParallaxTargets();
    bindFrameTilt();
    bindMagneticButtons();
    applyChoreography();
  }

  document.addEventListener("click", (e) => {
    const wishBtn = e.target.closest('[data-action="toggle-wishlist"]');
    if (wishBtn) {
      const rect = wishBtn.getBoundingClientRect();
      spawnSparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2);
      setTimeout(() => pulseBadge("[data-wishlist-badge]"), 60);
    }
    const cartBtn = e.target.closest(
      '[data-action="add-to-cart"], [data-action="pdp-add-to-cart"], [data-action="cart-inc"]'
    );
    if (cartBtn) {
      setTimeout(() => pulseBadge("[data-cart-badge]"), 80);
    }
  });

  window.addEventListener("hashchange", () => {
    setTimeout(enhanceCurrentView, 90);
  });

  function boot() {
    initCandlelightCursor();
    initScrollProgress();
    initSmoothParallax();
    enhanceCurrentView();

    const main = document.getElementById("main-content");
    if (main && "MutationObserver" in window) {
      let timer = null;
      const mo = new MutationObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(enhanceCurrentView, 60);
      });
      mo.observe(main, { childList: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
