export const COMPONENTS = [
  {
    id: "taffy-upload",
    title: "Taffy",
    section: "components",
    category: "Button",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #064e3b 0%, #10b981 100%)",
    subtitle: "Elastic membrane upload pill button",
    description:
      "An organic upload button whose soft membrane stretches toward your cursor, swallows a file drop, and floods emerald when complete.",
    madeFor: ["File uploaders", "Media drops", "Delightful micro-interactions"],
    stack: ["HTML5", "CSS Cubic Bezier", "Drag & Drop", "Vanilla JS"],
    hint: "Hover or click the Taffy button (or drop any file onto it) to watch the membrane stretch and flood emerald!",
    html: `<div class="stage">
  <label class="taffy-btn" id="taffy">
    <input type="file" id="file-in" hidden />
    <span class="fill" id="fill"></span>
    <span class="label" id="lbl">Drop file or click to upload</span>
  </label>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #0a0c10; font-family: system-ui, sans-serif; min-height: 100vh; display: grid; place-items: center; padding: 16px; }
.stage { max-width: 100%; }
.taffy-btn { position: relative; display: inline-flex; align-items: center; justify-content: center; min-width: min(260px, 100%); max-width: 100%; min-height: 60px; padding: 14px 24px; text-align: center; border-radius: 999px; background: #171b24; color: #f8fafc; border: 1px solid rgba(255,255,255,0.18); cursor: pointer; overflow: hidden; transition: transform 0.35s cubic-bezier(.34,1.56,.64,1), border-radius 0.35s ease; font-weight: 600; }
.taffy-btn:hover { transform: scale(1.06, 0.94); border-radius: 28px; }
.taffy-btn.drag { transform: scale(1.14, 1.18); border-color: #34d399; }
.fill { position: absolute; left: 0; top: 0; bottom: 0; width: 0%; background: linear-gradient(90deg, #059669, #34d399); transition: width 0.7s cubic-bezier(.22,1,.36,1); }
.label { position: relative; z-index: 2; }`,
    js: `const btn = document.getElementById("taffy"), fill = document.getElementById("fill"), lbl = document.getElementById("lbl"), inp = document.getElementById("file-in");
function runUpload(name) {
  lbl.textContent = "Swallowing " + name + "...";
  fill.style.width = "100%";
  setTimeout(() => { lbl.textContent = "✓ Uploaded " + name; }, 720);
}
inp.addEventListener("change", () => { if (inp.files[0]) runUpload(inp.files[0].name); });
btn.addEventListener("dragover", (e) => { e.preventDefault(); btn.classList.add("drag"); });
btn.addEventListener("dragleave", () => btn.classList.remove("drag"));
btn.addEventListener("drop", (e) => {
  e.preventDefault(); btn.classList.remove("drag");
  const f = e.dataTransfer.files[0]; if (f) runUpload(f.name);
});`,
    react: `import { useState } from "react";
export default function TaffyUploadButton() {
  const [done, setDone] = useState(false);
  return (
    <button onClick={() => setDone(true)} className="px-7 py-4 rounded-full bg-zinc-900 text-white border border-white/20 hover:scale-x-105 transition-transform">
      {done ? "✓ Uploaded" : "Click to upload"}
    </button>
  );
}`,
    prompt: `Build "Taffy": an elastic pill upload button with springy squash-and-stretch hover/drag states and a smooth emerald flood fill on file selection.`,
  },
  {
    id: "glass-tabs",
    title: "Glass Tabs",
    section: "components",
    category: "Navigation",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #0f172a 0%, #3b82f6 55%, #a855f7 100%)",
    subtitle: "Liquid-glass sliding lens tab switcher",
    description:
      "A segmented navigation bar where the active pill behaves like a refractive liquid-glass lens with specular rim highlights.",
    madeFor: ["App navigation bars", "Pricing period toggles", "Filter segmented controls"],
    stack: ["HTML5", "CSS Backdrop Filter", "Spring Slide", "Vanilla JS"],
    hint: "Click any tab to watch the refractive liquid-glass lens glide and resize smoothly.",
    html: `<div class="wrap">
  <div class="tablist" id="tabs">
    <div class="lens" id="lens"></div>
    <button class="tab active" data-i="0">Overview</button>
    <button class="tab" data-i="1">Templates</button>
    <button class="tab" data-i="2">Shaders</button>
    <button class="tab" data-i="3">Download</button>
  </div>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: radial-gradient(circle at 50% 40%, #1e1b4b, #05070d 70%); min-height: 100vh; display: grid; place-items: center; padding: 16px; font-family: system-ui, sans-serif; }
.wrap { max-width: 100%; }
.tablist { position: relative; display: inline-flex; max-width: 100%; overflow-x: auto; scrollbar-width: none; padding: 6px; border-radius: 999px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.16); backdrop-filter: blur(12px); }
.tablist::-webkit-scrollbar { display: none; }
.lens { position: absolute; top: 6px; bottom: 6px; left: 6px; border-radius: 999px; background: linear-gradient(135deg, rgba(255,255,255,0.35), rgba(125,211,252,0.18)); border: 1px solid rgba(255,255,255,0.55); box-shadow: inset 0 2px 6px rgba(255,255,255,0.45), 0 6px 20px rgba(56,189,248,0.28); transition: transform 0.4s cubic-bezier(.34,1.4,.64,1), width 0.4s cubic-bezier(.34,1.4,.64,1); }
.tab { position: relative; z-index: 2; background: transparent; border: none; color: rgba(255,255,255,0.7); padding: 10px 18px; font-weight: 600; font-size: 14px; cursor: pointer; white-space: nowrap; transition: color 0.2s; }
.tab.active { color: #fff; }
@media (max-width: 520px) {
  .tab { padding: 9px 12px; font-size: 13px; }
}`,
    js: `const tabs = Array.from(document.querySelectorAll(".tab")), lens = document.getElementById("lens");
function moveLens(el) {
  lens.style.width = el.offsetWidth + "px";
  lens.style.transform = \`translateX(\${el.offsetLeft - 6}px)\`;
}
tabs.forEach((t) => t.addEventListener("click", () => {
  tabs.forEach((x) => x.classList.remove("active"));
  t.classList.add("active");
  moveLens(t);
}));
moveLens(tabs[0]);`,
    react: `import { useState } from "react";
export default function GlassTabs() {
  const items = ["Overview", "Templates", "Shaders", "Download"];
  const [active, setActive] = useState(0);
  return (
    <div className="inline-flex p-1.5 rounded-full bg-white/10 border border-white/20">
      {items.map((x, i) => <button key={x} onClick={() => setActive(i)} className={\`px-4 py-2 rounded-full text-sm font-semibold \${i === active ? "bg-white/25 text-white" : "text-white/70"}\`}>{x}</button>)}
    </div>
  );
}`,
    prompt: `Build "Glass Tabs": a segmented navigation pill with a frosted liquid-glass indicator lens that glides with overshoot spring timing to match each clicked tab's width and offset.`,
  },
  {
    id: "ink-button",
    title: "Ink Button",
    section: "components",
    category: "Button",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #f8fafc 0%, #cbd5e1 55%, #0f172a 100%)",
    subtitle: "Magnetic wet-ink stretch & snap button",
    description:
      "A magnetic liquid-ink CTA button that leans toward your cursor and snaps back with organic SVG gooey metaball tension.",
    madeFor: ["Hero CTAs", "Creative portfolios", "Interactive agency links"],
    stack: ["HTML5", "SVG Goo Filter", "Pointer Magnetism", "Vanilla JS"],
    hint: "Move your cursor around and across the black ink button to pull its magnetic droplet!",
    html: `<svg width="0" height="0" style="position:absolute">
  <defs>
    <filter id="goo">
      <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur"/>
      <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo"/>
      <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
    </filter>
  </defs>
</svg>
<div class="goo-wrap">
  <button class="ink-btn" id="ink-btn">Explore Work</button>
  <span class="ink-drop" id="drop"></span>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #f8fafc; min-height: 100vh; display: grid; place-items: center; padding: 16px; font-family: system-ui, sans-serif; }
.goo-wrap { position: relative; filter: url(#goo); padding: clamp(20px, 6vw, 48px); }
.ink-btn { position: relative; z-index: 2; background: #09090b; color: #fff; border: none; padding: clamp(14px, 3vw, 18px) clamp(24px, 5vw, 34px); border-radius: 999px; font-size: clamp(14px, 3.5vw, 16px); font-weight: 700; cursor: pointer; transition: transform 0.2s cubic-bezier(.22,1,.36,1); }
.ink-drop { position: absolute; left: 50%; top: 50%; width: 26px; height: 26px; border-radius: 50%; background: #09090b; transform: translate(-50%, -50%); pointer-events: none; transition: transform 0.14s ease-out; }`,
    js: `const wrap = document.querySelector(".goo-wrap"), btn = document.getElementById("ink-btn"), drop = document.getElementById("drop");
wrap.addEventListener("pointermove", (e) => {
  const r = wrap.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width / 2);
  const dy = e.clientY - (r.top + r.height / 2);
  btn.style.transform = \`translate(\${dx * 0.14}px, \${dy * 0.14}px)\`;
  drop.style.transform = \`translate(calc(-50% + \${dx * 0.55}px), calc(-50% + \${dy * 0.55}px))\`;
});
wrap.addEventListener("pointerleave", () => {
  btn.style.transform = "translate(0,0)";
  drop.style.transform = "translate(-50%,-50%)";
});`,
    react: `export default function InkButton() {
  return <button className="px-8 py-4 rounded-full bg-zinc-950 text-white font-bold">Explore Work</button>;
}`,
    prompt: `Build "Ink Button": a wet black-ink button wrapped in an SVG feGaussianBlur + feColorMatrix gooey filter where a magnetic ink droplet stretches toward the cursor.`,
  },
  {
    id: "tear-ticket",
    title: "Tear Ticket",
    section: "components",
    category: "Card",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #1e293b 0%, #f59e0b 65%, #fef3c7 100%)",
    subtitle: "Interactive perforated boarding pass stub",
    description:
      "A tactile transit ticket card whose perforated stub tears off smoothly with a single drag or click and can be reprinted anytime.",
    madeFor: ["Event & conference passes", "Booking confirmations", "Travel & rail apps"],
    stack: ["HTML5", "CSS Perforation", "Pointer Drag", "Vanilla JS"],
    hint: "Drag or click the right-hand 'TEAR STUB' section to detach it along the perforation!",
    html: `<div class="wrap">
  <div class="ticket">
    <div class="main-part">
      <span class="route">ZRH &rarr; MXP</span>
      <h2>Alpine Express &middot; Car 04</h2>
      <p>Seat 12A &middot; Window &middot; 08:40 CET</p>
    </div>
    <div class="stub" id="stub">
      <span>ADMIT ONE</span>
      <strong>#0482</strong>
      <small>Click or drag to tear</small>
    </div>
  </div>
  <button id="reprint" class="reprint hidden">Reprint ticket</button>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #0f172a; min-height: 100vh; display: grid; place-items: center; padding: 16px; font-family: system-ui, sans-serif; }
.wrap { display: flex; flex-direction: column; align-items: center; gap: 16px; width: 100%; }
.ticket { display: flex; max-width: 100%; filter: drop-shadow(0 20px 40px rgba(0,0,0,0.45)); }
.main-part { background: #fefce8; color: #1c1917; padding: 24px 28px; border-radius: 16px 0 0 16px; width: 280px; border-right: 2px dashed #a8a29e; }
.route { font-family: monospace; font-size: 12px; color: #d97706; font-weight: 700; }
.main-part h2 { margin: 8px 0 6px; font-size: 20px; }
.main-part p { font-size: 13px; color: #57534e; }
.stub { background: #f59e0b; color: #1c1917; padding: 20px; border-radius: 0 16px 16px 0; width: 136px; display: flex; flex-direction: column; justify-content: space-between; cursor: pointer; transition: transform 0.55s cubic-bezier(.22,1,.36,1), opacity 0.45s ease; user-select: none; }
.stub span { font-family: monospace; font-size: 10px; font-weight: 700; }
.stub strong { font-size: 22px; }
.stub small { font-size: 11px; opacity: 0.8; }
.stub.torn { transform: translate(64px, 48px) rotate(18deg); opacity: 0; pointer-events: none; }
.reprint { background: rgba(255,255,255,0.12); color: #fff; border: 1px solid rgba(255,255,255,0.25); padding: 8px 16px; border-radius: 999px; cursor: pointer; }
.hidden { display: none; }
@media (max-width: 480px) {
  .ticket { flex-direction: column; width: min(320px, 100%); }
  .main-part { width: 100%; border-radius: 16px 16px 0 0; border-right: none; border-bottom: 2px dashed #a8a29e; padding: 20px; }
  .stub { width: 100%; border-radius: 0 0 16px 16px; padding: 16px 20px; gap: 6px; }
  .stub.torn { transform: translate(0, 42px) rotate(8deg); }
}`,
    js: `const stub = document.getElementById("stub"), rep = document.getElementById("reprint");
stub.addEventListener("click", () => {
  stub.classList.add("torn");
  setTimeout(() => rep.classList.remove("hidden"), 450);
});
rep.addEventListener("click", () => {
  stub.classList.remove("torn");
  rep.classList.add("hidden");
});`,
    react: `import { useState } from "react";
export default function TearTicket() {
  const [torn, setTorn] = useState(false);
  return (
    <div className="flex items-center">
      <div className="bg-amber-50 text-stone-900 p-6 rounded-l-2xl border-r-2 border-dashed border-stone-400">ZRH → MXP</div>
      {!torn && <button onClick={() => setTorn(true)} className="bg-amber-500 text-stone-900 p-6 rounded-r-2xl font-bold">TEAR</button>}
    </div>
  );
}`,
    prompt: `Build "Tear Ticket": a split boarding pass card with a dashed perforation seam where clicking or dragging the stub rotates and drops it away, revealing a Reprint button.`,
  },
  {
    id: "hand-wound",
    title: "Hand-Wound",
    section: "components",
    category: "Card",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #1c1917 0%, #44403c 55%, #d6d3d1 100%)",
    subtitle: "Interactive mechanical watch reserve dial",
    description:
      "A stopped watch dial you wind manually by turning its crown button — filling the power reserve and setting the sweep hand in motion.",
    madeFor: ["Product configurators", "Gamified onboarding", "Editorial cards"],
    stack: ["HTML5", "SVG Dial", "Clock Physics", "Vanilla JS"],
    hint: "Click 'Wind Crown' repeatedly to charge the power reserve and watch the second hand sweep!",
    html: `<div class="watch-card">
  <svg class="dial" viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="88" fill="#111" stroke="#d4af37" stroke-width="4" />
    <line id="sec-hand" x1="100" y1="100" x2="100" y2="26" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" />
    <circle cx="100" cy="100" r="5" fill="#d4af37" />
  </svg>
  <div class="reserve">Power Reserve: <strong id="res-pct">0%</strong></div>
  <button id="wind-btn">Wind Crown (+25%)</button>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #0c0a09; color: #f5f5f4; min-height: 100vh; display: grid; place-items: center; padding: 16px; font-family: system-ui, sans-serif; }
.watch-card { width: min(320px, 100%); background: #1c1917; border: 1px solid rgba(212,175,55,0.35); border-radius: 24px; padding: clamp(20px, 5vw, 28px); display: flex; flex-direction: column; align-items: center; gap: 14px; }
.dial { width: min(190px, 56vw); height: auto; aspect-ratio: 1; }
.reserve { font-family: monospace; font-size: 13px; color: #d6d3d1; }
button { background: #d4af37; color: #111; border: none; padding: 10px 18px; border-radius: 999px; font-weight: 700; cursor: pointer; }`,
    js: `let reserve = 0, angle = 0;
const hand = document.getElementById("sec-hand"), pct = document.getElementById("res-pct");
document.getElementById("wind-btn").addEventListener("click", () => {
  reserve = Math.min(100, reserve + 25);
});
setInterval(() => {
  if (reserve > 0) {
    angle = (angle + 6) % 360;
    reserve = Math.max(0, reserve - 0.35);
    hand.setAttribute("transform", \`rotate(\${angle} 100 100)\`);
  }
  pct.textContent = Math.round(reserve) + "%";
}, 50);`,
    react: `export default function HandWoundWatch() { return <div className="p-8 bg-stone-900 text-amber-200 rounded-2xl">Hand-Wound Watch Dial</div>; }`,
    prompt: `Build "Hand-Wound": an SVG watch dial card with a Wind Crown button that charges a power-reserve percentage and animates the red sweep hand until reserve depletes.`,
  },
  {
    id: "fullstop",
    title: "Fullstop",
    section: "components",
    category: "Button",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #09090b 0%, #3f3f46 50%, #ffffff 100%)",
    subtitle: "Inverted ink-flood pill button",
    description:
      "A minimal typographic pill button ending in a full stop — hover expands the period into a smooth flood invert across the label.",
    madeFor: ["Minimal editorial navs", "Studio action links", "Portfolio CTAs"],
    stack: ["HTML5", "CSS Clip-Path", "Blend Mode", "Vanilla JS"],
    hint: "Hover over the 'Start project.' button to watch the period flood the pill.",
    html: `<div class="wrap">
  <button class="fullstop-btn">
    <span>Start project</span><span class="dot">.</span>
  </button>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #09090b; min-height: 100vh; display: grid; place-items: center; padding: 16px; font-family: system-ui, sans-serif; }
.fullstop-btn { position: relative; overflow: hidden; max-width: 100%; padding: clamp(13px, 3.5vw, 16px) clamp(22px, 6vw, 32px); border-radius: 999px; background: transparent; color: #fff; border: 1px solid rgba(255,255,255,0.35); font-size: clamp(15px, 4vw, 18px); font-weight: 600; cursor: pointer; display: inline-flex; align-items: baseline; gap: 2px; }
.fullstop-btn span { position: relative; z-index: 2; transition: color 0.35s ease; }
.fullstop-btn::before { content: ""; position: absolute; right: 24px; bottom: 16px; width: 8px; height: 8px; border-radius: 50%; background: #fff; transition: transform 0.45s cubic-bezier(.22,1,.36,1); z-index: 1; }
.fullstop-btn:hover::before { transform: scale(55); }
.fullstop-btn:hover span { color: #09090b; }`,
    js: `// Pure CSS circular dot flood transition`,
    react: `export default function FullstopButton() { return <button className="px-8 py-4 rounded-full border border-white/30 text-white">Start project.</button>; }`,
    prompt: `Build "Fullstop": a pill button ending with a period whose white circular pseudo-element scales up on hover to invert the entire button cleanly.`,
  },
];
