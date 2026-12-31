/**
 * MAISON AMOUR — Editable Product Catalog
 * ---------------------------------------
 * Add, remove, or edit products below without touching any layout or code files.
 *
 * Each product supports:
 * - id: Unique URL-friendly slug (no spaces)
 * - name: Display title
 * - category: "rings" | "chains" | "necklaces" | "bracelets" | "earrings"
 * - price: Number in INR (e.g. 499). Clearly marked as placeholder until confirmed!
 * - isPricePlaceholder: true/false
 * - images: Array of image paths inside /images (first image is primary card image)
 * - description: Short editorial product description
 * - material: Material/finish note (keep honest until exact metal specs are confirmed)
 * - care: Care instruction text
 * - sizes: Array of available size options (e.g. ["Adjustable", "6", "7", "8"])
 * - badge: Optional badge string (e.g. "Bestseller", "Anti-Tarnish", "New", or null)
 * - featured: Boolean (appears in Featured / Bestseller grid on Home Page)
 * - antiTarnish: Boolean (included in Anti-Tarnish filter)
 * - giftWorthy: Boolean (included when clicking "Explore Gifts")
 * - isNew: Boolean (used for "Newest" sort)
 * - releaseOrder: Number (higher number = newer)
 * - popularityRank: Optional number (leave null until real sales data exists!)
 * - details: Array of expandable detail rows ({ label, value })
 */

