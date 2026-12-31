/**
 * MAISON AMOUR by Rahmat — Editable Site Configuration
 * ----------------------------------------------------
 * Edit this file to update your brand contact details, WhatsApp ordering number,
 * announcement messages, FAQs, anti-tarnish copy, social gallery, and policy drafts.
 *
 * IMPORTANT: Replace all placeholder values marked with "REPLACE" before publishing.
 */

window.SITE_CONFIG = {
  brandName: "Maison Amour",
  brandSubtitle: "by Rahmat",
  brandFullName: "Maison Amour by Rahmat",
  tagline: "Where every piece tells a love story.",
  // Set comingSoonMode to true to greet visitors with coming-soon.html while
  // keeping your full store accessible via index.html?preview=1
  comingSoonMode: false, // Visitors see full official website
  currencySymbol: "₹",
  currencyCode: "INR",
  locale: "en-IN",

  // Official Brand Identity Assets (preserved from owner's uploaded artwork)
  brandAssets: {
    chandelierPoster: "images/brand-chandelier.jpg",
    chandelierDetail: "images/chandelier-detail.jpg",
    monogram: "images/ma-monogram.jpg",
    thankYouCard: "images/brand-thank-you-swans.jpg",
    swansDetail: "images/swans-detail.jpg",
  },

  // Indicative pricing note shown softly near prices while sample prices are active.
  // Set to "" once your final confirmed prices are entered in js/data/products.js.
  samplePriceNotice: "Sample placeholder pricing — final prices confirmed before ordering.",

  // =========================================================================
  // CONTACT & SOCIAL DETAILS (REPLACE BEFORE PUBLISHING)
  // =========================================================================
  contact: {
    // Enter digits only with country code, no "+" or spaces. Example: "919876543210"
    whatsappNumber: "917710128992",
    whatsappDisplay: "+91 77101 28992",
    isWhatsappPlaceholder: false,

    // Instagram handle & URL
    instagramHandle: "@maisonamourofficial",
    instagramUrl: "https://www.instagram.com/maisonamourofficial/",

    // Business email
    email: "maisonamourofficial26@gmail.com",
    isEmailPlaceholder: false,

    responseNote:
      "Message us on WhatsApp or Instagram for piece inquiries, ring sizing help, gifting details, and order confirmation.",
    locationLabel: "India (Online Atelier)",
  },

  // =========================================================================
  // ANNOUNCEMENT BAR (No unverified discounts, free shipping, or guarantees)
  // =========================================================================
  announcements: [
    "Welcome to Maison Amour by Rahmat",
    "Where every piece tells a love story",
    "Explore our anti-tarnish collection",
  ],
  announcementIntervalMs: 4400,

  // =========================================================================
  // HERO SECTION (Official Royal Burgundy Chandelier Identity)
  // =========================================================================
  hero: {
    eyebrow: "The House of Everyday Romance",
    headline: "Love, Worn Beautifully.",
    subheading:
      "Timeless anti-tarnish jewellery and romantic everyday accessories chosen to celebrate your story, every single day.",
    primaryCta: { label: "Explore Collection", href: "#/shop" },
    secondaryCta: { label: "Our Story", href: "#/about" },
    image: "images/brand-chandelier.jpg",
    imageAlt:
      "Official Maison Amour by Rahmat visual identity featuring a glowing crystal chandelier over deep royal burgundy velvet, ornate MA monogram, and champagne-gold typography",
  },

  // =========================================================================
  // SIGNATURE THANK-YOU CARD (Official Romantic Swans Card)
  // =========================================================================
  thankYouCard: {
    eyebrow: "Our Signature Touch",
    headline: "A Keepsake With Every Love Story.",
    quote: "We’re honoured to craft pieces for your wardrobe. Until next time.",
    description:
      "Inspired by devotion, elegance, and timeless grace, our signature royal burgundy and mirrored swans thank-you card expresses our heartfelt gratitude with every Maison Amour by Rahmat order.",
    image: "images/brand-thank-you-swans.jpg",
    imageAlt:
      "Official Maison Amour by Rahmat customer thank-you card on royal burgundy velvet featuring the ornate MA monogram, champagne-gold message, and two romantic mirrored ivory swans",
    swansBanner: "images/swans-detail.jpg",
    swansBannerAlt: "Romantic mirrored ivory swans forming a heart over golden water reflection",
  },

  // =========================================================================
  // CATEGORIES (Shop by Category grid & Shop Filters)
  // =========================================================================
  categories: [
    {
      id: "rings",
      name: "Rings",
      description: "Sculptural bands & romantic everyday silhouettes",
      image: "images/product-eternal-love-ring.jpg",
      alt: "Minimalist champagne gold Eternal Love ring on ivory stone",
    },
    {
      id: "chains",
      name: "Chains",
      description: "Sleek liquid-gold links made for solo wear or layering",
      image: "images/product-golden-hour-chain.jpg",
      alt: "Champagne gold Golden Hour chain draped over cream plaster",
    },
    {
      id: "necklaces",
      name: "Necklaces",
      description: "Delicate pendants & luminous pearl accents",
      image: "images/product-amour-heart-necklace.jpg",
      alt: "Delicate gold Amour Heart necklace on warm ivory marble",
    },
    {
      id: "bracelets",
      name: "Bracelets",
      description: "Graceful wrist pieces with subtle celestial charm",
      image: "images/product-celestial-bracelet.jpg",
      alt: "Dainty gold Celestial Bracelet with tiny star and moon charms",
    },
    {
      id: "earrings",
      name: "Earrings",
      description: "Refined sculptural hoops & drops (collection preview)",
      image: "images/cat-earrings.jpg",
      alt: "Sculptural champagne gold teardrop huggie earrings on travertine stone",
    },
    {
      id: "all",
      name: "Shop All",
      description: "Explore the complete Maison Amour by Rahmat edit",
      image: "images/social-flatlay.jpg",
      alt: "Curated flat-lay of Maison Amour gold-tone rings, chains, and blush pouch",
    },
  ],

  // =========================================================================
  // ANTI-TARNISH COLLECTION SECTION
  // Note: Only add waterproof, sweatproof, hypoallergenic, or durability
  // guarantees below if independently verified for your specific pieces.
  // =========================================================================
  antiTarnish: {
    eyebrow: "Signature Collection",
    headline: "Elegance That Stays.",
    subheading:
      "Discover our anti-tarnish collection, designed to bring lasting golden beauty to your everyday moments.",
    image: "images/anti-tarnish.jpg",
    imageAlt:
      "Gleaming champagne gold herringbone chain, hoop earrings, and stacking rings on warm cream stone",
    benefits: [
      {
        title: "Anti-Tarnish Finish",
        description:
          "Crafted with an anti-tarnish protective finish thoughtfully selected to help pieces retain their warm golden lustre.",
      },
      {
        title: "Everyday Elegance",
        description:
          "Minimalist, romantic silhouettes designed to move effortlessly from morning coffee to candlelit celebrations.",
      },
      {
        title: "Designed for Repeated Wear",
        description:
          "Balanced proportions and smooth edges tailored for comfortable styling across your regular wardrobe rotations.",
      },
      {
        title: "Timeless Styling",
        description:
          "Refined designs that transcend fleeting trends—layer them together or wear a single piece as your quiet signature.",
      },
    ],
    careNote:
      "Specific metal bases, plating thickness, and care requirements are listed per product once confirmed by Maison Amour by Rahmat.",
  },

  // =========================================================================
  // BRAND PHILOSOPHY / STORY SECTION
  // =========================================================================
  brandStory: {
    eyebrow: "Our Philosophy",
    headline: "More Than Jewellery. A Little Piece of Love.",
    body:
      "At Maison Amour by Rahmat, we believe jewellery is more than an accessory. It is a reflection of your personality, your memories and the love you carry. Every piece is chosen to bring elegance to your everyday life and make ordinary moments feel extraordinary.",
    extendedBody: [
      "Framed in the timeless romance of deep royal burgundy velvet, glowing crystal chandeliers, and champagne gold, Maison Amour by Rahmat honours quiet confidence, devotion, and feminine grace.",
      "From the delicate MA monogram crest to our signature mirrored swans thank-you card, every detail is created to make unboxing feel intimate, ceremonial, and unforgettable.",
    ],
    image: "images/brand-story.jpg",
    imageAlt:
      "Woman's hands wearing delicate gold stacking rings and a slender chain bracelet softly draped in ivory linen",
  },

  // =========================================================================
  // GIFTING SECTION
  // =========================================================================
  gifting: {
    eyebrow: "The Art of Gifting",
    headline: "Give a Little Love.",
    subheading:
      "Meaningful jewellery for birthdays, anniversaries, special moments and the people you love—accompanied by our signature swans thank-you keepsake.",
    ctaLabel: "Explore Gifts",
    ctaHref: "#/shop?filter=gifts",
    image: "images/gifting-banner.jpg",
    imageAlt:
      "Open matte ivory jewellery gift box with gold heart necklace, soft blush satin ribbon, and wax-sealed envelope",
    note: "Ask us about gift-ready presentation options when confirming your order on WhatsApp.",
  },

  // =========================================================================
  // SOCIAL GALLERY (Instagram-inspired editorial grid)
  // =========================================================================
  social: {
    eyebrow: "Atelier Journal",
    headline: "Love Looks Good on You.",
    caption: "Share your everyday styling moments with us on Instagram.",
    posts: [
      {
        image: "images/brand-chandelier.jpg",
        alt: "Official Maison Amour by Rahmat chandelier identity card",
        caption: "Where every piece tells a love story.",
      },
      {
        image: "images/product-amour-heart-necklace.jpg",
        alt: "Amour Heart Necklace styled on warm travertine",
        caption: "A delicate heart pendant crafted for everyday romance.",
      },
      {
        image: "images/brand-thank-you-swans.jpg",
        alt: "Official Maison Amour by Rahmat mirrored swans thank-you card",
        caption: "We’re honoured to craft pieces for your wardrobe. Until next time.",
      },
      {
        image: "images/cat-earrings.jpg",
        alt: "Sculptural gold drop huggie earrings on cream plinth",
        caption: "Sculptural golden curves catching late-afternoon light.",
      },
      {
        image: "images/product-timeless-glow-necklace.jpg",
        alt: "Minimalist pearl drop necklace on ceramic dish",
        caption: "Luminous pearl elegance, reimagined for modern wardrobes.",
      },
      {
        image: "images/social-flatlay.jpg",
        alt: "Flat-lay of gold rings, bracelet, and blush silk pouch on ivory linen",
        caption: "Soft sunlight, warm linen, and quiet golden details.",
      },
    ],
  },

  // =========================================================================
  // EDITABLE FAQs (Do not invent fees, return windows, or guarantees)
  // =========================================================================
  faqs: [
    {
      category: "Jewellery Care",
      question: "How should I care for my Maison Amour by Rahmat jewellery?",
      answer:
        "To help preserve the warm champagne-gold finish of your pieces, store them separately in a soft dry pouch away from direct moisture, perfumes, hairsprays, and lotions. Gently wipe with a clean, dry microfibre cloth after wear. [Owner note: update with exact care instructions for your final materials.]",
    },
    {
      category: "Anti-Tarnish",
      question: "What does anti-tarnish mean for your collection?",
      answer:
        "Pieces marked as anti-tarnish in our collection are selected for a protective finish intended to help maintain their lustre with thoughtful everyday wear. Individual product pages will list exact base metals and verified finish details once confirmed. [Owner note: add verified specifications before publishing.]",
    },
    {
      category: "Shipping & Delivery",
      question: "Where do you ship and how are delivery charges calculated?",
      answer:
        "[Placeholder — replace before publishing] Shipping locations, dispatch timelines, and applicable delivery charges will be confirmed directly on WhatsApp when you place your order inquiry, until our finalized shipping policy is published.",
    },
    {
      category: "Delivery",
      question: "How long will my order take to arrive?",
      answer:
        "[Placeholder — replace before publishing] Estimated delivery timelines vary by destination across India. Exact dispatch and transit windows will be shared during order confirmation once confirmed with our courier partners.",
    },
    {
      category: "Returns & Exchanges",
      question: "What is your return and exchange policy?",
      answer:
        "[Placeholder — replace before publishing] Our official return, exchange, and damaged-item policy is being finalized. Please enter your exact eligibility criteria, timeframe, and conditions here before going live.",
    },
    {
      category: "Payment",
      question: "How do I pay for an order?",
      answer:
        "For our initial launch, orders are coordinated directly through WhatsApp so we can personally confirm piece availability, sizing, and delivery charges first. Accepted payment methods will be shared directly during confirmation. [Owner note: update once payment gateway or UPI instructions are finalized.]",
    },
    {
      category: "Ring Sizes",
      question: "How do I find my ring size?",
      answer:
        "Wrap a slim strip of paper snugly around the base of your finger, mark where it overlaps, and measure the length in millimetres against a standard Indian ring size chart. You can also message us on WhatsApp with the inner diameter of a ring you already own. [Owner note: confirm exact available sizes per ring.]",
    },
  ],

  // =========================================================================
  // POLICY DRAFTS (Clearly marked as templates — NOT official legal policies)
  // =========================================================================
  policies: {
    shipping: {
      title: "Shipping Policy",
      eyebrow: "Store Information — Draft Template",
      summary:
        "This template is a placeholder awaiting the owner’s finalized shipping zones, courier details, dispatch timelines, and delivery fee structure.",
      sections: [
        {
          heading: "1. Order Confirmation & Dispatch",
          body: "[Replace with your confirmed processing time — e.g., how many business days it takes to pack and dispatch an order after payment confirmation.]",
        },
        {
          heading: "2. Serviceable Locations",
          body: "[Replace with the regions or PIN codes across India where Maison Amour by Rahmat ships.]",
        },
        {
          heading: "3. Delivery Charges",
          body: "[Replace with your actual shipping fee structure. Until finalized, delivery charges are confirmed individually via WhatsApp before payment.]",
        },
        {
          heading: "4. Tracking & Delays",
          body: "[Replace with how tracking details are shared and how courier delays are handled.]",
        },
      ],
    },
    returns: {
      title: "Return & Exchange Policy",
      eyebrow: "Store Information — Draft Template",
      summary:
        "This template is a placeholder awaiting the owner’s finalized eligibility rules, return window, and refund/exchange process.",
      sections: [
        {
          heading: "1. Eligibility",
          body: "[Replace with your exact policy on whether returns, exchanges, or store credits are offered, and the required condition of returned jewellery.]",
        },
        {
          heading: "2. Damaged or Incorrect Items",
          body: "[Replace with your process for reporting transit damage or incorrect pieces, including any unboxing requirement and reporting window.]",
        },
        {
          heading: "3. Refund / Exchange Process",
          body: "[Replace with how approved exchanges or refunds are initiated and expected timelines.]",
        },
      ],
    },
    privacy: {
      title: "Privacy Policy",
      eyebrow: "Legal Notice — Draft Template",
      summary:
        "This page is a draft template and not an official legal policy. Please review and replace with a policy compliant with applicable Indian data protection laws before publishing.",
      sections: [
        {
          heading: "1. Information Collected",
          body: "Currently, this static storefront saves your shopping bag and wishlist only inside your own browser’s localStorage. When you choose to message Maison Amour by Rahmat on WhatsApp or email, you voluntarily share the details included in that message.",
        },
        {
          heading: "2. How Information Is Used",
          body: "[Replace with how you collect, store, and use customer contact details, shipping addresses, and order inquiries.]",
        },
        {
          heading: "3. Contact for Privacy Questions",
          body: "[Replace with your verified business email address and legal entity/proprietor contact details.]",
        },
      ],
    },
    terms: {
      title: "Terms & Conditions",
      eyebrow: "Legal Notice — Draft Template",
      summary:
        "This page is a draft template and not an official set of business terms. Please review and finalize with accurate business details before launching.",
      sections: [
        {
          heading: "1. Product Information & Pricing",
          body: "Sample prices and placeholder specifications shown during initial storefront setup are subject to owner confirmation. Final prices, product availability, and applicable charges are confirmed prior to order acceptance.",
        },
        {
          heading: "2. Orders via WhatsApp",
          body: "Clicking ‘Order on WhatsApp’ prepares an order inquiry message; it does not process a payment or constitute a confirmed sale until Maison Amour by Rahmat acknowledges availability and confirms the order.",
        },
        {
          heading: "3. Governing Law & Business Details",
          body: "[Replace with your legal business name, registered city/state in India, and applicable jurisdiction clause.]",
        },
      ],
    },
  },
};
