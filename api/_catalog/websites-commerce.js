import { buildFullWebsiteTemplate } from "./websites-factory.js";

export const COMMERCE_WEBSITES = [
  // E-COMMERCE #1 (3D)
  buildFullWebsiteTemplate({
    id: "verve-atelier-3d",
    title: "Verve Atelier (3D Storefront)",
    category: "E-Commerce",
    is3D: true,
    heroImage: "/assets/images/verve-3d.jpg",
    hasCart: true,
    gradient: "linear-gradient(135deg, #160a1e 0%, #581c87 55%, #ec4899 100%)",
    subtitle: "Complete 5-page 3D luxury fashion & accessories store",
    description:
      "A complete 5-page e-commerce storefront featuring interactive 3D product models in the hero, filterable Shop catalog, live Shopping Bag with quantity/subtotal controls, About story, and Contact page.",
    madeFor: ["Fashion & sneaker drops", "Luxury accessories stores", "DTC lifestyle brands"],
    stack: ["HTML5", "3D Projection", "Shopping Cart", "Multi-Page SPA", "Vanilla JS"],
    hint: "Drag the 3D object in the hero, browse Shop & add items to Bag, then inspect your live Bag total!",
    brand: "VERVE ATELIER",
    catalogNav: "Shop",
    navCta: "Shop Drop",
    featuredEyebrow: "SEASON 04 DROP",
    featuredTitle: "Signature pieces & interactive 3D forms",
    featuresTitle: "Built for modern conversion",
    contactTitle: "Client concierge & order support",
    contactSubtitle: "Questions about sizing, international shipping, or private styling?",
    theme: {
      bg: "#0b0612",
      surface: "#140b20",
      card: "#1b102b",
      text: "#fdf4ff",
      muted: "#c4b5fd",
      accent: "#f472b6",
      accentText: "#1a0614",
      isLight: false,
    },
    rgb: [244, 114, 182],
    shapes: ["bag", "ring", "prism"],
    hero: {
      kicker: "DROP 04 · 3D E-COMMERCE",
      headline: "Sculpted silhouettes you can inspect from every angle.",
      lead: "Explore limited-run leather goods and studio footwear with real-time 3D inspection, instant filtering, and a live shopping bag.",
      primaryBtn: "Explore Shop",
      secondaryBtn: "Open Bag",
      stats: [["24h", "Express Dispatch"], ["3D", "Interactive Preview"], ["30d", "Free Returns"]],
    },
    items: [
      { name: "Arc Tote Bag", cat: "Bags", meta: "$340", price: 340, badge: "3D EDITION", swatch: "linear-gradient(135deg,#831843,#ec4899)", desc: "Structured calfskin tote with brushed palladium clasp." },
      { name: "Halo Signet Ring", cat: "Jewelry", meta: "$190", price: 190, badge: "STERLING", swatch: "linear-gradient(135deg,#4c1d95,#a78bfa)", desc: "Hand-cast recycled 925 silver ring with satin bevel." },
      { name: "Prism Runner", cat: "Footwear", meta: "$280", price: 280, badge: "NEW", swatch: "linear-gradient(135deg,#1e1b4b,#38bdf8)", desc: "Lightweight knit upper paired with sculpted EVA sole." },
      { name: "Velvet Crossbody", cat: "Bags", meta: "$265", price: 265, swatch: "linear-gradient(135deg,#701a75,#f472b6)", desc: "Compact evening strap bag with magnetic closure." },
      { name: "Monolith Cuff", cat: "Jewelry", meta: "$210", price: 210, swatch: "linear-gradient(135deg,#312e81,#818cf8)", desc: "Faceted architectural wrist cuff in brushed titanium." },
      { name: "Studio Mule", cat: "Footwear", meta: "$230", price: 230, swatch: "linear-gradient(135deg,#881337,#fb7185)", desc: "Slip-on suede studio mule with cork footbed." },
    ],
    features: [
      { title: "Interactive 3D Hero", desc: "Rotate and switch 3D product silhouettes directly in the browser." },
      { title: "Live Shopping Bag", desc: "Add products from the catalog and adjust quantities with instant subtotal updates." },
      { title: "Category Filtering", desc: "Filter smoothly across Bags, Jewelry, and Footwear without page reloads." },
    ],
    about: {
      headline: "Crafted in small runs for tactile permanence.",
      story: "Founded by industrial pattern makers in Milan and Seoul, Verve Atelier merges architectural form with everyday durability.",
      location: "Milan · Via Solferino 18",
      pillars: [
        { title: "Small-Batch Production", desc: "Every drop is numbered and stitched in family-owned ateliers." },
        { title: "Traceable Materials", desc: "Vegetable-tanned leathers and 100% recycled precious metals." },
        { title: "Carbon-Neutral Delivery", desc: "Plastic-free linen packaging shipped globally in 48 hours." },
      ],
    },
    extraPage: {
      navLabel: "Bag",
      eyebrow: "CHECKOUT",
      title: "Your Shopping Bag",
      subtitle: "Review selected pieces, adjust quantities, and place a sample order.",
      markup: `<div class="extra-panel">
        <div id="cart-list"></div>
        <div class="cart-row"><strong>Subtotal</strong><strong id="cart-total">$0</strong></div>
        <button class="btn-main" id="checkout-btn" type="button">Complete Demo Checkout</button>
        <p class="ok-msg hidden" id="checkout-msg">Order confirmed! Your sample receipt is ready.</p>
      </div>`,
    },
  }),

  // E-COMMERCE #2 (Standard)
  buildFullWebsiteTemplate({
    id: "linen-and-clay",
    title: "Linen & Clay",
    category: "E-Commerce",
    is3D: false,
    hasCart: true,
    gradient: "linear-gradient(135deg, #f5f0e8 0%, #d6c7b2 55%, #78350f 100%)",
    subtitle: "Warm editorial homeware & apparel storefront",
    description:
      "A complete 5-page e-commerce website for ceramics, linen apparel, and home goods featuring Home, filterable Shop, Shopping Bag, About, and Contact pages.",
    madeFor: ["Homeware & ceramics brands", "Sustainable apparel stores", "Boutique gift shops"],
    stack: ["HTML5", "CSS Grid", "Shopping Cart", "Multi-Page SPA", "Vanilla JS"],
    hint: "Browse Home, filter products in Shop, add ceramics or linens to your Bag, and test checkout!",
    brand: "LINEN & CLAY",
    catalogNav: "Shop",
    navCta: "Shop Goods",
    featuredEyebrow: "CURATED OBJECTS",
    featuredTitle: "Honest materials for calm living",
    featuresTitle: "Designed for effortless browsing",
    contactTitle: "Customer care & wholesale",
    contactSubtitle: "Reach out for trade orders, gift wrapping, or care guides.",
    theme: {
      bg: "#faf7f2",
      surface: "#f2ece1",
      card: "#ffffff",
      text: "#1c1917",
      muted: "#57534e",
      accent: "#92400e",
      accentText: "#fffbeb",
      isLight: true,
    },
    hero: {
      kicker: "AUTUMN HOME COLLECTION",
      headline: "Quiet objects shaped for daily rituals.",
      lead: "Stoneware tableware, washed Belgian linen, and hand-poured botanical candles delivered straight from our workshop.",
      primaryBtn: "Browse Collection",
      secondaryBtn: "View Bag",
      visualBadge: "WORKSHOP HIGHLIGHTS",
      stats: [["100%", "Natural Fibers"], ["4.9★", "Customer Rating"], ["Free", "Shipping $120+"]],
    },
    items: [
      { name: "Speckled Pour-Over", cat: "Ceramics", meta: "$68", price: 68, badge: "HAND-THROWN", swatch: "linear-gradient(135deg,#78350f,#d97706)", desc: "Wheel-thrown stoneware dripper in warm ash glaze." },
      { name: "Washed Linen Throw", cat: "Textiles", meta: "$145", price: 145, badge: "BELGIAN", swatch: "linear-gradient(135deg,#a8a29e,#57534e)", desc: "Generously sized stone-washed flax blanket." },
      { name: "Cedar & Fig Candle", cat: "Apothecary", meta: "$42", price: 42, swatch: "linear-gradient(135deg,#451a03,#b45309)", desc: "50-hour soy and beeswax blend in reusable clay vessel." },
      { name: "Fluted Matcha Bowl", cat: "Ceramics", meta: "$54", price: 54, swatch: "linear-gradient(135deg,#3f6212,#84cc16)", desc: "Wide-spouted chawan finished in matte moss glaze." },
      { name: "Oatmeal Apron", cat: "Textiles", meta: "$78", price: 78, swatch: "linear-gradient(135deg,#78716c,#d6d3d1)", desc: "Cross-back heavy linen apron with deep utility pockets." },
      { name: "Hinoki Room Mist", cat: "Apothecary", meta: "$36", price: 36, swatch: "linear-gradient(135deg,#14532d,#22c55e)", desc: "Japanese cypress hydrosol in amber apothecary glass." },
    ],
    features: [
      { title: "Warm Editorial Palette", desc: "High-contrast stone and terracotta tones built for product clarity." },
      { title: "Instant Bag Drawer", desc: "Live cart count in the header with one-click item addition." },
      { title: "Full 5-Page Flow", desc: "Complete Home, Shop, Bag, About, and Contact sections out of the box." },
    ],
    about: {
      headline: "Slow-made essentials built to age gracefully.",
      story: "Linen & Clay collaborates with twelve independent ceramicists and textile mills to bring heirloom everyday pieces to modern homes.",
      location: "Portland · NW 13th Ave",
      pillars: [
        { title: "Artisan Partnerships", desc: "Fair-trade revenue sharing with every studio maker." },
        { title: "Plastic-Free Craft", desc: "Compostable kraft mailers and raw cotton dust bags." },
        { title: "Lifetime Mending", desc: "Free linen repair and care advice for all garments." },
      ],
    },
    extraPage: {
      navLabel: "Bag",
      eyebrow: "YOUR ORDER",
      title: "Shopping Bag",
      subtitle: "Modify item quantities or simulate checkout below.",
      markup: `<div class="extra-panel">
        <div id="cart-list"></div>
        <div class="cart-row"><strong>Order Total</strong><strong id="cart-total">$0</strong></div>
        <button class="btn-main" id="checkout-btn" type="button">Place Sample Order</button>
        <p class="ok-msg hidden" id="checkout-msg">Thank you! Sample order placed.</p>
      </div>`,
    },
  }),

  // E-COMMERCE #3 (Standard)
  buildFullWebsiteTemplate({
    id: "kanso-market",
    title: "Kanso Market",
    category: "E-Commerce",
    is3D: false,
    hasCart: true,
    gradient: "linear-gradient(135deg, #09090b 0%, #18181b 55%, #22c55e 100%)",
    subtitle: "Minimalist everyday carry & lifestyle store",
    description:
      "A high-contrast dark e-commerce storefront for everyday carry gear, backpacks, and modular desk accessories with Home, Catalog, Bag, About, and Contact pages.",
    madeFor: ["Everyday carry & travel gear", "Desk setup & stationery shops", "Modern streetwear stores"],
    stack: ["HTML5", "CSS Grid", "Shopping Cart", "Multi-Page SPA", "Vanilla JS"],
    hint: "Filter across Packs, Desk, and Drinkware, and manage quantities inside the Bag page.",
    brand: "KANSO MARKET",
    catalogNav: "Catalog",
    navCta: "Shop Gear",
    featuredEyebrow: "ESSENTIAL CARRY",
    featuredTitle: "Modular gear built for transit",
    featuresTitle: "Storefront highlights",
    contactTitle: "Support & warranty claims",
    contactSubtitle: "Every Kanso pack carries a 5-year hardware guarantee.",
    theme: {
      bg: "#09090b",
      surface: "#111114",
      card: "#18181c",
      text: "#fafafa",
      muted: "#a1a1aa",
      accent: "#4ade80",
      accentText: "#052e16",
      isLight: false,
    },
    hero: {
      kicker: "EVERYDAY CARRY SYSTEM",
      headline: "Pack lighter. Move without friction.",
      lead: "Weatherproof Cordura packs, titanium flasks, and magnetic desk organizers engineered for daily commute and global travel.",
      primaryBtn: "Shop Catalog",
      secondaryBtn: "Open Bag",
      visualBadge: "BESTSELLERS IN STOCK",
      stats: [["1000D", "Ballistic Nylon"], ["5 Yr", "Warranty"], ["72h", "Global Express"]],
    },
    items: [
      { name: "Transit Rolltop 24L", cat: "Packs", meta: "$215", price: 215, badge: "WATERPROOF", swatch: "linear-gradient(135deg,#052e16,#22c55e)", desc: "Seam-sealed commuter backpack with suspended 16-inch laptop sleeve." },
      { name: "MagTray Desk Valet", cat: "Desk", meta: "$64", price: 64, swatch: "linear-gradient(135deg,#27272a,#52525b)", desc: "Anodized aluminum tray with felt inlay and cable routing." },
      { name: "Titan Vacuum 500ml", cat: "Drinkware", meta: "$48", price: 48, swatch: "linear-gradient(135deg,#0f172a,#38bdf8)", desc: "Ultralight double-wall titanium bottle keeping drinks cold 24h." },
      { name: "Field Sling 4L", cat: "Packs", meta: "$110", price: 110, swatch: "linear-gradient(135deg,#14532d,#4ade80)", desc: "Quick-release Fidlock crossbody sling for camera or tablet." },
    ],
    features: [
      { title: "Fast Category Filter", desc: "Switch cleanly between Packs, Desk, and Drinkware." },
      { title: "Interactive Bag Totals", desc: "Real-time item count and subtotal calculator." },
      { title: "Complete 5-Page Structure", desc: "Ready to connect to Stripe or Shopify Storefront API." },
    ],
    about: {
      headline: "Utility stripped of unnecessary weight.",
      story: "Kanso Market designs functional carry objects tested across rainy bike commutes and long-haul flights.",
      location: "Tokyo · Shibuya-ku",
      pillars: [
        { title: "Fidlock & YKK Hardware", desc: "Field-proven magnetic buckles and AquaGuard zippers." },
        { title: "Modular Inserts", desc: "Every pouch snaps cleanly across our entire bag lineup." },
        { title: "Repair First", desc: "Replacement buckles and straps stocked for every generation." },
      ],
    },
    extraPage: {
      navLabel: "Bag",
      eyebrow: "BAG & CHECKOUT",
      title: "Your Gear Bag",
      subtitle: "Verify quantities and complete your sample order.",
      markup: `<div class="extra-panel">
        <div id="cart-list"></div>
        <div class="cart-row"><strong>Total</strong><strong id="cart-total">$0</strong></div>
        <button class="btn-main" id="checkout-btn" type="button">Checkout Now</button>
        <p class="ok-msg hidden" id="checkout-msg">Confirmed! Dispatch notification queued.</p>
      </div>`,
    },
  }),

  // ELECTRONICS #1 (3D)
  buildFullWebsiteTemplate({
    id: "volt-audio-3d",
    title: "Volt Audio (3D Hardware)",
    category: "Electronics",
    is3D: true,
    heroImage: "/assets/images/volt-audio-3d.jpg",
    hasCart: true,
    gradient: "linear-gradient(135deg, #020617 0%, #0f172a 45%, #38bdf8 100%)",
    subtitle: "Complete 5-page 3D acoustic hardware & electronics store",
    description:
      "A complete 5-page electronics website featuring interactive 3D speaker/headphone geometry, product catalog with cart, live 3D Acoustic Lab, About, and Support pages.",
    madeFor: ["Audio & speaker brands", "Consumer electronics launches", "Hardware startups"],
    stack: ["HTML5", "3D Projection", "Shopping Cart", "Multi-Page SPA", "Vanilla JS"],
    hint: "Rotate the 3D acoustic enclosure in the hero, switch models in the Hardware tab, or add gear to your Bag.",
    brand: "VOLT AUDIO",
    catalogNav: "Hardware",
    navCta: "Buy Volt",
    featuredEyebrow: "ACOUSTIC LINEUP",
    featuredTitle: "Precision drivers with interactive 3D modeling",
    featuresTitle: "Acoustic engineering",
    contactTitle: "Technical support & dealers",
    contactSubtitle: "Firmware updates, studio calibration, and warranty registration.",
    theme: {
      bg: "#030712",
      surface: "#0b1120",
      card: "#111827",
      text: "#f8fafc",
      muted: "#94a3b8",
      accent: "#38bdf8",
      accentText: "#082f49",
      isLight: false,
    },
    rgb: [56, 189, 248],
    shapes: ["speaker", "ring", "prism"],
    hero: {
      kicker: "REFERENCE SERIES · 3D AUDIO",
      headline: "Studio-grade clarity sculpted in machined aluminum.",
      lead: "Inspect our wireless reference monitors and planar headphones in interactive 3D, compare drivers, and order direct.",
      primaryBtn: "Browse Hardware",
      secondaryBtn: "Open Bag",
      stats: [["24-bit", "Lossless DAC"], ["40h", "Battery Life"], ["3D", "Chassis View"]],
    },
    items: [
      { name: "Volt One Monitor", cat: "Speakers", meta: "$599", price: 599, badge: "3D VIEW", swatch: "linear-gradient(135deg,#0c4a6e,#38bdf8)", desc: "Tri-amped wireless studio monitor with room correction." },
      { name: "Volt Planar Cans", cat: "Headphones", meta: "$449", price: 449, badge: "ANC PRO", swatch: "linear-gradient(135deg,#1e1b4b,#6366f1)", desc: "Open-back planar magnetic headphones with USB-C lossless mode." },
      { name: "Volt Hub DAC", cat: "Accessories", meta: "$189", price: 189, swatch: "linear-gradient(135deg,#1e293b,#64748b)", desc: "Desktop balanced headphone amp with rotary volume wheel." },
      { name: "Volt Sub Mini", cat: "Speakers", meta: "$399", price: 399, swatch: "linear-gradient(135deg,#0f172a,#0284c7)", desc: "Force-canceling dual-woofer sub reaching 24Hz cleanly." },
    ],
    features: [
      { title: "3D Enclosure Preview", desc: "Orbit speaker and transducer shapes directly inside the hero." },
      { title: "Instant Cart & Pricing", desc: "Add hardware units and inspect real-time bag totals." },
      { title: "Complete Electronics Flow", desc: "Includes Hardware catalog, Checkout bag, Brand story, and Support." },
    ],
    about: {
      headline: "Acoustic truth without coloration.",
      story: "Volt Audio brings mastering-room transducer accuracy into compact wireless aluminum enclosures.",
      location: "Berlin · Kreuzberg Lab",
      pillars: [
        { title: "CNC Unibody", desc: "Zero resonance milled 6061 aluminum cabinets." },
        { title: "Modular Batteries", desc: "User-replaceable cells rated for 1,500+ cycles." },
        { title: "Open Firmware", desc: "10-band parametric EQ configurable over USB-C." },
      ],
    },
    extraPage: {
      navLabel: "Bag",
      eyebrow: "DIRECT STORE",
      title: "Hardware Bag & 3D Check",
      subtitle: "Review your audio gear or test chassis geometry side-by-side.",
      markup: `<div class="lab-grid">
        <div class="extra-panel">
          <div id="cart-list"></div>
          <div class="cart-row"><strong>Total</strong><strong id="cart-total">$0</strong></div>
          <button class="btn-main" id="checkout-btn" type="button">Order Hardware</button>
          <p class="ok-msg hidden" id="checkout-msg">Hardware order queued for dispatch!</p>
        </div>
        <div class="lab-box">
          <canvas id="extra-3d"></canvas>
        </div>
      </div>`,
    },
  }),

  // ELECTRONICS #2 (Standard)
  buildFullWebsiteTemplate({
    id: "apex-circuit",
    title: "Apex Circuit",
    category: "Electronics",
    is3D: false,
    hasCart: false,
    gradient: "linear-gradient(135deg, #f8fafc 0%, #cbd5e1 55%, #2563eb 100%)",
    subtitle: "Crisp light-mode laptops & workstations storefront",
    description:
      "A complete 5-page consumer electronics website for modular laptops, displays, and mechanical keyboards with Home, Lineup, Interactive Spec Comparator, About, and Support pages.",
    madeFor: ["Laptop & PC hardware brands", "Developer peripherals", "Tech comparison storefronts"],
    stack: ["HTML5", "CSS Grid", "Spec Comparator", "Multi-Page SPA", "Vanilla JS"],
    hint: "Open the 'Compare' tab to compare Apex Pro 16 and Apex Air 14 specs side-by-side!",
    brand: "APEX CIRCUIT",
    catalogNav: "Lineup",
    navCta: "Compare Specs",
    featuredEyebrow: "SERIES 05 WORKSTATIONS",
    featuredTitle: "Engineered for sustained compile loads",
    featuresTitle: "Hardware standards",
    contactTitle: "Enterprise & education sales",
    contactSubtitle: "Volume workstation quotes and developer fleet support.",
    theme: {
      bg: "#f8fafc",
      surface: "#ffffff",
      card: "#f1f5f9",
      text: "#0f172a",
      muted: "#475569",
      accent: "#2563eb",
      accentText: "#ffffff",
      isLight: true,
    },
    hero: {
      kicker: "WORKSTATION SERIES 05",
      headline: "Quiet thermals. All-day battery. Zero lock-in.",
      lead: "Modular laptops, 5K matte displays, and low-profile mechanical keyboards with socketed RAM and Linux-first firmware.",
      primaryBtn: "Explore Lineup",
      secondaryBtn: "Compare Models",
      visualBadge: "BENCHMARK LEADERS",
      stats: [["18 hrs", "Real Battery"], ["64 GB", "Socketed RAM"], ["5K", "Matte Display"]],
    },
    items: [
      { name: "Apex Pro 16", cat: "Laptops", meta: "$1,899", badge: "FLAGSHIP", swatch: "linear-gradient(135deg,#1e3a8a,#3b82f6)", desc: "16-inch 120Hz matte workstation with dual NVMe slots." },
      { name: "Apex Air 14", cat: "Laptops", meta: "$1,249", swatch: "linear-gradient(135deg,#334155,#64748b)", desc: "1.15 kg magnesium ultrabook built for travel." },
      { name: "Apex Studio 5K", cat: "Displays", meta: "$999", swatch: "linear-gradient(135deg,#0f172a,#2563eb)", desc: "27-inch nano-etched IPS panel with 96W Thunderbolt hub." },
      { name: "Tactile Key 75", cat: "Peripherals", meta: "$179", swatch: "linear-gradient(135deg,#475569,#94a3b8)", desc: "CNC gasket-mount mechanical keyboard with QMK/VIA." },
    ],
    features: [
      { title: "Side-by-Side Spec Compare", desc: "Interactive comparator page switching between flagship and ultrabook specs." },
      { title: "Clean Light Layout", desc: "Crisp high-contrast slate typography built for technical buyers." },
      { title: "5 Complete Pages", desc: "Includes Home, Lineup, Compare, About, and Support inquiry." },
    ],
    about: {
      headline: "Hardware you can open with one screwdriver.",
      story: "Apex Circuit builds long-life workstations where batteries, SSDs, ports, and keyboards are modular and user-serviceable.",
      location: "Austin · East Cesar Chavez",
      pillars: [
        { title: "5-Year Spare Parts", desc: "Every motherboard, fan, and display module stocked directly." },
        { title: "Open BIOS", desc: "Coreboot-ready firmware with zero telemetry." },
        { title: "Recycled Alloy", desc: "90% post-consumer recycled magnesium and aluminum." },
      ],
    },
    extraPage: {
      navLabel: "Compare",
      eyebrow: "SPECIFICATION MATRIX",
      title: "Compare Apex Workstations",
      subtitle: "Toggle configurations to compare weight, memory, and battery life.",
      markup: `<div class="extra-panel">
        <div class="filter-row" id="cmp-btns">
          <button class="active" data-m="pro" type="button">Apex Pro 16 vs Air 14</button>
          <button data-m="display" type="button">Pro 16 + Studio 5K Bundle</button>
        </div>
        <div id="cmp-table" style="display:grid;gap:10px;"></div>
      </div>`,
      js: `const cmpData = {
        pro: [["CPU", "14-Core Ryzen AI", "10-Core Ultrabook"], ["Memory", "Up to 64 GB DDR5", "Up to 32 GB DDR5"], ["Battery", "99 Wh (18 hrs)", "72 Wh (16 hrs)"], ["Price", "$1,899", "$1,249"]],
        display: [["Bundle", "Pro 16 + Studio 5K", "Air 14 + Studio 5K"], ["Resolution", "3200x2000 + 5120x2880", "2560x1600 + 5120x2880"], ["Docking", "96W Single Cable", "96W Single Cable"], ["Bundle Price", "$2,699", "$2,099"]]
      };
      const tbl = document.getElementById("cmp-table");
      function drawCmp(k) {
        tbl.innerHTML = cmpData[k].map(([l, a, b]) => \`<div class="cart-row"><strong>\${l}</strong><span>\${a}</span><span>\${b}</span></div>\`).join("");
      }
      document.querySelectorAll("#cmp-btns button").forEach((b) => b.addEventListener("click", () => {
        document.querySelectorAll("#cmp-btns button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active"); drawCmp(b.dataset.m);
      }));
      drawCmp("pro");`,
    },
  }),
];
