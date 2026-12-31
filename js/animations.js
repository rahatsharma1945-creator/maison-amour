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

  // Detect genuinely low-RAM / low-core / Data-Saver devices so they never stutter or crash,
  // while standard laptops & desktops keep the full buttery smooth-scroll experience
  const navConn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const isLowEndDevice =
    prefersReduced ||
    (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 2) ||
    (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 2) ||
    Boolean(navConn && navConn.saveData);

  if (isLowEndDevice && document.body) {
    document.body.classList.add("low-power-mode");
  }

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
    if (prefersReduced || isTouchDevice || isLowEndDevice) return;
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
    // Stagger cards inside grids (skip cards already choreographed)
    document
      .querySelectorAll(".category-grid, .product-grid, .benefit-grid, .social-grid")
      .forEach((grid) => {
        const items = grid.querySelectorAll(
          ".category-card, .product-card, .benefit-card, .social-tile"
        );
        items.forEach((item, idx) => {
          if (item.classList.contains("reveal-item")) return;
          item.classList.add("reveal-item");
          item.style.setProperty("--stagger-delay", `${Math.min(idx * 60, 420)}ms`);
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
    if (prefersReduced || isLowEndDevice) return;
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
    if (isLowEndDevice) {
      document.body.classList.add("low-power-mode");
    } else if (!prefersReduced) {
      injectSparkles(document.querySelector(".hero"), window.innerWidth < 768 ? 3 : 4);
    }
    initMarqueeVisibility();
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

  /* ------------------------------------------------------------------------
     11. Buttery Frame-Rate-Independent Smooth Wheel Scrolling (Desktop)
     ------------------------------------------------------------------------ */
  function initSmoothScroll() {
    if (prefersReduced || isTouchDevice || isLowEndDevice) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = null;
    let lastTime = 0;

    function maxScrollY() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    function hasScrollableParent(node, deltaY) {
      let el = node;
      while (el && el !== document.body && el !== document.documentElement) {
        const style = window.getComputedStyle(el);
        const oy = style.overflowY;
        if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 2) {
          const atTop = el.scrollTop <= 0 && deltaY < 0;
          const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1 && deltaY > 0;
          if (!atTop && !atBottom) return true;
        }
        el = el.parentElement;
      }
      return false;
    }

    function stopLoop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
    }

    function step(now) {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      // Exponential smoothing — identical silky feel on 60Hz, 120Hz & 144Hz monitors
      const alpha = 1 - Math.exp(-10.5 * dt);
      const diff = targetY - currentY;

      if (Math.abs(diff) < 0.45) {
        currentY = targetY;
        window.scrollTo({ top: Math.round(currentY), behavior: "instant" });
        stopLoop();
        return;
      }

      currentY += diff * alpha;
      window.scrollTo({ top: currentY, behavior: "instant" });
      rafId = requestAnimationFrame(step);
    }

    window.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        if (document.body.classList.contains("no-scroll")) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

        // Normalize line/page wheel units to pixels
        let dy = e.deltaY;
        if (e.deltaMode === 1) dy *= 34;
        else if (e.deltaMode === 2) dy *= window.innerHeight * 0.85;

        if (dy === 0 || hasScrollableParent(e.target, dy)) return;

        // Let very tiny high-frequency precision trackpad events glide natively
        if (e.deltaMode === 0 && Math.abs(dy) < 12 && !rafId) return;

        e.preventDefault();
        if (rafId === null) {
          currentY = window.scrollY;
          targetY = currentY;
        }
        targetY = Math.max(0, Math.min(maxScrollY(), targetY + dy * 1.05));
        if (rafId === null) {
          lastTime = 0;
          rafId = requestAnimationFrame(step);
        }
      },
      { passive: false }
    );

    // Sync/cancel gracefully when user drags scrollbar, presses arrows/PageDown, or changes route
    const syncNative = () => {
      stopLoop();
      currentY = window.scrollY;
      targetY = currentY;
    };
    window.addEventListener("pointerdown", (e) => {
      if (e.clientX >= document.documentElement.clientWidth - 2) syncNative();
    }, { passive: true });
    window.addEventListener("keydown", (e) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) {
        syncNative();
      }
    }, { passive: true });
    window.addEventListener("hashchange", () => {
      stopLoop();
      currentY = 0;
      targetY = 0;
    });
    window.addEventListener("resize", () => {
      targetY = Math.min(targetY, maxScrollY());
    }, { passive: true });
  }

  /* Pause off-screen marquee animations on all devices to save GPU/battery */
  let marqueeObserver = null;
  function initMarqueeVisibility() {
    const marquees = document.querySelectorAll(".luxury-marquee");
    if (!marquees.length || !("IntersectionObserver" in window)) return;
    if (marqueeObserver) marqueeObserver.disconnect();
    marqueeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
        });
      },
      { threshold: 0.01 }
    );
    marquees.forEach((m) => marqueeObserver.observe(m));
  }

  function boot() {
    if (isLowEndDevice) document.body.classList.add("low-power-mode");
    initCandlelightCursor();
    initScrollProgress();
    initSmoothParallax();
    initSmoothScroll();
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
