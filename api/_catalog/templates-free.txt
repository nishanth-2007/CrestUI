export const FREE_TEMPLATES = [
  {
    id: "aurora",
    title: "Aurora",
    section: "templates",
    category: "Hero Section",
    originTier: "free-inspired",
    gradient: "linear-gradient(135deg, #071921 0%, #0f3d42 48%, #22c55e 100%)",
    subtitle: "Luminous breathing aurora hero",
    description:
      "A cinematic dark hero where organic aurora ribbons drift across a starlit canvas as display typography settles cleanly into place.",
    madeFor: [
      "Design studios and creative agencies",
      "Portfolio and showcase sites",
      "Design-led SaaS products",
    ],
    stack: ["HTML5", "Canvas 2D", "CSS Motion", "Vanilla JS"],
    hint: "Move your cursor across the sky to steer the aurora ribbon glow.",
    html: `<section class="aurora-hero">
  <canvas id="aurora-canvas"></canvas>
  <header class="top-nav">
    <span class="logo">AURORA STUDIO</span>
    <nav><button type="button">Work</button><button type="button">Craft</button><button type="button">Contact</button></nav>
  </header>
  <div class="hero-copy">
    <p class="kicker">DIGITAL CRAFT &amp; MOTION</p>
    <h1>Taste is visible in the first <span>five seconds.</span></h1>
    <p class="lead">Slow, confident motion that frames your story and steps aside the moment your headline lands.</p>
    <div class="actions">
      <button class="btn-solid" id="pulse-btn">Start a project</button>
      <button class="btn-outline" id="palette-btn">Shift palette</button>
    </div>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #05080d; color: #f8fafc; font-family: system-ui, -apple-system, sans-serif; overflow: hidden; }
.aurora-hero { position: relative; height: 100vh; height: 100dvh; display: flex; flex-direction: column; justify-content: space-between; padding: 28px 40px 56px; overflow: hidden; }
#aurora-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
.top-nav, .hero-copy { position: relative; z-index: 2; }
.top-nav { display: flex; justify-content: space-between; align-items: center; font-size: 13px; letter-spacing: 0.08em; }
.top-nav nav { display: flex; gap: 24px; }
.top-nav button { background: none; border: none; color: rgba(248,250,252,0.75); font: inherit; letter-spacing: inherit; cursor: pointer; padding: 0; }
.top-nav button:hover { color: #ffffff; }
.hero-copy { max-width: 720px; animation: settle 1.1s cubic-bezier(.22,1,.36,1) both; }
.kicker { font-size: 12px; letter-spacing: 0.18em; color: #6ee7b7; margin-bottom: 16px; }
h1 { font-size: clamp(2.4rem, 5.4vw, 4.4rem); line-height: 1.05; letter-spacing: -0.03em; margin-bottom: 18px; }
h1 span { font-family: Georgia, serif; font-style: italic; font-weight: 400; color: #a7f3d0; }
.lead { max-width: 520px; font-size: 16px; line-height: 1.6; color: rgba(248,250,252,0.76); margin-bottom: 28px; }
.actions { display: flex; gap: 12px; }
.btn-solid, .btn-outline { padding: 12px 22px; border-radius: 999px; font-size: 14px; font-weight: 600; cursor: pointer; }
.btn-solid { background: #fff; color: #05080d; border: none; }
.btn-outline { background: rgba(255,255,255,0.06); color: #fff; border: 1px solid rgba(255,255,255,0.25); }
@keyframes settle { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: translateY(0); } }
@media (max-width: 640px) {
  body { overflow: auto; }
  .aurora-hero { min-height: 100vh; height: auto; padding: 20px 18px 36px; gap: 36px; }
  .top-nav { flex-wrap: wrap; gap: 10px; }
  .top-nav nav { gap: 14px; }
  .actions { flex-wrap: wrap; }
}`,
    js: `const canvas = document.getElementById("aurora-canvas");
const ctx = canvas.getContext("2d");
let w = 0, h = 0, t = 0, mx = 0.5, my = 0.4;
const palettes = [
  ["rgba(52,211,153,0.42)", "rgba(56,189,248,0.34)", "rgba(167,139,250,0.28)"],
  ["rgba(244,114,182,0.38)", "rgba(251,146,60,0.32)", "rgba(56,189,248,0.28)"],
  ["rgba(34,211,238,0.42)", "rgba(129,140,248,0.35)", "rgba(52,211,153,0.24)"]
];
let pIdx = 0;
function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
window.addEventListener("pointermove", (e) => {
  mx = e.clientX / Math.max(1, w);
  my = e.clientY / Math.max(1, h);
});
document.getElementById("palette-btn").addEventListener("click", () => {
  pIdx = (pIdx + 1) % palettes.length;
});
document.getElementById("pulse-btn").addEventListener("click", () => { t += 1.4; });
resize();
function draw() {
  t += 0.012;
  ctx.fillStyle = "rgba(5, 8, 13, 0.25)";
  ctx.fillRect(0, 0, w, h);
  const cols = palettes[pIdx];
  cols.forEach((color, idx) => {
    ctx.beginPath();
    const baseY = h * (0.28 + idx * 0.11) + (my - 0.5) * 70;
    ctx.moveTo(0, baseY);
    for (let x = 0; x <= w; x += 24) {
      const wave = Math.sin(x * 0.004 + t + idx * 1.3 + mx * 2) * 55 + Math.cos(x * 0.009 - t * 0.7) * 28;
      ctx.lineTo(x, baseY + wave);
    }
    ctx.lineTo(w, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, baseY - 120, 0, baseY + 120);
    grad.addColorStop(0, "transparent");
    grad.addColorStop(0.5, color);
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.fill();
  });
  requestAnimationFrame(draw);
}
draw();`,
    react: `import { useEffect, useRef, useState } from "react";

export default function AuroraHero() {
  const canvasRef = useRef(null);
  const [paletteIdx, setPaletteIdx] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let frame, t = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const loop = () => {
      t += 0.012;
      ctx.fillStyle = "rgba(5,8,13,0.22)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const colors = paletteIdx === 0
        ? ["rgba(52,211,153,0.4)", "rgba(56,189,248,0.3)"]
        : ["rgba(244,114,182,0.38)", "rgba(129,140,248,0.34)"];
      colors.forEach((c, i) => {
        ctx.beginPath();
        const y0 = canvas.height * (0.3 + i * 0.14);
        ctx.moveTo(0, y0);
        for (let x = 0; x <= canvas.width; x += 24) {
          ctx.lineTo(x, y0 + Math.sin(x * 0.005 + t + i) * 52);
        }
        ctx.lineTo(canvas.width, 0);
        ctx.lineTo(0, 0);
        ctx.fillStyle = c;
        ctx.fill();
      });
      frame = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); };
  }, [paletteIdx]);

  return (
    <section className="relative h-screen overflow-hidden bg-[#05080d] text-white p-10 flex flex-col justify-between">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="relative z-10 flex justify-between text-xs tracking-widest">
        <span>AURORA STUDIO</span>
        <button onClick={() => setPaletteIdx((p) => (p + 1) % 2)}>Shift Palette</button>
      </div>
      <div className="relative z-10 max-w-2xl">
        <h1 className="text-6xl font-semibold tracking-tight">Taste is visible in the first five seconds.</h1>
      </div>
    </section>
  );
}`,
    prompt: `Build a dark, atmospheric Hero Section template called "Aurora":
- Full-viewport Canvas 2D animated aurora ribbons layered over #05080d with gentle pointer reactivity.
- Top bar with studio wordmark and minimal links.
- Settling entrance animation for kicker, large mixed sans/italic-serif headline, muted lead copy, and primary/palette-toggle buttons.`,
  },
  {
    id: "selene",
    title: "SELENE",
    section: "templates",
    category: "Landing Page",
    originTier: "free-inspired",
    gradient: "linear-gradient(135deg, #090b10 0%, #1e293b 55%, #64748b 100%)",
    subtitle: "Lunar expedition parallax & trajectory",
    description:
      "A scroll-driven space mission landing page with multi-depth lunar horizon parallax, an animated SVG trajectory drawing to 384,400 km, and mission stages.",
    madeFor: ["Aerospace & deep-tech launches", "Interactive editorial stories", "Product reveal narratives"],
    stack: ["HTML5", "SVG Path", "Scroll Parallax", "Vanilla JS"],
    hint: "Scroll down inside the preview to scrub the Earthrise parallax and lunar flight trajectory.",
    html: `<div class="selene-page">
  <section class="stage">
    <div class="hud">
      <span>MISSION // SELENE-04</span>
      <span id="km-readout">000,000 KM</span>
    </div>
    <div class="planet-wrap">
      <div class="earth" id="earth"></div>
      <div class="moon" id="moon"></div>
    </div>
    <svg class="trajectory" viewBox="0 0 800 220" fill="none">
      <path id="flight-path" d="M 70 175 Q 400 10 730 95" stroke="#93c5fd" stroke-width="2" stroke-dasharray="900" stroke-dashoffset="900" />
      <circle cx="70" cy="175" r="5" fill="#60a5fa" />
      <circle cx="730" cy="95" r="6" fill="#f8fafc" />
    </svg>
    <div class="titles">
      <h1>384,400 km to quiet orbit.</h1>
      <p>Scroll to traverse trans-lunar injection, descent burn, and surface touchdown.</p>
    </div>
    <div class="mission-cards" id="cards">
      <article><strong>01 / TLI Burn</strong><p>Escape velocity achieved at +02:44:10 MET.</p></article>
      <article><strong>02 / Lunar Capture</strong><p>Polar orbit insertion above Mare Tranquillitatis.</p></article>
      <article><strong>03 / Touchdown</strong><p>Autonomous lidar landing within 12m target ellipse.</p></article>
    </div>
  </section>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #04060a; color: #f1f5f9; font-family: system-ui, sans-serif; }
.selene-page { height: 260vh; background: radial-gradient(circle at 50% 10%, #111827, #04060a 65%); }
.stage { position: sticky; top: 0; height: 100vh; padding: 28px 36px; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; }
.hud { display: flex; justify-content: space-between; font-family: monospace; font-size: 13px; color: #93c5fd; z-index: 3; }
.planet-wrap { position: absolute; inset: 0; pointer-events: none; }
.earth { position: absolute; left: -40px; bottom: -80px; width: 280px; height: 280px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #60a5fa, #1d4ed8 55%, #020617); box-shadow: 0 0 80px rgba(59,130,246,0.4); }
.moon { position: absolute; right: 6%; top: 14%; width: 170px; height: 170px; border-radius: 50%; background: radial-gradient(circle at 30% 30%, #f8fafc, #94a3b8 60%, #1e293b); box-shadow: 0 0 60px rgba(226,232,240,0.2); }
.trajectory { position: relative; z-index: 2; width: 100%; max-width: 780px; margin: 0 auto; }
.titles { position: relative; z-index: 2; max-width: 600px; }
h1 { font-size: clamp(2rem, 4.5vw, 3.6rem); letter-spacing: -0.03em; margin-bottom: 10px; }
.titles p { color: #94a3b8; }
.mission-cards { position: relative; z-index: 2; display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.mission-cards article { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12); border-radius: 12px; padding: 14px; font-size: 13px; transition: border-color 0.2s, transform 0.2s; }
.mission-cards article.lit { border-color: #93c5fd; transform: translateY(-4px); }
.mission-cards p { color: #94a3b8; margin-top: 6px; }
@media (max-width: 768px) {
  .stage { padding: 20px 16px; }
  .mission-cards { grid-template-columns: 1fr; gap: 10px; }
  .earth { width: 180px; height: 180px; }
  .moon { width: 110px; height: 110px; }
}`,
    js: `const path = document.getElementById("flight-path");
const km = document.getElementById("km-readout");
const earth = document.getElementById("earth");
const moon = document.getElementById("moon");
const cards = Array.from(document.querySelectorAll("#cards article"));
function onScroll() {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const p = Math.min(1, Math.max(0, window.scrollY / max));
  path.style.strokeDashoffset = String(900 * (1 - p));
  km.textContent = Math.round(p * 384400).toLocaleString().padStart(7, "0") + " KM";
  earth.style.transform = \`translateY(\${p * 60}px) scale(\${1 - p * 0.15})\`;
  moon.style.transform = \`translateY(\${-p * 40}px) scale(\${1 + p * 0.22})\`;
  cards.forEach((c, idx) => c.classList.toggle("lit", p >= (idx + 1) / 3.4));
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();`,
    react: `import { useEffect, useState } from "react";

export default function SeleneLanding() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, window.scrollY / max));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div style={{ height: "240vh", background: "#04060a", color: "#fff" }}>
      <div className="sticky top-0 h-screen p-10 flex flex-col justify-between">
        <div className="font-mono text-blue-300">{Math.round(progress * 384400).toLocaleString()} KM</div>
        <h1 className="text-5xl font-bold">384,400 km to quiet orbit.</h1>
      </div>
    </div>
  );
}`,
    prompt: `Build a scroll-driven lunar landing page called "SELENE":
- Sticky viewport inside a 260vh scroll container.
- Parallax Earth and Moon spheres that scale and shift as you scroll.
- SVG quadratic trajectory curve drawn via strokeDashoffset and a live kilometer counter reaching 384,400 km.`,
  },
  {
    id: "glacier",
    title: "Glacier",
    section: "templates",
    category: "Hero Section",
    originTier: "free-inspired",
    gradient: "linear-gradient(135deg, #0f172a 0%, #334155 50%, #cbd5e1 100%)",
    subtitle: "Slow monumental alpine parallax",
    description:
      "Deliberate, heavyweight scroll and pointer motion over layered crystalline ridges for brands that project permanence and quiet authority.",
    madeFor: ["Infrastructure & security platforms", "Architecture & industrial brands", "B2B enterprise heroes"],
    stack: ["HTML5", "CSS 3D", "SVG Ridges", "Vanilla JS"],
    hint: "Move your cursor slowly or scroll inside the frame to glide across the glacial layers.",
    html: `<section class="glacier">
  <div class="mist"></div>
  <svg class="ridge r3" viewBox="0 0 1200 400" preserveAspectRatio="none"><path d="M0,400 L0,230 L180,140 L370,220 L590,90 L820,200 L1020,120 L1200,190 L1200,400 Z" fill="#1e293b"/></svg>
  <svg class="ridge r2" viewBox="0 0 1200 400" preserveAspectRatio="none"><path d="M0,400 L0,270 L240,180 L470,260 L700,150 L960,240 L1200,170 L1200,400 Z" fill="#0f172a"/></svg>
  <svg class="ridge r1" viewBox="0 0 1200 400" preserveAspectRatio="none"><path d="M0,400 L0,320 L310,240 L620,310 L900,220 L1200,290 L1200,400 Z" fill="#060911"/></svg>
  <div class="copy">
    <span class="tag">CORE INFRASTRUCTURE</span>
    <h1>Built to remain unmoved.</h1>
    <p>Slow, deliberate motion calibrated for platforms measured in decades, not sprints.</p>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #0b1120; color: #f8fafc; font-family: system-ui, sans-serif; overflow: hidden; }
.glacier { position: relative; height: 100vh; height: 100dvh; display: grid; place-items: center; text-align: center; overflow: hidden; background: linear-gradient(180deg, #94a3b8 0%, #334155 45%, #060911 100%); }
.mist { position: absolute; inset: 0; background: radial-gradient(circle at 50% 25%, rgba(255,255,255,0.35), transparent 60%); pointer-events: none; }
.ridge { position: absolute; bottom: 0; left: -4%; width: 108%; height: 65%; transition: transform 0.6s cubic-bezier(.16,1,.3,1); }
.copy { position: relative; z-index: 4; max-width: 640px; padding: 24px; margin-top: -80px; }
.tag { font-family: monospace; font-size: 12px; letter-spacing: 0.2em; color: #e2e8f0; display: block; margin-bottom: 14px; }
h1 { font-size: clamp(2.4rem, 5vw, 4.2rem); letter-spacing: -0.03em; margin-bottom: 14px; }
p { color: #cbd5e1; line-height: 1.6; }
@media (max-width: 640px) {
  .copy { padding: 18px; margin-top: -32px; }
}`,
    js: `const r1 = document.querySelector(".r1");
const r2 = document.querySelector(".r2");
const r3 = document.querySelector(".r3");
window.addEventListener("pointermove", (e) => {
  const nx = (e.clientX / window.innerWidth - 0.5) * 2;
  const ny = (e.clientY / window.innerHeight - 0.5) * 2;
  r3.style.transform = \`translate(\${nx * 10}px, \${ny * 6}px)\`;
  r2.style.transform = \`translate(\${nx * 20}px, \${ny * 12}px)\`;
  r1.style.transform = \`translate(\${nx * 32}px, \${ny * 18}px)\`;
});`,
    react: `import { useState } from "react";

export default function GlacierHero() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  return (
    <section
      onMouseMove={(e) => setOffset({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 })}
      className="relative h-screen grid place-items-center bg-slate-900 text-white overflow-hidden"
    >
      <div style={{ transform: \`translate(\${offset.x * 24}px, \${offset.y * 14}px)\` }} className="text-center">
        <h1 className="text-6xl font-bold tracking-tight">Built to remain unmoved.</h1>
      </div>
    </section>
  );
}`,
    prompt: `Create a "Glacier" parallax hero section with 3 layered SVG mountain ridges over a cool slate gradient, shifting subtly with pointer depth.`,
  },
  {
    id: "monsoon",
    title: "Monsoon",
    section: "templates",
    category: "Hero Section",
    originTier: "free-inspired",
    gradient: "linear-gradient(135deg, #030712 0%, #1e1b4b 55%, #38bdf8 100%)",
    subtitle: "Atmospheric storm-front rain hero",
    description:
      "Slanted rain streaks, wind drift, and clickable thunder flashes drive a dramatic reveal for high-anticipation product launches.",
    madeFor: ["Waitlist & launch pages", "Developer tools", "Music & event promos"],
    stack: ["HTML5", "Canvas 2D", "Physics", "Vanilla JS"],
    hint: "Click anywhere in the storm to trigger a lightning flash, or move horizontally to change wind angle.",
    html: `<section class="monsoon">
  <canvas id="rain"></canvas>
  <div class="flash" id="flash"></div>
  <div class="center">
    <p class="eyebrow">INCOMING RELEASE &middot; CLICK FOR THUNDER</p>
    <h1>Something heavy is rolling in.</h1>
    <button id="notify-btn">Join the storm waitlist</button>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #030712; color: #fff; font-family: system-ui, sans-serif; overflow: hidden; }
.monsoon { position: relative; height: 100vh; height: 100dvh; display: grid; place-items: center; cursor: crosshair; overflow: hidden; }
#rain { position: absolute; inset: 0; width: 100%; height: 100%; }
.flash { position: absolute; inset: 0; background: #e0f2fe; opacity: 0; pointer-events: none; transition: opacity 0.15s ease; }
.center { position: relative; z-index: 3; text-align: center; padding: 24px; max-width: 680px; }
.eyebrow { font-family: monospace; font-size: 12px; letter-spacing: 0.18em; color: #7dd3fc; margin-bottom: 14px; }
h1 { font-size: clamp(2.4rem, 5vw, 4.3rem); letter-spacing: -0.03em; margin-bottom: 24px; }
button { background: #fff; color: #030712; border: none; padding: 13px 26px; border-radius: 999px; font-weight: 700; cursor: pointer; }
@media (max-width: 640px) {
  .center { padding: 18px; }
  button { width: 100%; max-width: 280px; }
}`,
    js: `const c = document.getElementById("rain");
const ctx = c.getContext("2d");
const flash = document.getElementById("flash");
let w, h, wind = 3;
const drops = [];
function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
window.addEventListener("resize", resize);
resize();
for (let i = 0; i < 220; i++) drops.push({ x: Math.random() * 2000, y: Math.random() * 1000, l: 12 + Math.random() * 24, v: 10 + Math.random() * 12 });
window.addEventListener("pointermove", (e) => { wind = (e.clientX / w - 0.5) * 14; });
window.addEventListener("click", () => {
  flash.style.opacity = "0.35";
  setTimeout(() => { flash.style.opacity = "0"; }, 90);
});
function loop() {
  ctx.fillStyle = "rgba(3, 7, 18, 0.35)";
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = "rgba(125, 211, 252, 0.45)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (const d of drops) {
    ctx.moveTo(d.x, d.y);
    ctx.lineTo(d.x + wind, d.y + d.l);
    d.x += wind * 0.5;
    d.y += d.v;
    if (d.y > h) { d.y = -30; d.x = Math.random() * w; }
    if (d.x > w) d.x = 0;
    if (d.x < 0) d.x = w;
  }
  ctx.stroke();
  requestAnimationFrame(loop);
}
loop();`,
    react: `import { useEffect, useRef } from "react";
export default function MonsoonHero() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d");
    c.width = innerWidth; c.height = innerHeight;
    const drops = Array.from({ length: 180 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, v: 12 + Math.random() * 8 }));
    let raf;
    const tick = () => {
      ctx.fillStyle = "rgba(3,7,18,0.35)"; ctx.fillRect(0, 0, c.width, c.height);
      ctx.strokeStyle = "rgba(125,211,252,0.45)";
      ctx.beginPath();
      drops.forEach((d) => { ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + 3, d.y + 18); d.y += d.v; if (d.y > c.height) d.y = -20; });
      ctx.stroke();
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);
  return <section className="relative h-screen bg-[#030712]"><canvas ref={ref} className="absolute inset-0" /></section>;
}`,
    prompt: `Build a "Monsoon" atmospheric storm hero: Canvas 2D slanted rain particles whose wind angle reacts to pointer X, plus click-triggered lightning flashes.`,
  },
  {
    id: "otis",
    title: "Otis",
    section: "templates",
    category: "Hero Section",
    originTier: "free-inspired",
    gradient: "linear-gradient(135deg, #fef08a 0%, #f97316 55%, #dc2626 100%)",
    subtitle: "Interactive elastic taffy character hero",
    description:
      "A playful portfolio hero with a stretchy character face you can grab and pull like taffy — springing back with changing expressions and a patience meter.",
    madeFor: ["Character designers & illustrators", "Playful creative portfolios", "Interactive brand mascots"],
    stack: ["HTML5", "Canvas 2D", "Spring Physics", "Vanilla JS"],
    hint: "Grab Otis's face and drag it in any direction, then release to watch the elastic spring snap!",
    html: `<section class="otis-stage">
  <header>
    <strong>OTIS.STUDIO</strong>
    <div class="meter-wrap">Patience <div class="meter"><span id="patience-bar"></span></div></div>
  </header>
  <canvas id="otis-canvas"></canvas>
  <p class="caption">Grab and stretch Otis — pull too much and he gets annoyed.</p>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #fffbeb; color: #1c1917; font-family: system-ui, sans-serif; overflow: hidden; user-select: none; }
.otis-stage { height: 100vh; display: flex; flex-direction: column; justify-content: space-between; padding: 24px 32px; }
header { display: flex; justify-content: space-between; align-items: center; }
.meter-wrap { display: flex; align-items: center; gap: 10px; font-weight: 600; font-size: 13px; }
.meter { width: 140px; height: 10px; background: #fde68a; border-radius: 999px; overflow: hidden; border: 1px solid #1c1917; }
#patience-bar { display: block; width: 100%; height: 100%; background: #16a34a; transition: width 0.2s, background 0.2s; }
#otis-canvas { flex: 1; width: 100%; cursor: grab; }
#otis-canvas:active { cursor: grabbing; }
.caption { text-align: center; font-size: 14px; font-weight: 500; color: #57534e; }
@media (max-width: 640px) {
  .otis-stage { padding: 16px; }
  header { flex-wrap: wrap; gap: 8px; }
  .meter { width: 100px; }
}`,
    js: `const canvas = document.getElementById("otis-canvas");
const ctx = canvas.getContext("2d");
const bar = document.getElementById("patience-bar");
let w, h, cx, cy, px = 0, py = 0, vx = 0, vy = 0, dragging = false, patience = 100;
function resize() {
  w = canvas.width = canvas.clientWidth;
  h = canvas.height = canvas.clientHeight;
  cx = w / 2; cy = h / 2;
}
window.addEventListener("resize", resize);
resize();
canvas.addEventListener("pointerdown", (e) => {
  const r = canvas.getBoundingClientRect();
  const dx = e.clientX - r.left - (cx + px);
  const dy = e.clientY - r.top - (cy + py);
  if (Math.hypot(dx, dy) < 110) dragging = true;
});
window.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  const r = canvas.getBoundingClientRect();
  px = Math.max(-180, Math.min(180, e.clientX - r.left - cx));
  py = Math.max(-140, Math.min(140, e.clientY - r.top - cy));
  patience = Math.max(0, patience - 0.5);
});
window.addEventListener("pointerup", () => { dragging = false; });
function draw() {
  if (!dragging) {
    vx = (vx - px * 0.16) * 0.78;
    vy = (vy - py * 0.16) * 0.78;
    px += vx; py += vy;
    patience = Math.min(100, patience + 0.12);
  }
  bar.style.width = patience + "%";
  bar.style.background = patience < 35 ? "#dc2626" : patience < 65 ? "#f59e0b" : "#16a34a";
  ctx.clearRect(0, 0, w, h);
  const red = Math.round((100 - patience) * 1.1);
  // Taffy neck/body stretch
  ctx.fillStyle = \`rgb(\${250}, \${204 - red}, \${120 - Math.round(red * 0.5)})\`;
  ctx.strokeStyle = "#1c1917";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(cx + px * 0.5, cy + py * 0.5, 95 + Math.abs(px) * 0.25, 95 + Math.abs(py) * 0.25, Math.atan2(py, px), 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  // Eyes
  const fx = cx + px, fy = cy + py;
  [-28, 28].forEach((ex) => {
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(fx + ex, fy - 14, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1c1917"; ctx.beginPath(); ctx.arc(fx + ex + px * 0.04, fy - 14 + py * 0.04, 6, 0, Math.PI * 2); ctx.fill();
  });
  // Mouth changes with patience
  ctx.beginPath();
  if (patience > 40) ctx.arc(fx, fy + 16, 26, 0.15, Math.PI - 0.15);
  else ctx.arc(fx, fy + 38, 22, Math.PI + 0.2, -0.2);
  ctx.stroke();
  requestAnimationFrame(draw);
}
draw();`,
    react: `export default function OtisPortfolio() {
  return (
    <div className="h-screen bg-amber-50 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-stone-900">OTIS.STUDIO — Interactive Spring Mascot</h1>
      <p className="text-stone-600 mt-2">Use the standalone HTML/JS Canvas spring simulation for full pointer stretch physics.</p>
    </div>
  );
}`,
    prompt: `Build "Otis", a playful character portfolio hero: warm cream background, a spring-physics Canvas 2D cartoon face users can grab and stretch like taffy, flushing red as a Patience meter depletes.`,
  },
  {
    id: "fluxora",
    title: "Fluxora",
    section: "templates",
    category: "Landing Page",
    originTier: "free-inspired",
    gradient: "linear-gradient(135deg, #1c1208 0%, #78350f 52%, #f59e0b 100%)",
    subtitle: "Amber spotlight editorial agency page",
    description:
      "Warm amber raking light paired with editorial serif-italic contrast and stacked case-study proof cards.",
    madeFor: ["Creative & brand agencies", "Editorial product studios", "Design consultancies"],
    stack: ["HTML5", "CSS Spotlight", "Typography", "Vanilla JS"],
    hint: "Move your cursor to sweep the warm amber spotlight across the editorial headline and proof grid.",
    html: `<main class="fluxora">
  <div class="spotlight" id="spot"></div>
  <section class="hero">
    <p class="eyebrow">FLUXORA &mdash; INDEPENDENT STUDIO</p>
    <h1>Software feels better when <em>people</em> shape the edge.</h1>
    <p class="sub">An editorial agency template combining raking amber light, serif accents, and stacked proof below the fold.</p>
  </section>
  <section class="proof">
    <article><span>01</span><h3>+184% Conversion</h3><p>Checkout redesign for Nordik Roasters</p></article>
    <article><span>02</span><h3>0.4s First Paint</h3><p>Motion architecture for Velo Labs</p></article>
    <article><span>03</span><h3>12 Awards</h3><p>Recognized for interactive web craft</p></article>
  </section>
</main>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #0c0907; color: #fef3c7; font-family: system-ui, sans-serif; min-height: 100vh; }
.fluxora { position: relative; min-height: 100vh; padding: 64px 40px; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; }
.spotlight { position: fixed; inset: 0; pointer-events: none; background: radial-gradient(520px circle at 50% 35%, rgba(245,158,11,0.22), transparent 65%); }
.hero, .proof { position: relative; z-index: 2; max-width: 1040px; margin: 0 auto; width: 100%; }
.eyebrow { font-family: monospace; font-size: 12px; letter-spacing: 0.18em; color: #fbbf24; margin-bottom: 18px; }
h1 { font-size: clamp(2.5rem, 5.5vw, 4.5rem); line-height: 1.04; letter-spacing: -0.03em; max-width: 820px; }
h1 em { font-family: Georgia, serif; font-style: italic; font-weight: 400; color: #fcd34d; }
.sub { margin-top: 18px; max-width: 540px; color: #d6d3d1; line-height: 1.6; }
.proof { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 48px; }
.proof article { background: rgba(255,255,255,0.03); border: 1px solid rgba(251,191,36,0.22); border-radius: 16px; padding: 22px; }
.proof span { font-family: monospace; color: #f59e0b; font-size: 12px; }
.proof h3 { margin: 10px 0 6px; font-size: 20px; }
.proof p { color: #a8a29e; font-size: 13.5px; }
@media (max-width: 768px) {
  .fluxora { padding: 36px 20px; gap: 28px; }
  .proof { grid-template-columns: 1fr; margin-top: 24px; }
}`,
    js: `const spot = document.getElementById("spot");
window.addEventListener("pointermove", (e) => {
  spot.style.background = \`radial-gradient(540px circle at \${e.clientX}px \${e.clientY}px, rgba(245,158,11,0.24), transparent 65%)\`;
});`,
    react: `import { useState } from "react";
export default function Fluxora() {
  const [pos, setPos] = useState({ x: 500, y: 240 });
  return (
    <main onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })} className="min-h-screen bg-[#0c0907] text-amber-50 p-12 relative">
      <div className="fixed inset-0 pointer-events-none" style={{ background: \`radial-gradient(540px circle at \${pos.x}px \${pos.y}px, rgba(245,158,11,0.24), transparent 65%)\` }} />
      <h1 className="text-6xl font-semibold relative z-10">Software feels better when <em className="font-serif italic text-amber-300">people</em> shape the edge.</h1>
    </main>
  );
}`,
    prompt: `Build "Fluxora": an editorial dark-amber agency landing page with a cursor-tracking radial spotlight, italic serif emphasis in the display headline, and 3 proof metric cards.`,
  },
  {
    id: "visor",
    title: "Visor",
    section: "templates",
    category: "Hero Section",
    originTier: "free-inspired",
    gradient: "linear-gradient(135deg, #e2e8f0 0%, #f8fafc 50%, #94a3b8 100%)",
    subtitle: "Crisp light-mode spatial hardware hero",
    description:
      "A bright editorial hardware hero framing a 16:9 spatial viewport behind oversized typography and three fanned feature cards.",
    madeFor: ["Hardware & AR/VR launches", "Clean light-mode SaaS", "Consumer electronics"],
    stack: ["HTML5", "CSS Transform", "Tilt Cards", "Vanilla JS"],
    hint: "Hover over the fanned cards below the 16:9 viewport frame.",
    html: `<section class="visor">
  <h1 class="giant">FUTURE VISION</h1>
  <div class="frame-16-9">
    <div class="visor-lens"><span>SPATIAL OS 2.0</span></div>
  </div>
  <div class="fan-cards">
    <article class="card c1"><strong>120Hz Optics</strong><p>Micro-OLED clarity with zero motion blur.</p></article>
    <article class="card c2"><strong>Featherweight</strong><p>210g magnesium chassis balanced for all-day wear.</p></article>
    <article class="card c3"><strong>Eye Tracking</strong><p>Sub-millisecond gaze selection without controllers.</p></article>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #f8fafc; color: #0f172a; font-family: system-ui, sans-serif; overflow: hidden; }
.visor { height: 100vh; padding: 32px 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px; overflow-x: hidden; }
.giant { font-size: clamp(2.1rem, 8vw, 5.5rem); font-weight: 800; letter-spacing: -0.04em; color: #0f172a; line-height: 0.9; text-align: center; }
.frame-16-9 { width: min(560px, 90vw); aspect-ratio: 16 / 9; border-radius: 26px; background: linear-gradient(135deg, #0f172a, #1e293b 50%, #38bdf8); display: grid; place-items: center; box-shadow: 0 28px 60px rgba(15,23,42,0.22); }
.visor-lens { padding: 14px 26px; border-radius: 999px; background: rgba(255,255,255,0.14); backdrop-filter: blur(12px); color: #fff; font-family: monospace; letter-spacing: 0.14em; border: 1px solid rgba(255,255,255,0.3); }
.fan-cards { display: flex; gap: 16px; margin-top: 8px; }
.card { width: 190px; background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 16px; box-shadow: 0 12px 28px rgba(15,23,42,0.08); transition: transform 0.25s ease; }
.c1 { transform: rotate(-5deg) translateY(8px); }
.c3 { transform: rotate(5deg) translateY(8px); }
.card:hover { transform: rotate(0deg) translateY(-6px); z-index: 3; }
.card p { font-size: 12.5px; color: #64748b; margin-top: 6px; }
@media (max-width: 768px) {
  body { overflow: auto; }
  .visor { height: auto; min-height: 100vh; padding: 28px 16px; }
  .fan-cards { flex-direction: column; width: 100%; max-width: 340px; }
  .card { width: 100%; transform: none; }
}`,
    js: `// Pure CSS hover fan physics; optional keyboard focus support
document.querySelectorAll(".card").forEach((c) => { c.tabIndex = 0; });`,
    react: `export default function VisorHero() {
  return (
    <section className="h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center gap-6">
      <h1 className="text-7xl font-extrabold tracking-tighter">FUTURE VISION</h1>
      <div className="w-[520px] aspect-video rounded-3xl bg-gradient-to-br from-slate-900 to-sky-500 shadow-2xl" />
    </section>
  );
}`,
    prompt: `Build "Visor": a clean light-mode spatial hardware hero with huge condensed display type, a rounded 16:9 dark glass viewport, and three fanned product cards beneath.`,
  },
  {
    id: "naiade",
    title: "NAÏADE",
    section: "templates",
    category: "Landing Page",
    originTier: "free-inspired",
    gradient: "linear-gradient(135deg, #06141b 0%, #11212d 55%, #4a5c6a 100%)",
    subtitle: "Scroll-camera luxury jewellery showcase",
    description:
      "A single continuous scroll-driven camera zoom touring through nocturnal pool reflections into three signature jewellery product cards.",
    madeFor: ["Luxury e-commerce & jewellery", "Lookbooks & fashion drops", "Editorial storefronts"],
    stack: ["HTML5", "Scroll Camera", "CSS Scale", "Vanilla JS"],
    hint: "Scroll down inside the preview to zoom the camera across Earring, Pendant, and Ring chapters.",
    html: `<div class="naiade-scroll">
  <div class="stage">
    <header><span>NA&Iuml;ADE</span><span id="chapter">01 / NIGHT POOL</span></header>
    <div class="camera-box" id="camera">
      <div class="ring-art"></div>
      <div class="product-card" id="pcard">
        <strong id="pname">Nocturne Pearl Earring</strong>
        <p id="pprice">&euro;480</p>
      </div>
    </div>
  </div>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #05090e; color: #f8fafc; font-family: Georgia, serif; }
.naiade-scroll { height: 280vh; }
.stage { position: sticky; top: 0; height: 100vh; padding: 28px 36px; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; background: radial-gradient(circle at 50% 45%, #122638, #05090e 70%); }
header { display: flex; justify-content: space-between; font-family: system-ui, sans-serif; font-size: 12px; letter-spacing: 0.2em; color: #cbd5e1; }
.camera-box { flex: 1; display: grid; place-items: center; position: relative; transition: transform 0.1s linear; }
.ring-art { width: 220px; height: 220px; border-radius: 50%; border: 6px solid rgba(226,232,240,0.75); box-shadow: inset 0 0 40px rgba(148,163,184,0.35), 0 0 60px rgba(186,230,253,0.22); }
.product-card { position: absolute; bottom: 28px; right: 20px; background: rgba(255,255,255,0.08); backdrop-filter: blur(14px); border: 1px solid rgba(255,255,255,0.2); padding: 16px 22px; border-radius: 14px; font-family: system-ui, sans-serif; }
.product-card p { color: #93c5fd; margin-top: 4px; font-size: 14px; }
@media (max-width: 640px) {
  .stage { padding: 18px 16px; }
  .ring-art { width: 160px; height: 160px; }
  .product-card { left: 0; right: 0; bottom: 10px; text-align: center; }
}`,
    js: `const items = [
  { ch: "01 / NIGHT POOL", name: "Nocturne Pearl Earring", price: "€480" },
  { ch: "02 / PENDANT MACRO", name: "Tidewater Pendant", price: "€620" },
  { ch: "03 / SIGNET RING", name: "Abyssal Signet Ring", price: "€890" }
];
const cam = document.getElementById("camera");
const ch = document.getElementById("chapter");
const pn = document.getElementById("pname");
const pp = document.getElementById("pprice");
window.addEventListener("scroll", () => {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const p = Math.min(1, window.scrollY / max);
  const idx = Math.min(2, Math.floor(p * 3));
  cam.style.transform = \`scale(\${1 + p * 0.55}) rotate(\${p * 18}deg)\`;
  ch.textContent = items[idx].ch;
  pn.textContent = items[idx].name;
  pp.textContent = items[idx].price;
}, { passive: true });`,
    react: `export default function NaiadeStorefront() {
  return (
    <div className="h-screen bg-[#05090e] text-white grid place-items-center font-serif">
      <div className="text-center">
        <p className="text-xs tracking-widest text-slate-400">NAÏADE</p>
        <h1 className="text-5xl mt-3">Nocturne Collection</h1>
      </div>
    </div>
  );
}`,
    prompt: `Build "NAÏADE": a scroll-camera luxury jewellery storefront with sticky viewport zoom/rotation and chapter-synced product cards.`,
  },
];
