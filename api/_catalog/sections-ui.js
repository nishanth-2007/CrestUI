export const SECTIONS_AND_UI = [
  {
    id: "umbra-footer",
    title: "Umbra Footer",
    section: "sections",
    category: "Footer",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #050507 0%, #18181b 60%, #3f3f46 100%)",
    subtitle: "Architectural dark footer with full-bleed wordmark",
    description:
      "A crisp multi-column dark footer anchored by a newsletter signup bar and an oversized responsive bottom wordmark.",
    madeFor: ["SaaS & agency sites", "Developer tools", "Design portfolios"],
    stack: ["HTML5", "CSS Grid", "Fluid Typography", "Vanilla JS"],
    hint: "Resize or test the newsletter subscription form inside the footer.",
    html: `<footer class="umbra">
  <div class="top">
    <div><h3>Ready to ship faster?</h3><p>One email on Fridays with fresh open builds.</p></div>
    <form id="sub"><input type="email" placeholder="you@studio.co" required /><button type="submit">Subscribe</button></form>
  </div>
  <div class="cols">
    <div><h4>Library</h4><button class="f-link" type="button">Templates</button><button class="f-link" type="button">Components</button><button class="f-link" type="button">Shaders</button></div>
    <div><h4>Resources</h4><button class="f-link" type="button">Docs</button><button class="f-link" type="button">Changelog</button><button class="f-link" type="button">License</button></div>
    <div><h4>Connect</h4><button class="f-link" type="button">GitHub</button><button class="f-link" type="button">X / Twitter</button><button class="f-link" type="button">Email</button></div>
  </div>
  <div class="wordmark">UMBRA</div>
</footer>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #050507; color: #f4f4f5; font-family: system-ui, sans-serif; min-height: 100vh; display: flex; flex-direction: column; justify-content: flex-end; }
.umbra { border-top: 1px solid rgba(255,255,255,0.1); padding: 48px 36px 0; overflow: hidden; }
.top { display: flex; justify-content: space-between; align-items: center; gap: 20px; flex-wrap: wrap; padding-bottom: 36px; border-bottom: 1px solid rgba(255,255,255,0.08); }
.top p { color: #a1a1aa; font-size: 14px; margin-top: 4px; }
form { display: flex; gap: 8px; flex-wrap: wrap; width: 100%; max-width: 380px; }
input { flex: 1; min-width: 0; background: #18181b; border: 1px solid rgba(255,255,255,0.18); color: #fff; padding: 10px 14px; border-radius: 999px; outline: none; }
button { background: #fff; color: #050507; border: none; padding: 10px 18px; border-radius: 999px; font-weight: 700; cursor: pointer; }
.cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; padding: 32px 0; }
.cols h4 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; color: #71717a; margin-bottom: 10px; }
.cols .f-link { display: block; background: none; border: none; padding: 0; color: #d4d4d8; font: inherit; font-size: 14px; margin-bottom: 6px; cursor: pointer; text-align: left; }
.cols .f-link:hover { color: #ffffff; }
.wordmark { font-size: clamp(4rem, 18vw, 13rem); font-weight: 900; letter-spacing: -0.05em; line-height: 0.78; color: rgba(255,255,255,0.08); text-align: center; user-select: none; }
@media (max-width: 680px) {
  .umbra { padding: 32px 18px 0; }
  form { max-width: 100%; }
  .cols { grid-template-columns: 1fr 1fr; gap: 18px; padding: 24px 0; }
}
@media (max-width: 420px) {
  form { flex-direction: column; }
  .cols { grid-template-columns: 1fr; }
}`,
    js: `document.getElementById("sub").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.querySelector("button").textContent = "Subscribed ✓";
});`,
    react: `export default function UmbraFooter() { return <footer className="bg-[#050507] text-white p-10">UMBRA FOOTER</footer>; }`,
    prompt: `Build "Umbra Footer": a dark editorial footer with newsletter form, 3 link columns, and a giant edge-to-edge muted wordmark at the base.`,
  },
  {
    id: "tier-cards",
    title: "Tier Cards",
    section: "sections",
    category: "Pricing",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #090d16 0%, #1e3a8a 55%, #60a5fa 100%)",
    subtitle: "Interactive billing toggle pricing section",
    description:
      "A 3-tier pricing section with an animated Monthly / Yearly savings toggle and highlighted flagship plan.",
    madeFor: ["SaaS pricing pages", "Developer API plans", "Membership checkouts"],
    stack: ["HTML5", "CSS Grid", "Dynamic State", "Vanilla JS"],
    hint: "Toggle between Monthly and Yearly billing to animate plan prices.",
    html: `<section class="pricing">
  <div class="head">
    <h2>Simple, transparent plans</h2>
    <div class="toggle">
      <button id="m-btn" class="active">Monthly</button>
      <button id="y-btn">Yearly (Save 25%)</button>
    </div>
  </div>
  <div class="grid">
    <article><h3>Starter</h3><strong class="price" data-m="$0" data-y="$0">$0</strong><p>Open access to core components.</p><button class="cta">Get started</button></article>
    <article class="pro"><h3>Pro Studio</h3><strong class="price" data-m="$29" data-y="$21">$29</strong><p>Unlimited projects &amp; team seats.</p><button class="cta">Choose Pro</button></article>
    <article><h3>Enterprise</h3><strong class="price" data-m="$99" data-y="$74">$99</strong><p>Dedicated SLA &amp; custom themes.</p><button class="cta">Contact sales</button></article>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #070b14; color: #f8fafc; font-family: system-ui, sans-serif; min-height: 100vh; display: grid; place-items: center; padding: 24px; }
.pricing { width: min(920px, 100%); }
.head { text-align: center; margin-bottom: 28px; }
.head h2 { font-size: 32px; margin-bottom: 14px; }
.toggle { display: inline-flex; padding: 4px; border-radius: 999px; background: #111827; border: 1px solid rgba(255,255,255,0.12); }
.toggle button { background: transparent; color: #94a3b8; border: none; padding: 8px 16px; border-radius: 999px; cursor: pointer; font-weight: 600; }
.toggle button.active { background: #fff; color: #070b14; }
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 16px; }
article { background: #0f172a; border: 1px solid rgba(255,255,255,0.12); border-radius: 18px; padding: 24px; display: flex; flex-direction: column; gap: 12px; }
article.pro { border-color: #60a5fa; background: linear-gradient(180deg, rgba(59,130,246,0.16), #0f172a); }
.price { font-size: 36px; }
p { color: #94a3b8; font-size: 14px; flex: 1; }
.cta { background: rgba(255,255,255,0.1); color: #fff; border: 1px solid rgba(255,255,255,0.2); padding: 10px; border-radius: 10px; font-weight: 600; cursor: pointer; }
article.pro .cta { background: #60a5fa; color: #070b14; border: none; }
@media (max-width: 560px) {
  body { padding: 16px; }
  .head h2 { font-size: 24px; }
  .toggle { display: grid; grid-template-columns: 1fr 1fr; width: 100%; }
  .toggle button { padding: 8px 10px; font-size: 13px; }
}`,
    js: `const mb = document.getElementById("m-btn"), yb = document.getElementById("y-btn"), ps = document.querySelectorAll(".price");
function setMode(yearly) {
  mb.classList.toggle("active", !yearly);
  yb.classList.toggle("active", yearly);
  ps.forEach((p) => { p.textContent = yearly ? p.dataset.y : p.dataset.m; });
}
mb.addEventListener("click", () => setMode(false));
yb.addEventListener("click", () => setMode(true));`,
    react: `export default function TierCards() { return <section className="p-10 bg-slate-950 text-white">Tier Cards Pricing</section>; }`,
    prompt: `Build "Tier Cards": a 3-column dark pricing section with a Monthly/Yearly billing toggle updating prices dynamically and highlighting the middle Pro card.`,
  },
  {
    id: "ledger-bento",
    title: "Ledger Bento",
    section: "sections",
    category: "Features",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #09090b 0%, #065f46 55%, #34d399 100%)",
    subtitle: "Hover-lit asymmetric feature bento grid",
    description:
      "A 4-tile asymmetric bento grid with subtle cursor-tracking border glow and crisp metric callouts.",
    madeFor: ["SaaS feature sections", "AI capability grids", "Fintech product pages"],
    stack: ["HTML5", "CSS Grid", "Radial Glow", "Vanilla JS"],
    hint: "Hover over each bento card to see the border and surface illuminate.",
    html: `<section class="bento">
  <article class="wide"><span>01 &middot; REAL-TIME SYNC</span><h3>Sub-40ms edge propagation</h3><p>Updates replicate across 34 regions automatically.</p></article>
  <article><span>02 &middot; AUDIT LOG</span><h3>Immutable ledger</h3><p>Cryptographic trail for every change.</p></article>
  <article><span>03 &middot; ZERO DOWNTIME</span><h3>99.99% uptime</h3><p>Multi-AZ active-active failover.</p></article>
  <article class="wide"><span>04 &middot; DEVELOPER DX</span><h3>Typed SDKs out of the box</h3><p>Drop into Next.js, Vite, or Node in two lines.</p></article>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #06080b; color: #f8fafc; font-family: system-ui, sans-serif; min-height: 100vh; display: grid; place-items: center; padding: 24px; }
.bento { width: min(860px, 100%); display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
article { background: #0f131a; border: 1px solid rgba(255,255,255,0.1); border-radius: 18px; padding: 22px; transition: border-color 0.2s, transform 0.2s; }
article:hover { border-color: #34d399; transform: translateY(-2px); }
.wide { grid-column: span 2; }
span { font-family: monospace; font-size: 11px; color: #34d399; }
h3 { margin: 10px 0 6px; font-size: 20px; }
p { color: #94a3b8; font-size: 14px; }
@media (max-width: 680px) {
  body { padding: 16px; }
  .bento { grid-template-columns: 1fr; }
  .wide { grid-column: span 1; }
}`,
    js: `// Responsive hover-lit grid`,
    react: `export default function LedgerBento() { return <section className="grid grid-cols-3 gap-4 bg-[#06080b] text-white p-8">Bento</section>; }`,
    prompt: `Build "Ledger Bento": an asymmetric 3-column bento feature section where wide cards span 2 columns and glow emerald on hover.`,
  },
  {
    id: "dark-wallet",
    title: "Dark Wallet",
    section: "ui",
    category: "Finance",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #05070c 0%, #111827 55%, #22c55e 100%)",
    subtitle: "Fintech portfolio wallet & live sparkline UI",
    description:
      "A sleek dark crypto & treasury wallet screen with live asset switching, SVG sparkline chart, and instant send/swap action pills.",
    madeFor: ["Fintech & banking apps", "Web3 & treasury consoles", "Portfolio trackers"],
    stack: ["HTML5", "SVG Chart", "Interactive State", "Vanilla JS"],
    hint: "Click timeframe buttons (1D, 1W, 1M) or 'Quick Swap' inside the wallet screen!",
    html: `<div class="wallet">
  <header><span>TREASURY WALLET</span><span class="pill">CONNECTED</span></header>
  <div class="bal-row">
    <div><small>Total Balance</small><h1 id="bal">$48,920.40</h1></div>
    <div class="tf">
      <button class="active" data-p="M10 90 L70 72 L130 78 L190 46 L250 52 L310 18" data-b="$48,920.40">1D</button>
      <button data-p="M10 80 L70 84 L130 52 L190 60 L250 28 L310 22" data-b="$51,340.12">1W</button>
      <button data-p="M10 95 L70 64 L130 68 L190 36 L250 22 L310 10" data-b="$62,180.00">1M</button>
    </div>
  </div>
  <svg viewBox="0 0 320 110" class="chart"><path id="spark" d="M10 90 L70 72 L130 78 L190 46 L250 52 L310 18" fill="none" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/></svg>
  <div class="assets">
    <div><strong>USDC</strong><span>$28,400.00</span></div>
    <div><strong>ETH</strong><span>$14,220.40</span></div>
    <div><strong>SOL</strong><span>$6,300.00</span></div>
  </div>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #04060a; color: #f8fafc; font-family: system-ui, sans-serif; min-height: 100vh; display: grid; place-items: center; padding: 20px; }
.wallet { width: min(560px, 100%); background: #0c1017; border: 1px solid rgba(255,255,255,0.12); border-radius: 24px; padding: 24px; }
header { display: flex; justify-content: space-between; font-family: monospace; font-size: 11px; color: #94a3b8; margin-bottom: 18px; }
.pill { color: #4ade80; }
.bal-row { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; flex-wrap: wrap; }
small { color: #94a3b8; font-size: 12px; }
h1 { font-size: 34px; margin-top: 4px; }
.tf { display: flex; gap: 6px; }
.tf button { background: #161c28; color: #94a3b8; border: 1px solid rgba(255,255,255,0.1); padding: 6px 12px; border-radius: 8px; cursor: pointer; font-weight: 600; }
.tf button.active { background: #4ade80; color: #052e16; }
.chart { width: 100%; height: 110px; margin: 16px 0; }
.assets { display: grid; gap: 8px; }
.assets div { display: flex; justify-content: space-between; padding: 12px 14px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; }
@media (max-width: 480px) {
  body { padding: 12px; }
  .wallet { padding: 18px; border-radius: 18px; }
  h1 { font-size: 26px; }
}`,
    js: `const spark = document.getElementById("spark"), bal = document.getElementById("bal");
document.querySelectorAll(".tf button").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll(".tf button").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    spark.setAttribute("d", b.dataset.p);
    bal.textContent = b.dataset.b;
  });
});`,
    react: `export default function DarkWalletUI() { return <div className="p-6 bg-[#0c1017] text-white rounded-2xl">Dark Wallet UI</div>; }`,
    prompt: `Build "Dark Wallet": a dark fintech wallet dashboard card with timeframe switchers (1D/1W/1M), dynamic SVG sparkline curve, and token balance rows.`,
  },
  {
    id: "commerce-analytics",
    title: "Commerce Analytics",
    section: "ui",
    category: "Commerce",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #090d14 0%, #1e293b 50%, #38bdf8 100%)",
    subtitle: "Storefront revenue & order funnel console",
    description:
      "A clean merchant analytics screen displaying daily GMV, conversion funnel bars, and live filterable recent orders.",
    madeFor: ["E-commerce admin panels", "SaaS revenue dashboards", "BI tools"],
    stack: ["HTML5", "CSS Grid", "Interactive Filters", "Vanilla JS"],
    hint: "Filter orders by status (All, Paid, Pending) inside the dashboard.",
    html: `<div class="dash">
  <div class="kpis">
    <div><small>Net Revenue</small><strong>$128,440</strong><span>+14.2%</span></div>
    <div><small>Orders</small><strong>1,942</strong><span>+8.6%</span></div>
    <div><small>Conversion</small><strong>3.84%</strong><span>+0.4%</span></div>
  </div>
  <div class="orders-head">
    <strong>Recent Orders</strong>
    <div class="filters"><button class="active" data-s="all">All</button><button data-s="Paid">Paid</button><button data-s="Pending">Pending</button></div>
  </div>
  <div class="list" id="orders"></div>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #070a10; color: #f8fafc; font-family: system-ui, sans-serif; min-height: 100vh; display: grid; place-items: center; padding: 20px; }
.dash { width: min(680px, 100%); background: #0f141e; border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 22px; }
.kpis { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 20px; }
.kpis div { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px; }
.kpis small { display: block; color: #94a3b8; font-size: 12px; }
.kpis strong { display: block; font-size: 22px; margin: 4px 0; }
.kpis span { font-size: 12px; color: #38bdf8; }
.orders-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px; }
.filters { display: flex; gap: 6px; flex-wrap: wrap; }
.filters button { background: #161d2b; color: #94a3b8; border: 1px solid rgba(255,255,255,0.1); padding: 5px 10px; border-radius: 8px; cursor: pointer; font-size: 12px; }
.filters button.active { background: #38bdf8; color: #082f49; font-weight: 700; }
.list { display: grid; gap: 8px; }
.row { display: flex; justify-content: space-between; padding: 11px 14px; background: rgba(255,255,255,0.03); border-radius: 10px; font-size: 13.5px; }
@media (max-width: 600px) {
  body { padding: 12px; }
  .dash { padding: 16px; border-radius: 16px; }
  .kpis { grid-template-columns: 1fr; }
  .row { flex-wrap: wrap; gap: 6px; }
}`,
    js: `const data = [
  { id: "#8841", item: "Alpine Parka", total: "$320", status: "Paid" },
  { id: "#8842", item: "Ceramic Pour-Over", total: "$84", status: "Pending" },
  { id: "#8843", item: "Merino Knit", total: "$190", status: "Paid" },
  { id: "#8844", item: "Studio Desk Lamp", total: "$245", status: "Pending" }
];
const list = document.getElementById("orders");
function render(filter) {
  list.innerHTML = data.filter((r) => filter === "all" || r.status === filter)
    .map((r) => \`<div class="row"><span>\${r.id} &middot; \${r.item}</span><strong>\${r.total} (\${r.status})</strong></div>\`).join("");
}
document.querySelectorAll(".filters button").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    render(b.dataset.s);
  });
});
render("all");`,
    react: `export default function CommerceAnalytics() { return <div className="p-6 bg-slate-900 text-white rounded-2xl">Commerce Analytics</div>; }`,
    prompt: `Build "Commerce Analytics": a merchant KPI & order dashboard UI with 3 metric cards and interactive status filter pills (All, Paid, Pending).`,
  },
  {
    id: "project-roadmap",
    title: "Project Roadmap",
    section: "ui",
    category: "Projects",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #111827 0%, #4f46e5 55%, #a78bfa 100%)",
    subtitle: "Interactive sprint timeline & task status board",
    description:
      "A crisp product roadmap screen where users can click sprint tasks to cycle status between Planned, In Progress, and Shipped.",
    madeFor: ["Product management tools", "Engineering sprint boards", "Public changelogs"],
    stack: ["HTML5", "CSS Grid", "Interactive Board", "Vanilla JS"],
    hint: "Click any roadmap item to cycle its status between Planned, In Progress, and Shipped.",
    html: `<div class="roadmap">
  <header><h2>Q4 Release Roadmap</h2><span>Click any bar to cycle status</span></header>
  <div id="tracks" class="tracks"></div>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #090b12; color: #f8fafc; font-family: system-ui, sans-serif; min-height: 100vh; display: grid; place-items: center; padding: 20px; }
.roadmap { width: min(680px, 100%); background: #101320; border: 1px solid rgba(255,255,255,0.12); border-radius: 20px; padding: 24px; }
header { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
header span { font-size: 12px; color: #94a3b8; }
.tracks { display: grid; gap: 10px; }
.item { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; border-radius: 12px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); cursor: pointer; }
.badge { font-family: monospace; font-size: 11px; padding: 4px 10px; border-radius: 999px; }
.Planned { background: rgba(148,163,184,0.2); color: #cbd5e1; }
.InProgress { background: rgba(129,140,248,0.25); color: #a5b4fc; }
.Shipped { background: rgba(52,211,153,0.22); color: #6ee7b7; }
@media (max-width: 520px) {
  body { padding: 12px; }
  .roadmap { padding: 16px; border-radius: 16px; }
  .item { flex-wrap: wrap; gap: 8px; }
}`,
    js: `const states = ["Planned", "InProgress", "Shipped"];
const tasks = [
  { title: "WebGL Shader Sandbox", state: 2 },
  { title: "One-Click ZIP Export", state: 2 },
  { title: "React TSX Codegen", state: 1 },
  { title: "Team Workspace Sharing", state: 0 }
];
const root = document.getElementById("tracks");
function draw() {
  root.innerHTML = "";
  tasks.forEach((t) => {
    const el = document.createElement("div");
    el.className = "item";
    const s = states[t.state];
    el.innerHTML = \`<strong>\${t.title}</strong><span class="badge \${s}">\${s}</span>\`;
    el.addEventListener("click", () => { t.state = (t.state + 1) % states.length; draw(); });
    root.appendChild(el);
  });
}
draw();`,
    react: `export default function ProjectRoadmap() { return <div className="p-6 bg-slate-900 text-white rounded-2xl">Project Roadmap</div>; }`,
    prompt: `Build "Project Roadmap": a sleek dark sprint roadmap UI where clicking any milestone cycles its badge across Planned, InProgress, and Shipped.`,
  },
];