window.MAISON_PRODUCTS = [
  {
    id: "eternal-love-ring",
    name: "Eternal Love Ring",
    category: "rings",
    price: 499,
    isPricePlaceholder: true,
    images: [
      "images/product-eternal-love-ring.jpg",
      "images/brand-story.jpg",
      "images/social-flatlay.jpg",
    ],
    description:
      "A sculptural gold-tone ring shaped in a soft intertwined wave—quietly romantic, endlessly wearable, and designed to pair gracefully with your everyday stack.",
    material: "Gold-tone anti-tarnish finish (confirm exact base metal before launch)",
    care: "Store in a dry pouch away from perfume and moisture. Wipe gently with a soft dry cloth after wear.",
    sizes: ["6 (US)", "7 (US)", "8 (US)", "Adjustable (Confirm)"],
    badge: "Signature",
    featured: true,
    antiTarnish: true,
    giftWorthy: true,
    isNew: true,
    releaseOrder: 8,
    popularityRank: null,
    details: [
      { label: "Finish", value: "Polished champagne gold-tone (editable)" },
      { label: "Style", value: "Minimalist sculptural intertwined band" },
      { label: "Occasion", value: "Everyday wear, dates, thoughtful gifting" },
      { label: "Availability", value: "Confirm current stock via WhatsApp" },
    ],
  },
  {
    id: "golden-hour-chain",
    name: "Golden Hour Chain",
    category: "chains",
    price: 699,
    isPricePlaceholder: true,
    images: [
      "images/product-golden-hour-chain.jpg",
      "images/anti-tarnish.jpg",
      "images/hero-banner.jpg",
    ],
    description:
      "A sleek flat herringbone chain that rests softly along the collarbone, catching warm daylight with a fluid liquid-gold sheen. Wear it solo or as the luminous base of a layered look.",
    material: "Gold-tone anti-tarnish finish (confirm exact base metal before launch)",
    care: "Lay flat when storing to keep the smooth herringbone drape intact. Avoid direct sprays and lotions.",
    sizes: ["16 in", "18 in (Confirm)"],
    badge: "Anti-Tarnish",
    featured: true,
    antiTarnish: true,
    giftWorthy: true,
    isNew: false,
    releaseOrder: 7,
    popularityRank: null,
    details: [
      { label: "Finish", value: "High-polish warm gold-tone (editable)" },
      { label: "Chain Style", value: "Flat herringbone / snake silhouette" },
      { label: "Layering", value: "Pairs smoothly with delicate pendants" },
      { label: "Availability", value: "Confirm current stock via WhatsApp" },
    ],
  },
  {
    id: "amour-heart-necklace",
    name: "Amour Heart Necklace",
    category: "necklaces",
    price: 799,
    isPricePlaceholder: true,
    images: [
      "images/product-amour-heart-necklace.jpg",
      "images/gifting-banner.jpg",
      "images/hero-banner.jpg",
    ],
    description:
      "Our romantic signature: a refined, softly sculpted heart pendant suspended from a whisper-thin chain. Understated enough for daily wear, meaningful enough to gift with love.",
    material: "Gold-tone anti-tarnish finish (confirm exact base metal before launch)",
    care: "Keep inside your jewellery pouch when not worn. Buff softly with a dry lint-free cloth.",
    sizes: ["16 in + extender (Confirm)", "18 in (Confirm)"],
    badge: "Gift Favourite",
    featured: true,
    antiTarnish: true,
    giftWorthy: true,
    isNew: true,
    releaseOrder: 6,
    popularityRank: null,
    details: [
      { label: "Finish", value: "Satin-polished champagne gold-tone (editable)" },
      { label: "Pendant", value: "Minimalist sculpted heart motif" },
      { label: "Gifting", value: "Ideal for birthdays, anniversaries & celebrations" },
      { label: "Availability", value: "Confirm current stock via WhatsApp" },
    ],
  },
  {
    id: "forever-yours-ring",
    name: "Forever Yours Ring",
    category: "rings",
    price: 599,
    isPricePlaceholder: true,
    images: [
      "images/product-forever-yours-ring.jpg",
      "images/brand-story.jpg",
      "images/social-flatlay.jpg",
    ],
    description:
      "A delicate gold-tone band crowned with a single radiant clear stone in a sleek low-profile setting. Feminine, refined, and quietly luminous from morning to midnight.",
    material: "Gold-tone anti-tarnish finish with clear accent stone (confirm specs before launch)",
    care: "Avoid contact with hand creams and household cleaners to preserve stone brilliance.",
    sizes: ["6 (US)", "7 (US)", "8 (US)"],
    badge: null,
    featured: true,
    antiTarnish: true,
    giftWorthy: true,
    isNew: false,
    releaseOrder: 5,
    popularityRank: null,
    details: [
      { label: "Finish", value: "Champagne gold-tone band (editable)" },
      { label: "Stone", value: "Clear solitaire accent (confirm exact stone type)" },
      { label: "Profile", value: "Slim band suitable for stacking" },
      { label: "Availability", value: "Confirm current stock via WhatsApp" },
    ],
  },
  {
    id: "celestial-bracelet",
    name: "Celestial Bracelet",
    category: "bracelets",
    price: 649,
    isPricePlaceholder: true,
    images: [
      "images/product-celestial-bracelet.jpg",
      "images/brand-story.jpg",
      "images/social-flatlay.jpg",
    ],
    description:
      "A dainty fine-link bracelet dotted with miniature star and crescent charms that catch subtle glints of light with every gesture—dreamy, airy, and effortless to stack.",
    material: "Gold-tone anti-tarnish finish (confirm exact base metal before launch)",
    care: "Fasten the clasp before storing to prevent tangling. Keep away from water and perfumes.",
    sizes: ["Standard Adjustable (Confirm)"],
    badge: "Anti-Tarnish",
    featured: true,
    antiTarnish: true,
    giftWorthy: true,
    isNew: true,
    releaseOrder: 4,
    popularityRank: null,
    details: [
      { label: "Finish", value: "Warm gold-tone link chain (editable)" },
      { label: "Motifs", value: "Petite star & crescent moon charms" },
      { label: "Closure", value: "Adjustable clasp (confirm exact length)" },
      { label: "Availability", value: "Confirm current stock via WhatsApp" },
    ],
  },
  {
    id: "midnight-elegance-chain",
    name: "Midnight Elegance Chain",
    category: "chains",
    price: 899,
    isPricePlaceholder: true,
    images: [
      "images/product-midnight-elegance-chain.jpg",
      "images/hero-banner.jpg",
      "images/anti-tarnish.jpg",
    ],
    description:
      "A sophisticated layered chain silhouette pairing clean box links with modern structure for instant dimension—crafted to elevate crisp shirts, slip dresses, and evening looks.",
    material: "Gold-tone anti-tarnish finish (confirm exact base metal before launch)",
    care: "Store hanging or laid straight in a soft pouch to keep layers smooth and tangle-free.",
    sizes: ["16 in / 18 in layered (Confirm)"],
    badge: "New",
    featured: true,
    antiTarnish: true,
    giftWorthy: false,
    isNew: true,
    releaseOrder: 3,
    popularityRank: null,
    details: [
      { label: "Finish", value: "Polished gold-tone (editable)" },
      { label: "Design", value: "Pre-layered elongated link & box chain" },
      { label: "Occasion", value: "Dinners, celebrations, modern workwear" },
      { label: "Availability", value: "Confirm current stock via WhatsApp" },
    ],
  },
  {
    id: "timeless-glow-necklace",
    name: "Timeless Glow Necklace",
    category: "necklaces",
    price: 849,
    isPricePlaceholder: true,
    images: [
      "images/product-timeless-glow-necklace.jpg",
      "images/social-flatlay.jpg",
      "images/gifting-banner.jpg",
    ],
    description:
      "An organic-shaped luminous pearl pendant suspended from a fine champagne-gold chain—gracefully uniting classic romance with minimalist modern poise.",
    material: "Gold-tone anti-tarnish chain with pearl accent (confirm exact pearl type before launch)",
    care: "Put on after perfume and skincare. Wipe pearl gently with a soft dry cloth after wearing.",
    sizes: ["16 in + extender (Confirm)"],
    badge: null,
    featured: true,
    antiTarnish: true,
    giftWorthy: true,
    isNew: false,
    releaseOrder: 2,
    popularityRank: null,
    details: [
      { label: "Finish", value: "Champagne gold-tone chain (editable)" },
      { label: "Accent", value: "Ivory organic-style pearl drop (confirm type)" },
      { label: "Occasion", value: "Weddings, brunch dates, everyday elegance" },
      { label: "Availability", value: "Confirm current stock via WhatsApp" },
    ],
  },
  {
    id: "rose-of-amour-ring",
    name: "Rose of Amour Ring",
    category: "rings",
    price: 549,
    isPricePlaceholder: true,
    images: [
      "images/product-rose-of-amour-ring.jpg",
      "images/brand-story.jpg",
      "images/product-eternal-love-ring.jpg",
    ],
    description:
      "Inspired by the delicate curve of a blooming petal, this romantic twisted gold-tone band offers subtle texture and poetic warmth whether worn alone or gifted to someone dear.",
    material: "Gold-tone anti-tarnish finish (confirm exact base metal before launch)",
    care: "Remove before swimming or applying skincare. Store individually in a clean dry pouch.",
    sizes: ["6 (US)", "7 (US)", "8 (US)", "Adjustable (Confirm)"],
    badge: "Limited Edit",
    featured: true,
    antiTarnish: true,
    giftWorthy: true,
    isNew: true,
    releaseOrder: 1,
    popularityRank: null,
    details: [
      { label: "Finish", value: "Warm champagne gold-tone (editable)" },
      { label: "Band", value: "Delicate twisted petal-inspired silhouette" },
      { label: "Gifting", value: "Designed for romantic gestures & milestones" },
      { label: "Availability", value: "Confirm current stock via WhatsApp" },
    ],
  },
  // Extra optional preview item for the Earrings category (so clicking Earrings shows a real item!)
  {
    id: "lumiere-sculpt-earrings",
    name: "Lumière Sculpt Hoops",
    category: "earrings",
    price: 599,
    isPricePlaceholder: true,
    images: [
      "images/cat-earrings.jpg",
      "images/anti-tarnish.jpg",
      "images/social-flatlay.jpg",
    ],
    description:
      "A fluid pair of sculptural teardrop huggies designed to softly frame the face with refined golden radiance from day to evening.",
    material: "Gold-tone anti-tarnish finish (confirm exact post/metal specs before launch)",
    care: "Clean posts gently with a soft dry cloth and store upright in your jewellery pouch.",
    sizes: ["One Size (Editable)"],
    badge: "New Preview",
    featured: false,
    antiTarnish: true,
    giftWorthy: true,
    isNew: true,
    releaseOrder: 9,
    popularityRank: null,
    details: [
      { label: "Finish", value: "Polished champagne gold-tone (editable)" },
      { label: "Style", value: "Sculptural teardrop huggie hoops" },
      { label: "Closure", value: "Hinged click clasp (confirm specs)" },
      { label: "Availability", value: "Confirm current stock via WhatsApp" },
    ],
  },
];
