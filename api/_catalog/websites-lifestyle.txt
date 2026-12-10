import { buildFullWebsiteTemplate } from "./websites-factory.js";

export const LIFESTYLE_WEBSITES = [
  // FOOD DELIVERY #1 (3D)
  buildFullWebsiteTemplate({
    id: "crave-kitchen-3d",
    title: "Crave Kitchen (3D Delivery)",
    category: "Food Delivery",
    is3D: true,
    heroImage: "/assets/images/crave-bowl.jpg",
    hasCart: true,
    gradient: "linear-gradient(135deg, #270e07 0%, #c2410c 55%, #fbbf24 100%)",
    subtitle: "Complete 5-page 3D chef-crafted food delivery website",
    description:
      "A complete 5-page food delivery website featuring an interactive 3D bowl & dish showcase in the hero, filterable Menu, live Bag & Order Tracker, Story, and Contact pages.",
    madeFor: ["Cloud kitchens & restaurants", "Meal prep & bowl delivery", "Hospitality & catering brands"],
    stack: ["HTML5", "3D Projection", "Order Bag", "Multi-Page SPA", "Vanilla JS"],
    hint: "Drag the 3D dish geometry in the hero, filter the Menu, add dishes to your Bag, and place a sample order!",
    brand: "CRAVE KITCHEN",
    catalogNav: "Menu",
    navCta: "Order Now",
    featuredEyebrow: "HOT OUT OF THE WOK",
    featuredTitle: "Chef-plated bowls & interactive 3D presentation",
    featuresTitle: "Fast from kitchen to door",
    contactTitle: "Catering & delivery support",
    contactSubtitle: "Office lunches, allergies, or live order help within 5 minutes.",
    theme: {
      bg: "#140905",
      surface: "#1f0f09",
      card: "#2a150d",
      text: "#fff7ed",
      muted: "#fdba74",
      accent: "#f97316",
      accentText: "#1c0a04",
      isLight: false,
    },
    rgb: [249, 115, 22],
    shapes: ["bowl", "dome", "ring"],
    hero: {
      kicker: "3D CHEF DELIVERY · 22 MIN AVG",
      headline: "Fire-roasted bowls delivered piping hot in 22 minutes.",
      lead: "Browse our seasonal chef menu, inspect signature bowl plating in 3D, customize your bag, and track kitchen prep live.",
      primaryBtn: "Browse Menu",
      secondaryBtn: "View Bag & Order",
      stats: [["22 min", "Avg Delivery"], ["4.9★", "12k+ Reviews"], ["100%", "Fresh Prep"]],
    },
    items: [
      { name: "Charred Miso Salmon Bowl", cat: "Bowls", meta: "$18", price: 18, badge: "BESTSELLER", swatch: "linear-gradient(135deg,#9a3412,#fb923c)", desc: "Glazed Atlantic salmon over forbidden rice, edamame, and sesame crunch." },
      { name: "Truffle Brioche Smash", cat: "Burgers", meta: "$16", price: 16, badge: "HOT", swatch: "linear-gradient(135deg,#78350f,#f59e0b)", desc: "Double dry-aged patty, aged gruyere, and black garlic aioli." },
      { name: "Crispy Tofu Katsu", cat: "Vegan", meta: "$15", price: 15, swatch: "linear-gradient(135deg,#14532d,#4ade80)", desc: "Panko-crusted organic tofu with golden curry and pickled daikon." },
      { name: "Yuzu Matcha Fizz", cat: "Drinks", meta: "$7", price: 7, swatch: "linear-gradient(135deg,#3f6212,#bef264)", desc: "Cold-whisked ceremonial matcha layered over sparkling yuzu tonic." },
    ],
    features: [
      { title: "Interactive 3D Dish View", desc: "Inspect 3D bowl and dome models directly inside the hero stage." },
      { title: "One-Tap Menu Ordering", desc: "Filter by Bowls, Burgers, Vegan, or Drinks and add to Bag." },
      { title: "Live Bag & Total", desc: "Update meal quantities and trigger an instant order confirmation." },
    ],
    about: {
      headline: "Real fire, local farms, zero soggy boxes.",
      story: "Crave Kitchen operates neighborhood micro-kitchens using vented bamboo packaging so crispy dishes stay crisp at your door.",
      location: "Chicago · Fulton Market",
      pillars: [
        { title: "Zero-Plastic Containers", desc: "100% compostable sugarcane and vented bamboo packaging." },
        { title: "22-Minute Radius", desc: "Electric bike couriers keep every route fast and hot." },
        { title: "Transparent Nutrition", desc: "Full macro and allergen breakdown on every plate." },
      ],
    },
    extraPage: {
      navLabel: "Order Bag",
      eyebrow: "LIVE ORDER",
      title: "Your Meal Bag & Kitchen Status",
      subtitle: "Adjust portions and submit to start the live kitchen prep tracker.",
      markup: `<div class="extra-panel">
        <div id="cart-list"></div>
        <div class="cart-row"><strong>Order Total</strong><strong id="cart-total">$0</strong></div>
        <button class="btn-main" id="checkout-btn" type="button">Send Order to Kitchen</button>
        <p class="ok-msg hidden" id="checkout-msg">Order #4092 fired on the grill! Estimated arrival: 21 mins.</p>
      </div>`,
    },
  }),

  // FOOD DELIVERY #2 (Standard)
  buildFullWebsiteTemplate({
    id: "harvest-dash",
    title: "Harvest Dash",
    category: "Food Delivery",
    is3D: false,
    hasCart: true,
    gradient: "linear-gradient(135deg, #ecfdf5 0%, #6ee7b7 50%, #047857 100%)",
    subtitle: "Fresh organic meal & grocery delivery website",
    description:
      "A complete 5-page farm-to-door food delivery website with Home, Weekly Menu with dietary filters, Shopping Bag, Sourcing Story, and Contact pages.",
    madeFor: ["Healthy meal-kit services", "Organic grocery delivery", "Salad & smoothie chains"],
    stack: ["HTML5", "CSS Grid", "Order Bag", "Multi-Page SPA", "Vanilla JS"],
    hint: "Filter the Weekly Menu across Salads, Wraps, and Smoothies, and build your delivery box in Bag!",
    brand: "HARVEST DASH",
    catalogNav: "Weekly Menu",
    navCta: "Start Box",
    featuredEyebrow: "PICKED THIS MORNING",
    featuredTitle: "Seasonal greens, grain bowls & cold-pressed blends",
    featuresTitle: "Why members order weekly",
    contactTitle: "Delivery zones & dietary help",
    contactSubtitle: "Pause anytime, swap ingredients, or schedule office drops.",
    theme: {
      bg: "#f6fbf8",
      surface: "#ffffff",
      card: "#ebf5ef",
      text: "#06281c",
      muted: "#3f6255",
      accent: "#059669",
      accentText: "#ffffff",
      isLight: true,
    },
    hero: {
      kicker: "FARM TO DOOR · SAME DAY",
      headline: "Crisp harvest meals delivered before dinner.",
      lead: "Locally sourced salads, warm grain bowls, and cold-pressed juices prepared fresh each morning with zero seed oils.",
      primaryBtn: "See Weekly Menu",
      secondaryBtn: "Open Delivery Bag",
      visualBadge: "HARVESTED TODAY",
      stats: [["35 km", "Farm Radius"], ["0", "Seed Oils"], ["60 min", "Scheduled Drop"]],
    },
    items: [
      { name: "Mediterranean Falafel Bowl", cat: "Salads", meta: "$14", price: 14, badge: "HIGH PROTEIN", swatch: "linear-gradient(135deg,#065f46,#34d399)", desc: "Herb-baked falafel, cucumber tabbouleh, and lemon tahini." },
      { name: "Avocado Pesto Wrap", cat: "Wraps", meta: "$12", price: 12, swatch: "linear-gradient(135deg,#15803d,#86efac)", desc: "Sprouted grain wrap with roasted chicken, arugula, and basil pesto." },
      { name: "Emerald Ginger Press", cat: "Smoothies", meta: "$9", price: 9, swatch: "linear-gradient(135deg,#047857,#a7f3d0)", desc: "Kale, green apple, fresh ginger root, and lemon." },
      { name: "Roasted Squash Harvest", cat: "Salads", meta: "$15", price: 15, swatch: "linear-gradient(135deg,#b45309,#fbbf24)", desc: "Honey-roasted delicata squash, wild rice, and toasted pepitas." },
    ],
    features: [
      { title: "Dietary Category Pills", desc: "Browse Salads, Wraps, and Smoothies effortlessly." },
      { title: "Flexible Bag Builder", desc: "Add single lunches or build a 5-day fridge restock." },
      { title: "Bright Daylight Design", desc: "Fresh botanical greens and legible cards built for appetite." },
    ],
    about: {
      headline: "Grown within 35 kilometers of your table.",
      story: "Harvest Dash partners with 18 family orchards and hydroponic greenhouses to cut food transit time from days to hours.",
      location: "Seattle · Ballard Commons",
      pillars: [
        { title: "Morning Harvest", desc: "Greens washed and spun the same day they ship." },
        { title: "Returnable Glass Jars", desc: "Leave empty smoothie bottles out for sanitization and reuse." },
        { title: "Fair Farm Pricing", desc: "Direct seasonal contracts guaranteeing farmer margins." },
      ],
    },
    extraPage: {
      navLabel: "Delivery Bag",
      eyebrow: "WEEKLY BOX",
      title: "Your Harvest Delivery Bag",
      subtitle: "Review meals and schedule your courier drop.",
      markup: `<div class="extra-panel">
        <div id="cart-list"></div>
        <div class="cart-row"><strong>Box Subtotal</strong><strong id="cart-total">$0</strong></div>
        <button class="btn-main" id="checkout-btn" type="button">Schedule Delivery</button>
        <p class="ok-msg hidden" id="checkout-msg">Delivery scheduled! Courier window: 5:30 PM – 6:15 PM.</p>
      </div>`,
    },
  }),

  // PORTFOLIO #2 (3D)
  buildFullWebsiteTemplate({
    id: "prism-kinetic-3d",
    title: "Prism Kinetic (3D Portfolio)",
    category: "Portfolio",
    is3D: true,
    hasCart: false,
    gradient: "linear-gradient(135deg, #090514 0%, #4c1d95 55%, #c084fc 100%)",
    subtitle: "Complete 5-page 3D creative director & motion portfolio",
    description:
      "A complete 5-page creative portfolio with an interactive 3D crystalline sculpture in the hero, filterable Case Studies, 3D Experiments Lab, About bio, and Contact page.",
    madeFor: ["Creative directors & 3D artists", "Motion design studios", "Interactive developers"],
    stack: ["HTML5", "3D Projection", "Case Studies", "Multi-Page SPA", "Vanilla JS"],
    hint: "Drag the 3D crystal sculpture in the hero and switch 3D render modes in the '3D Lab' tab!",
    brand: "PRISM KINETIC",
    catalogNav: "Projects",
    navCta: "Hire Studio",
    featuredEyebrow: "SELECTED DIRECTIONS",
    featuredTitle: "Brand worlds & real-time 3D installations",
    featuresTitle: "Creative capabilities",
    contactTitle: "Book a 2026 sprint",
    contactSubtitle: "Available for brand refreshes, launch films, and interactive 3D builds.",
    theme: {
      bg: "#07040e",
      surface: "#110a1f",
      card: "#190f2e",
      text: "#faf5ff",
      muted: "#c4b5fd",
      accent: "#c084fc",
      accentText: "#1a0730",
      isLight: false,
    },
    rgb: [192, 132, 252],
    shapes: ["prism", "dome", "ring"],
    hero: {
      kicker: "CREATIVE DIRECTION · 3D MOTION",
      headline: "Visual systems that bend light and hold attention.",
      lead: "Portfolio of Elena Vance — designing interactive 3D launches, kinetic identities, and real-time browser experiences.",
      primaryBtn: "View Projects",
      secondaryBtn: "Open 3D Lab",
      stats: [["34", "Global Launches"], ["11", "FWA / Awwwards"], ["3D", "WebGL & Canvas"]],
    },
    items: [
      { name: "Luminal Synth OS", cat: "3D Motion", meta: "2026", badge: "3D HERO", swatch: "linear-gradient(135deg,#581c87,#c084fc)", desc: "Interactive 3D modular synthesizer launch site with spatial controls." },
      { name: "Kinetix Type Foundry", cat: "Identity", meta: "2025", swatch: "linear-gradient(135deg,#312e81,#818cf8)", desc: "Variable font specimen playground and editorial showcase." },
      { name: "Solstice Biennial", cat: "Exhibition", meta: "2025", swatch: "linear-gradient(135deg,#701a75,#f472b6)", desc: "Multi-room digital archive for an international light art festival." },
      { name: "Vortex Audio Engine", cat: "3D Motion", meta: "2026", swatch: "linear-gradient(135deg,#1e1b4b,#38bdf8)", desc: "Real-time acoustic wave sculpture and product microsite." },
    ],
    features: [
      { title: "3D Sculpture Stage", desc: "Real-time crystalline and polyhedral geometry controllable by drag." },
      { title: "Interactive 3D Lab", desc: "Dedicated page to switch shapes and shaded vs wireframe modes." },
      { title: "Case Study Inspector", desc: "Click any project to expand scope, year, and creative brief." },
    ],
    about: {
      headline: "Ten years bridging graphic craft and graphics shaders.",
      story: "Elena Vance leads Prism Kinetic, collaborating with AI startups, music labels, and cultural institutions worldwide.",
      location: "London · Shoreditch",
      pillars: [
        { title: "Art Direction", desc: "Distinctive palettes, typography, and pacing free of generic templates." },
        { title: "Custom 3D Pipelines", desc: "Procedural geometry running smoothly on mobile and desktop." },
        { title: "Production Hand-off", desc: "Clean React, Next.js, and Vanilla JS codebases." },
      ],
    },
    extraPage: {
      navLabel: "3D Lab",
      eyebrow: "EXPERIMENT PLAYGROUND",
      title: "Interactive 3D Geometry Lab",
      subtitle: "Switch between 3D forms and shaded/wireframe render modes.",
      markup: `<div class="lab-grid">
        <div class="lab-box"><canvas id="extra-3d"></canvas></div>
        <div class="extra-panel">
          <div>
            <p class="eyebrow">3D FORM</p>
            <div class="filter-row">
              <button class="active" data-shape="prism" type="button">Crystal</button>
              <button data-shape="dome" type="button">Geodesic</button>
              <button data-shape="ring" type="button">Torus</button>
            </div>
          </div>
          <div>
            <p class="eyebrow">RENDER</p>
            <div class="filter-row">
              <button class="active" data-mode="shaded" type="button">Shaded</button>
              <button data-mode="wire" type="button">Wireframe</button>
            </div>
          </div>
        </div>
      </div>`,
    },
  }),

  // PORTFOLIO #3 (Standard)
  buildFullWebsiteTemplate({
    id: "kuroda-studio",
    title: "Kuroda Studio",
    category: "Portfolio",
    is3D: false,
    hasCart: false,
    gradient: "linear-gradient(135deg, #f4f4f5 0%, #d4d4d8 55%, #18181b 100%)",
    subtitle: "Clean Swiss-grid editorial design portfolio",
    description:
      "A complete 5-page design portfolio in Swiss editorial style featuring Home, Selected Work with case-study inspector, Services, About, and Contact pages.",
    madeFor: ["Product & UX designers", "Branding & type studios", "Architecture & editorial agencies"],
    stack: ["HTML5", "Swiss Grid", "Case Studies", "Multi-Page SPA", "Vanilla JS"],
    hint: "Filter Selected Work by Branding, Product, or Editorial, and inspect services & pricing!",
    brand: "KURODA STUDIO",
    catalogNav: "Work",
    navCta: "Book Call",
    featuredEyebrow: "SELECTED WORK 2024–2026",
    featuredTitle: "Clarity through disciplined typography & grid",
    featuresTitle: "Practice pillars",
    contactTitle: "New commissions & advisory",
    contactSubtitle: "Accepting two client engagements per quarter.",
    theme: {
      bg: "#f4f4f5",
      surface: "#ffffff",
      card: "#e4e4e7",
      text: "#09090b",
      muted: "#52525b",
      accent: "#09090b",
      accentText: "#ffffff",
      isLight: true,
    },
    hero: {
      kicker: "INDEPENDENT DESIGN PRACTICE",
      headline: "Quiet interfaces and enduring brand systems.",
      lead: "Kenji Kuroda partners with founders to craft calm, high-trust software products, editorial sites, and visual identities.",
      primaryBtn: "Explore Work",
      secondaryBtn: "View Services",
      visualBadge: "RECENT COMMISSIONS",
      stats: [["9 yrs", "Experience"], ["40+", "Products Shipped"], ["2 wks", "Audit Turnaround"]],
    },
    items: [
      { name: "Monolith Banking", cat: "Product", meta: "Fintech", badge: "DESIGN SYSTEM", swatch: "linear-gradient(135deg,#18181b,#52525b)", desc: "End-to-end mobile treasury app and 140-component token library." },
      { name: "Sora Press", cat: "Editorial", meta: "Publishing", swatch: "linear-gradient(135deg,#27272a,#71717a)", desc: "Digital monograph archive and reader experience for Tokyo art books." },
      { name: "Forma Robotics", cat: "Branding", meta: "Hardware", swatch: "linear-gradient(135deg,#09090b,#3f3f46)", desc: "Visual identity, technical typography, and launch website." },
      { name: "Velo Notes", cat: "Product", meta: "SaaS", swatch: "linear-gradient(135deg,#3f3f46,#a1a1aa)", desc: "Keyboard-first markdown workspace designed for speed." },
    ],
    features: [
      { title: "Swiss Editorial Balance", desc: "Generous spacing and crisp neutral contrast for portfolio work." },
      { title: "Interactive Services Tab", desc: "Transparent sprint packages with timeline details." },
      { title: "5-Page Completeness", desc: "Home, Work, Services, About, and Contact ready to personalize." },
    ],
    about: {
      headline: "Good design feels inevitable, never loud.",
      story: "After leading product design at two Series B software companies, Kenji opened Kuroda Studio to work hands-on with early teams.",
      location: "Kyoto & Remote",
      pillars: [
        { title: "Design + Code", desc: "Deliverables ship as production-ready HTML/CSS and React." },
        { title: "Async Clarity", desc: "Weekly recorded walkthroughs and crisp written specs." },
        { title: "Long-Term Craft", desc: "Systems structured so your team can scale them effortlessly." },
      ],
    },
    extraPage: {
      navLabel: "Services",
      eyebrow: "ENGAGEMENTS",
      title: "Studio Services & Retainers",
      subtitle: "Choose the sprint format that matches your stage.",
      markup: `<div class="cards-3">
        <div class="feat-card"><span class="num">SPRINT 01</span><h3>Brand &amp; Launch Site</h3><p>2–3 weeks · Identity, typography, and responsive multi-page build.</p></div>
        <div class="feat-card"><span class="num">SPRINT 02</span><h3>Product UX Overhaul</h3><p>4 weeks · Core onboarding, dashboard flows, and design tokens.</p></div>
        <div class="feat-card"><span class="num">SPRINT 03</span><h3>Design Partner</h3><p>Monthly · Ongoing product and web iteration alongside engineering.</p></div>
      </div>`,
    },
  }),

  // MULTIPURPOSE #1 (3D)
  buildFullWebsiteTemplate({
    id: "nexus-core-3d",
    title: "Nexus Core (3D Multipurpose)",
    category: "Multipurpose",
    is3D: true,
    hasCart: false,
    gradient: "linear-gradient(135deg, #06111c 0%, #0f4c5c 55%, #2dd4bf 100%)",
    subtitle: "Complete 5-page 3D SaaS, AI & agency multipurpose site",
    description:
      "A versatile 5-page multipurpose website featuring an interactive 3D geodesic globe in the hero, filterable Solutions, live 3D Architecture Sandbox, About, and Contact pages.",
    madeFor: ["AI & cloud SaaS startups", "Consulting & tech agencies", "Multipurpose corporate launches"],
    stack: ["HTML5", "3D Globe", "Interactive Pricing", "Multi-Page SPA", "Vanilla JS"],
    hint: "Drag the 3D geodesic globe in the hero and explore Solutions or the interactive Architecture Lab!",
    brand: "NEXUS CORE",
    catalogNav: "Solutions",
    navCta: "Deploy Now",
    featuredEyebrow: "PLATFORM MODULES",
    featuredTitle: "One modular foundation for any digital business",
    featuresTitle: "Built to adapt to any industry",
    contactTitle: "Talk with our solutions team",
    contactSubtitle: "Custom enterprise deployments, partnerships, and demos.",
    theme: {
      bg: "#040b11",
      surface: "#091521",
      card: "#0f2030",
      text: "#f0fdfa",
      muted: "#99f6e4",
      accent: "#2dd4bf",
      accentText: "#042f2e",
      isLight: false,
    },
    rgb: [45, 212, 191],
    shapes: ["globe", "prism", "ring"],
    hero: {
      kicker: "MULTIPURPOSE 3D PLATFORM",
      headline: "Launch SaaS, agency, or product sites from one 3D core.",
      lead: "A complete multi-page architecture combining an interactive 3D global mesh, modular solution cards, and conversion-ready flows.",
      primaryBtn: "Explore Solutions",
      secondaryBtn: "3D Architecture",
      stats: [["34", "Edge Regions"], ["99.99%", "Reliability"], ["3D", "Live Topology"]],
    },
    items: [
      { name: "Edge Compute Mesh", cat: "Cloud", meta: "SaaS", badge: "3D NODE", swatch: "linear-gradient(135deg,#0f766e,#2dd4bf)", desc: "Low-latency serverless routing across 34 global points of presence." },
      { name: "Agency Operations Kit", cat: "Agency", meta: "Services", swatch: "linear-gradient(135deg,#1e3a8a,#38bdf8)", desc: "Client portal, deliverables tracker, and scope estimator." },
      { name: "AI Agent Pipelines", cat: "AI", meta: "Automation", swatch: "linear-gradient(135deg,#312e81,#818cf8)", desc: "Composable workflow orchestration with real-time observability." },
      { name: "Commerce Analytics", cat: "Cloud", meta: "Data", swatch: "linear-gradient(135deg,#064e3b,#34d399)", desc: "Unified revenue, retention, and cohort reporting." },
    ],
    features: [
      { title: "Interactive 3D Globe", desc: "Drag and switch 3D topology forms right in the browser." },
      { title: "Multi-Industry Ready", desc: "Swap copy for SaaS, consulting, fintech, or AI tools in minutes." },
      { title: "Complete 5-Page Routing", desc: "Home, Solutions, 3D Architecture, About, and Contact included." },
    ],
    about: {
      headline: "Flexible structure without sacrificing visual craft.",
      story: "Nexus Core is engineered so teams can ship an impressive, high-converting multi-page site in an afternoon.",
      location: "San Francisco & Zurich",
      pillars: [
        { title: "Zero External Deps", desc: "Self-contained HTML, CSS, and JS that works anywhere." },
        { title: "Accessible Controls", desc: "Semantic buttons, high contrast, and keyboard navigation." },
        { title: "Instant Customization", desc: "Single CSS variable block controls the entire theme." },
      ],
    },
    extraPage: {
      navLabel: "3D Architecture",
      eyebrow: "SYSTEM TOPOLOGY",
      title: "Interactive 3D Topology Explorer",
      subtitle: "Rotate the global mesh or toggle wireframe mode.",
      markup: `<div class="lab-grid">
        <div class="lab-box"><canvas id="extra-3d"></canvas></div>
        <div class="extra-panel">
          <div>
            <p class="eyebrow">TOPOLOGY</p>
            <div class="filter-row">
              <button class="active" data-shape="globe" type="button">Global Mesh</button>
              <button data-shape="prism" type="button">Core Cluster</button>
              <button data-shape="ring" type="button">Edge Ring</button>
            </div>
          </div>
          <div>
            <p class="eyebrow">DISPLAY</p>
            <div class="filter-row">
              <button class="active" data-mode="shaded" type="button">Shaded</button>
              <button data-mode="wire" type="button">Wireframe</button>
            </div>
          </div>
        </div>
      </div>`,
    },
  }),

  // MULTIPURPOSE #2 (Standard)
  buildFullWebsiteTemplate({
    id: "northstar-hub",
    title: "Northstar Hub",
    category: "Multipurpose",
    is3D: false,
    hasCart: false,
    gradient: "linear-gradient(135deg, #1e1b4b 0%, #312e81 55%, #f59e0b 100%)",
    subtitle: "Clean business, SaaS & consulting multipurpose website",
    description:
      "A complete 5-page multipurpose business website suitable for startups, consulting firms, and SaaS teams with Home, Services, Interactive Pricing, About, and Contact pages.",
    madeFor: ["B2B startups & SaaS", "Consulting & legal firms", "Agencies & service businesses"],
    stack: ["HTML5", "CSS Grid", "Pricing Toggle", "Multi-Page SPA", "Vanilla JS"],
    hint: "Explore Services, toggle Monthly/Annual billing in Pricing, and test the Contact inquiry form!",
    brand: "NORTHSTAR HUB",
    catalogNav: "Services",
    navCta: "Get Started",
    featuredEyebrow: "CORE CAPABILITIES",
    featuredTitle: "Everything a modern company website needs",
    featuresTitle: "Built for clarity and trust",
    contactTitle: "Start a conversation",
    contactSubtitle: "Book a strategy session or request a custom proposal.",
    theme: {
      bg: "#090b16",
      surface: "#111428",
      card: "#181c36",
      text: "#f8fafc",
      muted: "#cbd5e1",
      accent: "#f59e0b",
      accentText: "#1c1204",
      isLight: false,
    },
    hero: {
      kicker: "MULTIPURPOSE BUSINESS TEMPLATE",
      headline: "Turn complex offerings into a clear story visitors trust.",
      lead: "A versatile 5-page website tailored for B2B products, advisory teams, and service companies ready to launch fast.",
      primaryBtn: "View Services",
      secondaryBtn: "Compare Pricing",
      visualBadge: "TRUSTED BY 300+ TEAMS",
      stats: [["300+", "Active Clients"], ["14 days", "Avg Launch"], ["99", "Performance Score"]],
    },
    items: [
      { name: "Growth Strategy", cat: "Advisory", meta: "Retainer", badge: "POPULAR", swatch: "linear-gradient(135deg,#78350f,#f59e0b)", desc: "Go-to-market positioning, messaging architecture, and funnel audits." },
      { name: "Product Engineering", cat: "Software", meta: "Sprint", swatch: "linear-gradient(135deg,#1e3a8a,#60a5fa)", desc: "Full-stack web applications, APIs, and scalable cloud setup." },
      { name: "Brand Systems", cat: "Design", meta: "Package", swatch: "linear-gradient(135deg,#4c1d95,#a78bfa)", desc: "Visual identity, component libraries, and launch collateral." },
      { name: "Team Enablement", cat: "Advisory", meta: "Workshop", swatch: "linear-gradient(135deg,#065f46,#34d399)", desc: "Hands-on training for product, engineering, and design leads." },
    ],
    features: [
      { title: "Universal Page Structure", desc: "Covers Hero, Services, Pricing, About, and Contact cleanly." },
      { title: "Interactive Billing Toggle", desc: "Switch between Monthly and Annual pricing tiers live." },
      { title: "Easy Theme Variables", desc: "Update colors and brand copy in seconds." },
    ],
    about: {
      headline: "Practical execution paired with sharp strategic focus.",
      story: "Northstar Hub gives growing organizations a clean, credible web presence that converts visitors into booked calls.",
      location: "Toronto · King Street West",
      pillars: [
        { title: "Clear Messaging", desc: "Every section answers who it is for and why it matters." },
        { title: "Responsive Grid", desc: "Looks sharp on widescreen monitors, tablets, and phones." },
        { title: "Zero Lock-In", desc: "Standard web files ready to deploy to Vercel, Netlify, or any host." },
      ],
    },
    extraPage: {
      navLabel: "Pricing",
      eyebrow: "TRANSPARENT PLANS",
      title: "Simple pricing for every stage",
      subtitle: "Toggle annual billing to save 20% across all plans.",
      markup: `<div class="extra-panel">
        <div class="filter-row" id="ns-bill">
          <button class="active" data-b="m" type="button">Monthly</button>
          <button data-b="y" type="button">Annual (Save 20%)</button>
        </div>
        <div class="cards-3" id="ns-plans"></div>
      </div>`,
      js: `const plans = [
        { name: "Starter", m: "$49/mo", y: "$39/mo", desc: "Core pages and analytics for solo founders." },
        { name: "Growth", m: "$149/mo", y: "$119/mo", desc: "Team workspaces, custom domains, and priority support." },
        { name: "Enterprise", m: "$399/mo", y: "$319/mo", desc: "Dedicated SLA, SSO, and custom onboarding." }
      ];
      const root = document.getElementById("ns-plans");
      function drawPlans(mode) {
        root.innerHTML = plans.map((p) => \`<div class="feat-card"><h3>\${p.name}</h3><strong style="font-size:28px;color:var(--accent)">\${p[mode]}</strong><p style="margin-top:8px;">\${p.desc}</p></div>\`).join("");
      }
      document.querySelectorAll("#ns-bill button").forEach((b) => b.addEventListener("click", () => {
        document.querySelectorAll("#ns-bill button").forEach((x) => x.classList.remove("active"));
        b.classList.add("active"); drawPlans(b.dataset.b);
      }));
      drawPlans("m");`,
    },
  }),
];
