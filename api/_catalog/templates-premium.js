export const PREMIUM_TEMPLATES = [
  {
    id: "bide",
    title: "Bide",
    section: "templates",
    category: "Hero Section",
    originTier: "premium-inspired",
    previewImage: "/assets/images/bide-koi.jpg",
    assets: ["/assets/images/bide-koi.jpg"],
    gradient: "linear-gradient(135deg, #062825 0%, #0d5c52 55%, #6ee7b7 100%)",
    subtitle: "3D jade koi pond & 25-min focus timer",
    description:
      "A tranquil 3D focus-timer hero looking down into a jade koi pond: real koi pond depth beneath animated Canvas ripples and a live 25-minute session timer.",
    madeFor: ["Focus & Pomodoro apps", "Calm productivity tools", "Interactive mindfulness pages"],
    stack: ["HTML5", "3D Scene", "Canvas Ripples", "Vanilla JS"],
    hint: "Move your cursor across the 3D koi pond and click the water to cast ripples, or click 'Cast a session' to start the 25:00 timer!",
    html: `<section class="bide-pond">
  <img src="/assets/images/bide-koi.jpg" alt="Overhead 3D koi pond" class="pond-bg" />
  <canvas id="pond"></canvas>
  <div class="ui">
    <p class="eyebrow">BIDE &middot; DEEP FOCUS</p>
    <h1>Cast one line. Let the hour <em>come to you.</em></h1>
    <p class="sub">Click anywhere on the jade surface to cast a ripple, or start a 25-minute focus session.</p>
    <div class="controls">
      <button id="cast-btn">Cast a session</button>
      <span id="timer-display">25:00</span>
    </div>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #062421; color: #ecfdf5; font-family: system-ui, sans-serif; overflow: hidden; }
.bide-pond { position: relative; height: 100vh; height: 100dvh; display: grid; place-items: center; overflow: hidden; }
.pond-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: brightness(0.86); transition: transform 0.35s ease-out; }
#pond { position: absolute; inset: 0; width: 100%; height: 100%; cursor: pointer; z-index: 1; }
.ui { position: relative; z-index: 2; text-align: center; padding: 28px 34px; background: rgba(6, 36, 33, 0.52); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.25); border-radius: 24px; max-width: 560px; pointer-events: auto; }
.eyebrow { font-family: monospace; font-size: 12px; letter-spacing: 0.18em; color: #a7f3d0; margin-bottom: 10px; }
h1 { font-family: Georgia, serif; font-size: clamp(2rem, 4vw, 3.1rem); letter-spacing: -0.02em; margin-bottom: 10px; font-weight: 400; }
.sub { color: #d1fae5; font-size: 14px; line-height: 1.5; margin-bottom: 20px; }
.controls { display: flex; align-items: center; justify-content: center; gap: 16px; }
#cast-btn { background: #ffffff; color: #052e2b; border: none; padding: 12px 22px; border-radius: 999px; font-weight: 700; cursor: pointer; }
#timer-display { font-family: monospace; font-size: 22px; font-weight: 700; color: #ffffff; }
@media (max-width: 640px) {
  .bide-pond { padding: 16px; }
  .ui { padding: 22px 18px; border-radius: 18px; width: 100%; }
  .controls { flex-wrap: wrap; gap: 12px; }
}`,
    js: `const canvas = document.getElementById("pond");
const bg = document.querySelector(".pond-bg");
const ctx = canvas.getContext("2d");
let w, h;
const ripples = [];
function resize() { w = canvas.width = innerWidth; h = canvas.height = innerHeight; }
window.addEventListener("resize", resize);
resize();
canvas.addEventListener("pointermove", (e) => {
  const nx = (e.clientX / w - 0.5) * 18, ny = (e.clientY / h - 0.5) * 18;
  bg.style.transform = \`scale(1.06) translate(\${-nx}px, \${-ny}px)\`;
});
canvas.addEventListener("click", (e) => { ripples.push({ x: e.clientX, y: e.clientY, r: 6, a: 0.95 }); });

let secs = 1500, running = false, iv = null;
const btn = document.getElementById("cast-btn");
const disp = document.getElementById("timer-display");
btn.addEventListener("click", (e) => {
  e.stopPropagation();
  running = !running;
  btn.textContent = running ? "Reel in" : "Cast a session";
  if (running && !iv) {
    iv = setInterval(() => {
      if (!running) return;
      if (secs > 0) secs--;
      const m = String(Math.floor(secs / 60)).padStart(2, "0");
      const s = String(secs % 60).padStart(2, "0");
      disp.textContent = \`\${m}:\${s}\`;
    }, 1000);
  }
});

function loop() {
  ctx.clearRect(0, 0, w, h);
  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += 2.1; rp.a -= 0.012;
    if (rp.a <= 0) { ripples.splice(i, 1); continue; }
    ctx.strokeStyle = \`rgba(255, 255, 255, \${rp.a})\`;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); ctx.stroke();
  }
  requestAnimationFrame(loop);
}
loop();`,
    react: `import { useState, useEffect } from "react";
export default function BidePond() {
  const [seconds, setSeconds] = useState(1500);
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [active]);
  return (
    <section className="h-screen bg-[#062421] text-emerald-50 grid place-items-center">
      <div className="text-center p-8 rounded-3xl border border-emerald-300/25 bg-emerald-950/60">
        <h1 className="text-4xl font-bold mb-4">Still water, sharper mind.</h1>
        <button onClick={() => setActive(!active)} className="px-6 py-3 rounded-full bg-emerald-300 text-emerald-950 font-bold">
          {active ? "Reel in" : "Cast a session"} ({Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")})
        </button>
      </div>
    </section>
  );
}`,
    prompt: `Build "Bide": a serene focus-timer hero over a jade koi pond Canvas 2D simulation. Koi steer smoothly toward the pointer, clicking creates expanding water ripples, and a glass card toggles a 25:00 focus countdown.`,
  },
  {
    id: "apricity",
    title: "Apricity",
    section: "templates",
    category: "Hero Section",
    originTier: "premium-inspired",
    previewImage: "/assets/images/apricity-bottle.jpg",
    assets: ["/assets/images/apricity-bottle.jpg"],
    gradient: "linear-gradient(135deg, #f97316 0%, #fb7185 52%, #a855f7 100%)",
    subtitle: "3D glass bottle sparkling drinks hero",
    description:
      "A vibrant beverage hero where a 3D condensation-beaded glass bottle floats over giant cuvée typography with 4 instant flavour colour wipes.",
    madeFor: ["Beverage & CPG brands", "Sparkling drink launches", "Interactive e-commerce heroes"],
    stack: ["HTML5", "3D Product Render", "CSS Blend", "Vanilla JS"],
    hint: "Move your cursor to tilt the 3D bottle, and click the 4 flavours below to wipe the backdrop!",
    html: `<section class="apricity" id="stage">
  <div class="giant-word" id="word">MIMOSA</div>
  <img src="/assets/images/apricity-bottle.jpg" alt="3D Sparkling Bottle" class="bottle-img" id="bottle" />
  <div class="flavours">
    <button data-f="0" class="active">Mimosa</button>
    <button data-f="1">Yuzu Mint</button>
    <button data-f="2">Fig Berry</button>
    <button data-f="3">Blood Orange</button>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { font-family: system-ui, sans-serif; overflow: hidden; }
.apricity { height: 100vh; height: 100dvh; display: grid; place-items: center; position: relative; overflow: hidden; transition: background 0.55s ease; background: #1e162e; color: #fef08a; perspective: 1000px; }
.giant-word { font-size: clamp(2.8rem, 17vw, 13rem); font-weight: 900; letter-spacing: -0.05em; user-select: none; transition: transform 0.35s ease; z-index: 1; }
.bottle-img { position: absolute; width: min(620px, 78vw); border-radius: 28px; mix-blend-mode: lighten; pointer-events: none; z-index: 2; transition: transform 0.18s ease-out, filter 0.45s ease; filter: drop-shadow(0 24px 48px rgba(0,0,0,0.55)); }
.flavours { position: absolute; bottom: 28px; z-index: 3; display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; padding: 0 16px; max-width: 100%; }
.flavours button { background: rgba(255,255,255,0.12); color: #fff; border: 1px solid rgba(255,255,255,0.3); padding: 9px 16px; border-radius: 999px; font-weight: 600; cursor: pointer; }
.flavours button.active { background: #fff; color: #111; }
@media (max-width: 640px) {
  .apricity { padding: 16px; }
  .bottle-img { width: min(340px, 86vw); }
  .flavours { bottom: 18px; }
  .flavours button { padding: 8px 13px; font-size: 13px; }
}`,
    js: `const themes = [
  { bg: "#1e162e", word: "MIMOSA", txt: "#fde047", hue: "0deg" },
  { bg: "#132e1a", word: "YUZU", txt: "#bef264", hue: "48deg" },
  { bg: "#2e1036", word: "FIGUE", txt: "#f0abfc", hue: "260deg" },
  { bg: "#3b120c", word: "ORANGE", txt: "#fb923c", hue: "-25deg" }
];
const stage = document.getElementById("stage"), word = document.getElementById("word"), bottle = document.getElementById("bottle");
stage.addEventListener("pointermove", (e) => {
  const nx = (e.clientX / innerWidth - 0.5) * 18, ny = (e.clientY / innerHeight - 0.5) * 14;
  bottle.style.transform = \`rotateY(\${nx}deg) rotateX(\${-ny}deg) scale(1.03)\`;
});
document.querySelectorAll(".flavours button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".flavours button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const t = themes[Number(btn.dataset.f)];
    stage.style.background = t.bg; stage.style.color = t.txt;
    bottle.style.filter = \`hue-rotate(\${t.hue}) drop-shadow(0 24px 48px rgba(0,0,0,0.55))\`;
    word.style.transform = "scale(1.06)";
    setTimeout(() => { word.textContent = t.word; word.style.transform = "scale(1)"; }, 150);
  });
});`,
    react: `import { useState } from "react";
const FLAVORS = [
  { name: "Blood Orange", bg: "#ea580c", word: "ORANGE" },
  { name: "Yuzu Mint", bg: "#65a30d", word: "YUZU" },
  { name: "Fig Berry", bg: "#7e22ce", word: "FIGUE" },
  { name: "White Peach", bg: "#e11d48", word: "PEACH" }
];
export default function ApricityHero() {
  const [idx, setIdx] = useState(0);
  return (
    <section style={{ background: FLAVORS[idx].bg }} className="h-screen grid place-items-center text-white relative transition-colors duration-500">
      <h1 className="text-8xl font-black">{FLAVORS[idx].word}</h1>
      <div className="absolute bottom-8 flex gap-2">
        {FLAVORS.map((f, i) => <button key={f.name} onClick={() => setIdx(i)} className="px-4 py-2 rounded-full bg-white text-black text-sm font-semibold">{f.name}</button>)}
      </div>
    </section>
  );
}`,
    prompt: `Build "Apricity": a sparkling beverage hero with giant bold cuvée typography behind a tilted frosted-glass bottle with sloshing liquid and 4 clickable flavour color wipes.`,
  },
  {
    id: "ember-crumb",
    title: "Ember & Crumb",
    section: "templates",
    category: "Landing Page",
    originTier: "premium-inspired",
    previewImage: "/assets/images/ember-cookie.jpg",
    assets: ["/assets/images/ember-cookie.jpg"],
    gradient: "linear-gradient(135deg, #27150a 0%, #78350f 52%, #fbbf24 100%)",
    subtitle: "3D studio cookie bakehouse landing page",
    description:
      "A warm editorial bakery landing page featuring an overhead 3D studio cookie visual alongside scroll-choreographed baking chapters.",
    madeFor: ["Artisan bakeries & cafes", "Food & dessert brands", "Editorial product pages"],
    stack: ["HTML5", "3D Product Visual", "Scroll Chapters", "Vanilla JS"],
    hint: "Scroll down inside the preview to rotate the overhead cookie and step through the bakehouse chapters!",
    html: `<div class="bake-scroll">
  <section class="bake-stage">
    <div class="copy">
      <p class="kicker">EMBER &amp; CRUMB BAKEHOUSE</p>
      <h1 id="step-title">Start with the <em>crumb.</em></h1>
      <p id="step-desc">Brown-butter dough rested thirty-six hours, baked until the edges crisp and the center stays warm.</p>
      <div class="cta-row"><button id="build-btn">Build your box &rarr;</button></div>
    </div>
    <div class="cookie-wrap">
      <img src="/assets/images/ember-cookie.jpg" alt="Artisan dark chocolate cookie" id="cookie-img" />
    </div>
  </section>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #f5efe6; color: #1f140e; font-family: system-ui, sans-serif; }
.bake-scroll { height: 240vh; }
.bake-stage { position: sticky; top: 0; height: 100vh; display: grid; grid-template-columns: 1fr 1fr; align-items: center; padding: 40px 52px; gap: 28px; }
.kicker { font-family: monospace; font-size: 12px; letter-spacing: 0.16em; color: #9a3412; margin-bottom: 12px; }
h1 { font-family: Georgia, serif; font-size: clamp(2.6rem, 5vw, 4.4rem); line-height: 1.02; margin-bottom: 14px; }
h1 em { color: #b45309; font-style: italic; font-weight: 400; }
.copy p { color: #57534e; line-height: 1.65; max-width: 440px; margin-bottom: 24px; }
#build-btn { background: #1f140e; color: #fff; border: none; padding: 12px 22px; border-radius: 999px; font-weight: 600; cursor: pointer; }
.cookie-wrap { display: grid; place-items: center; }
#cookie-img { width: min(440px, 85%); border-radius: 50%; mix-blend-mode: multiply; transition: transform 0.15s ease-out; }
@media (max-width: 768px) {
  .bake-stage { grid-template-columns: 1fr; padding: 24px 20px; text-align: center; height: auto; min-height: 100vh; }
  .copy p { margin-left: auto; margin-right: auto; }
  #cookie-img { width: min(260px, 72vw); }
}`,
    js: `const img = document.getElementById("cookie-img"), title = document.getElementById("step-title"), desc = document.getElementById("step-desc");
window.addEventListener("scroll", () => {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const p = Math.min(1, window.scrollY / max);
  img.style.transform = \`rotate(\${p * 65}deg) scale(\${1 + p * 0.16})\`;
  if (p < 0.35) { title.innerHTML = "Start with the <em>crumb.</em>"; desc.textContent = "Brown-butter dough rested thirty-six hours, baked until the edges crisp."; }
  else if (p < 0.7) { title.innerHTML = "72% dark <em>cacao.</em>"; desc.textContent = "Hand-chopped bittersweet shards folded straight into warm dough."; }
  else { title.innerHTML = "Flaky sea <em>salt.</em>"; desc.textContent = "Finished with Maldon salt crystals fresh off the stone deck."; }
}, { passive: true });`,
    react: `export default function EmberCrumb() {
  return (
    <section className="h-screen bg-[#1a0f08] text-amber-50 grid place-items-center p-10">
      <h1 className="text-5xl font-serif">Ember &amp; Crumb — Scroll Bakehouse</h1>
    </section>
  );
}`,
    prompt: `Build "Ember & Crumb": a scroll-assembled s'more bakehouse landing page where cookie, dark chocolate, toasted marshmallow, and top wafer layers drop onto a plate as the user scrolls.`,
  },
  {
    id: "saanjh",
    title: "saanjh",
    section: "templates",
    category: "Hero Section",
    originTier: "premium-inspired",
    previewImage: "/assets/images/saanjh-palace.jpg",
    assets: ["/assets/images/saanjh-palace.jpg"],
    gradient: "linear-gradient(135deg, #1e1b4b 0%, #9d174d 50%, #f59e0b 100%)",
    subtitle: "3D dusk lake palace with clickable floating diyas",
    description:
      "A warm 3D dusk hero on Lake Pichola featuring a serene palace scene over rippling water and click-to-float glowing diya lanterns.",
    madeFor: ["Hospitality & boutique hotels", "Cultural & travel sites", "Atmospheric hero scenes"],
    stack: ["HTML5", "3D Scene", "Canvas Diyas", "Vanilla JS"],
    hint: "Click on the lake water to float a glowing diya lantern, and move your pointer to shift parallax depth.",
    html: `<section class="saanjh">
  <img src="/assets/images/saanjh-palace.jpg" alt="Lake Pichola Palace at dusk" class="palace-bg" />
  <canvas id="lake"></canvas>
  <div class="palace-copy">
    <p>LAKE PICHOLA &middot; CLICK WATER TO FLOAT A DIYA</p>
    <h1>UDAIPUR</h1>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #1e1024; color: #fff7ed; font-family: Georgia, serif; overflow: hidden; }
.saanjh { position: relative; height: 100vh; height: 100dvh; cursor: pointer; overflow: hidden; }
.palace-bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s ease-out; }
#lake { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; }
.palace-copy { position: relative; z-index: 2; text-align: center; padding: 38px 16px 0; pointer-events: none; }
.palace-copy p { font-family: monospace; font-size: 11px; letter-spacing: 0.2em; color: #fef3c7; text-shadow: 0 2px 10px rgba(0,0,0,0.6); }
h1 { font-size: clamp(2.4rem, 11vw, 8.2rem); letter-spacing: 0.14em; color: rgba(255,251,235,0.92); text-shadow: 0 12px 40px rgba(0,0,0,0.45); }
@media (max-width: 640px) {
  .palace-copy { padding-top: 24px; }
  h1 { letter-spacing: 0.08em; }
}`,
    js: `const c = document.getElementById("lake"), bg = document.querySelector(".palace-bg"), ctx = c.getContext("2d");
let w, h, t = 0;
const diyas = [{ x: 220, y: 0.74, s: 1 }, { x: 480, y: 0.78, s: 0.85 }, { x: 720, y: 0.72, s: 0.9 }];
function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
window.addEventListener("resize", resize); resize();
c.addEventListener("pointermove", (e) => {
  bg.style.transform = \`scale(1.05) translate(\${(0.5 - e.clientX / w) * 16}px, \${(0.5 - e.clientY / h) * 10}px)\`;
});
c.addEventListener("click", (e) => {
  if (e.clientY > h * 0.56) diyas.push({ x: e.clientX, y: e.clientY / h, s: 0.8 + Math.random() * 0.5 });
});
function draw() {
  t += 0.03;
  ctx.clearRect(0, 0, w, h);
  diyas.forEach((d) => {
    d.x += 0.28; if (d.x > w + 20) d.x = -20;
    const dy = d.y * h + Math.sin(t * 1.4 + d.x * 0.02) * 3;
    ctx.fillStyle = "rgba(251, 191, 36, 0.35)";
    ctx.beginPath(); ctx.arc(d.x, dy, 18 * d.s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fef08a";
    ctx.beginPath(); ctx.arc(d.x, dy - 2, 4.5 * d.s, 0, Math.PI * 2); ctx.fill();
  });
  requestAnimationFrame(draw);
}
draw();`,
    react: `export default function SaanjhHero() {
  return <section className="h-screen bg-gradient-to-b from-indigo-950 via-pink-900 to-amber-500 grid place-items-center text-amber-100"><h1 className="text-7xl font-serif tracking-widest">UDAIPUR</h1></section>;
}`,
    prompt: `Build "saanjh": a dusk lake-palace hero in Canvas 2D with warm gradient sky, palace domes, animated water ripple bands, and click-to-float glowing diya lanterns.`,
  },
  {
    id: "heliotrope",
    title: "Heliotrope",
    section: "templates",
    category: "Hero Section",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #090d08 0%, #1a2e05 52%, #a3e635 100%)",
    subtitle: "Two-tone 1-bit Bayer dither solar hero",
    description:
      "A solar-forecasting hero rendering a live rotating orbital orb in crisp two-tone ordered Bayer dithering with lime particle wakes.",
    madeFor: ["Climate & energy tech", "AI & science platforms", "Brutalist editorial sites"],
    stack: ["HTML5", "Bayer Dither", "Canvas 2D", "Vanilla JS"],
    hint: "Move your cursor across the frame to rotate the dithered solar sphere and leave lime spark trails.",
    html: `<section class="helio">
  <canvas id="dither"></canvas>
  <div class="hud">
    <span>HELIOTROPE // GRID FORECAST</span>
    <h1>Solar yield, printed live in 1-bit dither.</h1>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #070a05; color: #ecfccb; font-family: system-ui, sans-serif; overflow: hidden; }
.helio { position: relative; height: 100vh; display: flex; align-items: flex-end; padding: 40px; }
#dither { position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated; }
.hud { position: relative; z-index: 2; max-width: 580px; }
.hud span { font-family: monospace; font-size: 12px; color: #a3e635; letter-spacing: 0.16em; }
h1 { font-size: clamp(2.1rem, 4.5vw, 3.6rem); letter-spacing: -0.03em; margin-top: 8px; }
@media (max-width: 640px) {
  .helio { padding: 22px 18px; }
}`,
    js: `const c = document.getElementById("dither"), ctx = c.getContext("2d");
const bayer = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
];
let lx = 0.3, ly = -0.3;
const scale = 4;
function resize() { c.width = Math.ceil(innerWidth / scale); c.height = Math.ceil(innerHeight / scale); }
window.addEventListener("resize", resize); resize();
window.addEventListener("pointermove", (e) => {
  lx = (e.clientX / innerWidth - 0.5) * 2;
  ly = (e.clientY / innerHeight - 0.5) * 2;
});
function draw() {
  const w = c.width, h = c.height, img = ctx.createImageData(w, h), d = img.data;
  const cx = w * 0.55, cy = h * 0.45, rad = Math.min(w, h) * 0.32;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (x - cx) / rad, dy = (y - cy) / rad, r2 = dx * dx + dy * dy;
      let lum = 0.08;
      if (r2 < 1) {
        const nz = Math.sqrt(1 - r2);
        lum = Math.max(0.05, dx * lx + dy * ly + nz * 0.65);
      }
      const thr = (bayer[y & 3][x & 3] + 0.5) / 16;
      const on = lum > thr;
      const i = (y * w + x) * 4;
      d[i] = on ? 163 : 7; d[i + 1] = on ? 230 : 10; d[i + 2] = on ? 53 : 5; d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  requestAnimationFrame(draw);
}
draw();`,
    react: `export default function Heliotrope() {
  return <section className="h-screen bg-[#070a05] text-lime-200 p-10 flex items-end"><h1 className="text-5xl font-bold">Solar yield, printed live in 1-bit dither.</h1></section>;
}`,
    prompt: `Build "Heliotrope": a 4x4 ordered Bayer-dithered sphere shader on Canvas 2D in acid lime (#a3e635) over charcoal (#070a05) whose light vector follows the user's cursor.`,
  },
  {
    id: "platen",
    title: "Platen",
    section: "templates",
    category: "Hero Section",
    originTier: "premium-inspired",
    previewImage: "/assets/images/platen-typewriter.jpg",
    assets: ["/assets/images/platen-typewriter.jpg"],
    gradient: "linear-gradient(135deg, #f5f0e8 0%, #e7e5e4 55%, #dc2626 100%)",
    subtitle: "3D mechanical typewriter hero with live typing & sound",
    description:
      "A warm editorial writing-app hero featuring a 3D crimson typewriter visual alongside an interactive live sheet where real keyboard input stamps ink with mechanical chimes.",
    madeFor: ["Writing & note-taking apps", "Author portfolios", "Minimalist SaaS tools"],
    stack: ["HTML5", "3D Product Render", "Web Audio API", "Vanilla JS"],
    hint: "Click inside the preview and type on your real keyboard (or click 'Prompt me') to type onto the live sheet!",
    html: `<section class="platen">
  <div class="left-col">
    <p class="kicker">THE MACHINE IS LIVE &middot; TYPE ANYWHERE</p>
    <h1>Write like it's <em>permanent.</em></h1>
    <div class="paper" id="paper">
      <div id="typed-output" class="typed"></div>
    </div>
    <div class="deck-actions">
      <button id="bell-btn">Carriage Return &crarr;</button>
      <button id="tear-btn">Tear sheet</button>
    </div>
  </div>
  <div class="right-col">
    <img src="/assets/images/platen-typewriter.jpg" alt="3D Crimson Mechanical Typewriter" class="tw-img" id="tw-img" />
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #f5efe6; color: #1c1917; font-family: system-ui, sans-serif; overflow: hidden; }
.platen { height: 100vh; display: grid; grid-template-columns: 1.05fr 0.95fr; align-items: center; padding: 36px 48px; gap: 28px; }
.kicker { font-family: monospace; font-size: 11px; letter-spacing: 0.16em; color: #b91c1c; margin-bottom: 10px; }
h1 { font-family: Georgia, serif; font-size: clamp(2.2rem, 4.4vw, 3.6rem); line-height: 1.04; margin-bottom: 18px; }
h1 em { font-style: italic; font-weight: 400; color: #dc2626; }
.paper { background: #ffffff; border: 1px solid #e7e5e4; border-radius: 12px; padding: 20px; height: 170px; overflow: auto; box-shadow: 0 12px 30px rgba(0,0,0,0.06); margin-bottom: 14px; font-family: "Courier New", monospace; }
.typed { font-size: 15px; line-height: 1.65; white-space: pre-wrap; word-break: break-word; }
.deck-actions { display: flex; gap: 10px; }
.deck-actions button { background: #1c1917; color: #fff; border: none; padding: 9px 16px; border-radius: 999px; font-size: 12.5px; font-weight: 600; cursor: pointer; }
#tear-btn { background: #dc2626; }
.right-col { display: grid; place-items: center; }
.tw-img { width: min(460px, 100%); border-radius: 20px; mix-blend-mode: multiply; transition: transform 0.12s ease; }
@media (max-width: 768px) {
  body { overflow: auto; }
  .platen { height: auto; min-height: 100vh; grid-template-columns: 1fr; padding: 24px 18px; gap: 20px; }
  .paper { height: 130px; }
  .tw-img { width: min(300px, 80vw); }
}`,
    js: `const out = document.getElementById("typed-output"), tw = document.getElementById("tw-img");
let text = "Quiet software for clear thinking.\\nStart typing on your keyboard...";
out.textContent = text;
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let actx = null;
function clack(freq = 190) {
  try {
    actx = actx || new AudioCtx();
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = "triangle"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.08, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.05);
    o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + 0.05);
  } catch {}
}
function bounce() {
  tw.style.transform = "translateY(3px) scale(0.99)";
  setTimeout(() => { tw.style.transform = "translateY(0) scale(1)"; }, 70);
}
window.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") { text = text.slice(0, -1); out.textContent = text; clack(120); bounce(); return; }
  if (e.key === "Enter") { text += "\\n"; out.textContent = text; clack(880); bounce(); return; }
  if (e.key.length === 1) { text += e.key; out.textContent = text; clack(170 + Math.random() * 80); bounce(); }
});
document.getElementById("bell-btn").addEventListener("click", () => { text += "\\n"; out.textContent = text; clack(960); bounce(); });
document.getElementById("tear-btn").addEventListener("click", () => { text = ""; out.textContent = ""; });`,
    react: `import { useState } from "react";
export default function PlatenTypewriter() {
  const [text, setText] = useState("Start typing...");
  return (
    <div tabIndex={0} onKeyDown={(e) => e.key.length === 1 && setText((t) => t + e.key)} className="h-screen bg-zinc-900 p-8 flex justify-center">
      <div className="w-[600px] bg-stone-100 text-stone-900 p-8 font-mono whitespace-pre-wrap">{text}</div>
    </div>
  );
}`,
    prompt: `Build "Platen": an interactive typewriter hero with a cream paper sheet, clickable mechanical circular keys, real keyboard input, tear-sheet reset, and synthesized Web Audio clack/bell sounds.`,
  },
  {
    id: "rotunda",
    title: "The Rotunda",
    section: "templates",
    category: "3D Website",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #09090b 0%, #451a03 55%, #f59e0b 100%)",
    subtitle: "3D cylindrical portfolio gallery ring",
    description:
      "A 3D CSS-perspective rotunda of studio case studies arranged in a rotating cylindrical ring you can drag or scroll through and inspect.",
    madeFor: ["Design studio portfolios", "3D agency showcases", "Exhibition archives"],
    stack: ["HTML5", "CSS 3D Perspective", "Drag Inertia", "Vanilla JS"],
    hint: "Drag horizontally (or use mouse wheel) to spin the 3D portfolio cylinder, and click any panel to inspect it.",
    html: `<section class="rotunda">
  <header><span>THE ROTUNDA // ARCHIVE</span><span id="selected-label">DRAG OR SCROLL TO ORBIT</span></header>
  <div class="scene">
    <div class="ring" id="ring"></div>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: radial-gradient(circle at 50% 40%, #271507, #060608 70%); color: #fef3c7; font-family: system-ui, sans-serif; overflow: hidden; user-select: none; }
.rotunda { height: 100vh; height: 100dvh; display: flex; flex-direction: column; overflow: hidden; }
header { display: flex; justify-content: space-between; padding: 22px 32px; font-family: monospace; font-size: 12px; color: #fbbf24; }
.scene { flex: 1; perspective: 1100px; display: grid; place-items: center; cursor: grab; overflow: hidden; }
.ring { width: min(220px, 44vw); height: min(150px, 32vw); position: relative; transform-style: preserve-3d; }
.panel { position: absolute; inset: 0; border-radius: 14px; border: 1px solid rgba(251,191,36,0.35); padding: 16px; display: flex; flex-direction: column; justify-content: flex-end; backface-visibility: visible; cursor: pointer; box-shadow: 0 12px 30px rgba(0,0,0,0.45); }
.panel strong { font-size: 15px; }
.panel span { font-size: 11px; opacity: 0.8; }
@media (max-width: 640px) {
  header { padding: 16px; flex-wrap: wrap; gap: 6px; }
  .scene { perspective: 820px; }
  .ring { width: 170px; height: 120px; }
}`,
    js: `const ring = document.getElementById("ring");
const label = document.getElementById("selected-label");
const projects = [
  ["Monolith OS", "#1e293b"], ["Kuro Coffee", "#451a03"], ["Velvet Audio", "#581c87"],
  ["Solis Energy", "#14532d"], ["Norden Studio", "#172554"], ["Vesper Watch", "#4c0519"],
  ["Opal Finance", "#0f766e"], ["Boreal Labs", "#312e81"]
];
const count = projects.length;
const panels = projects.map(([name, bg], i) => {
  const el = document.createElement("div");
  el.className = "panel";
  el.style.background = \`linear-gradient(150deg, \${bg}, #09090b)\`;
  el.innerHTML = \`<strong>\${name}</strong><span>Case Study 0\${i + 1}</span>\`;
  el.addEventListener("click", () => { label.textContent = "SELECTED: " + name.toUpperCase(); });
  ring.appendChild(el);
  return el;
});
function layoutRing() {
  const radius = Math.min(310, Math.max(135, Math.round(window.innerWidth * 0.36)));
  panels.forEach((el, i) => {
    el.style.transform = \`rotateY(\${(360 / count) * i}deg) translateZ(\${radius}px)\`;
  });
}
window.addEventListener("resize", layoutRing);
layoutRing();
let angle = 0, vel = 0.25, dragging = false, lastX = 0;
window.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; });
window.addEventListener("pointermove", (e) => { if (!dragging) return; vel = (e.clientX - lastX) * 0.35; angle += vel; lastX = e.clientX; });
window.addEventListener("pointerup", () => { dragging = false; });
window.addEventListener("wheel", (e) => { vel += e.deltaY * 0.015; });
function spin() {
  if (!dragging) { angle += vel; vel *= 0.96; if (Math.abs(vel) < 0.12) vel = 0.12; }
  ring.style.transform = \`rotateX(-8deg) rotateY(\${angle}deg)\`;
  requestAnimationFrame(spin);
}
spin();`,
    react: `export default function RotundaGallery() {
  return <section className="h-screen bg-zinc-950 text-amber-100 grid place-items-center"><h1 className="text-4xl font-bold">The Rotunda — 3D Portfolio Ring</h1></section>;
}`,
    prompt: `Build "The Rotunda": an interactive 3D CSS-perspective cylindrical ring of portfolio cards that spins smoothly via pointer drag inertia and scroll wheel.`,
  },
  {
    id: "sprig",
    title: "Sprig",
    section: "templates",
    category: "3D Website",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #065f46 0%, #10b981 55%, #bef264 100%)",
    subtitle: "Interactive fizzy soda can & fizz-burst store",
    description:
      "A playful soda storefront featuring a bobbing floating can you can click to burst carbonation bubbles and switch across 4 flavours.",
    madeFor: ["Craft soda & DTC drinks", "Playful ecommerce stores", "Interactive product drops"],
    stack: ["HTML5", "Canvas Bubbles", "CSS Motion", "Vanilla JS"],
    hint: "Click the floating Sprig can to shake up a fizz burst, or switch flavours below!",
    html: `<section class="sprig" id="sprig-bg">
  <canvas id="fizz"></canvas>
  <div class="can" id="can">
    <div class="can-top"></div>
    <span id="can-name">YUZU LIME</span>
    <small>SPARKLING TONIC</small>
  </div>
  <div class="bar">
    <button data-c="#059669" data-n="YUZU LIME" class="active">Yuzu Lime</button>
    <button data-c="#e11d48" data-n="CRANBERRY">Cranberry</button>
    <button data-c="#d97706" data-n="GINGER">Ginger Zing</button>
    <button data-c="#7c3aed" data-n="GRAPE">Concord</button>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { font-family: system-ui, sans-serif; overflow: hidden; }
.sprig { height: 100vh; height: 100dvh; background: #059669; display: grid; place-items: center; position: relative; overflow: hidden; transition: background 0.45s ease; }
#fizz { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.can { position: relative; z-index: 2; width: 148px; height: 270px; border-radius: 26px; background: linear-gradient(135deg, rgba(255,255,255,0.35), rgba(0,0,0,0.22)); border: 2px solid rgba(255,255,255,0.6); color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 28px 60px rgba(0,0,0,0.35); animation: bob 3s ease-in-out infinite alternate; user-select: none; }
.can-top { position: absolute; top: 8px; width: 80%; height: 10px; border-radius: 999px; background: rgba(255,255,255,0.5); }
.can span { font-weight: 900; font-size: 18px; letter-spacing: 0.05em; }
.can small { font-size: 10px; opacity: 0.85; margin-top: 4px; }
@keyframes bob { from { transform: translateY(-8px) rotate(-3deg); } to { transform: translateY(8px) rotate(3deg); } }
.bar { position: absolute; bottom: 26px; z-index: 3; display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; padding: 0 16px; max-width: 100%; }
.bar button { background: rgba(0,0,0,0.28); color: #fff; border: 1px solid rgba(255,255,255,0.4); padding: 9px 16px; border-radius: 999px; font-weight: 600; cursor: pointer; }
.bar button.active { background: #fff; color: #111; }
@media (max-width: 640px) {
  .can { width: 126px; height: 230px; }
  .bar { bottom: 16px; }
  .bar button { padding: 8px 12px; font-size: 12.5px; }
}`,
    js: `const bg = document.getElementById("sprig-bg"), can = document.getElementById("can"), cname = document.getElementById("can-name");
const c = document.getElementById("fizz"), ctx = c.getContext("2d");
let w, h; const bubbles = [];
function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
window.addEventListener("resize", resize); resize();
function spawn(n, cx = w / 2, cy = h / 2) {
  for (let i = 0; i < n; i++) bubbles.push({ x: cx + (Math.random() - 0.5) * 90, y: cy + (Math.random() - 0.5) * 90, vx: (Math.random() - 0.5) * 6, vy: -2 - Math.random() * 6, r: 3 + Math.random() * 7 });
}
can.addEventListener("click", () => spawn(40));
document.querySelectorAll(".bar button").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll(".bar button").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    bg.style.background = b.dataset.c;
    cname.textContent = b.dataset.n;
    spawn(50);
  });
});
function loop() {
  ctx.clearRect(0, 0, w, h);
  if (Math.random() < 0.35) bubbles.push({ x: Math.random() * w, y: h + 10, vx: (Math.random() - 0.5) * 0.6, vy: -1.5 - Math.random() * 2, r: 2 + Math.random() * 4 });
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i]; b.x += b.vx; b.y += b.vy; b.vx *= 0.98;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
    if (b.y < -20) bubbles.splice(i, 1);
  }
  requestAnimationFrame(loop);
}
loop();`,
    react: `export default function SprigSoda() {
  return <section className="h-screen bg-emerald-600 grid place-items-center text-white"><h1 className="text-5xl font-black">SPRIG SPARKLING</h1></section>;
}`,
    prompt: `Build "Sprig": a sparkling soda storefront hero with a floating bobbing can that bursts Canvas 2D carbonation bubbles on click and floods the viewport across 4 flavours.`,
  },
  {
    id: "cortex",
    title: "Cortex",
    section: "templates",
    category: "Hero Section",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #090514 0%, #3b0764 55%, #a855f7 100%)",
    subtitle: "Glowing neural network telemetry hero",
    description:
      "Data pulses race across an interactive neural graph reacting to your pointer — built for AI diagnostics, observability, and neural interfaces.",
    madeFor: ["AI & ML platforms", "Observability dashboards", "Developer intelligence tools"],
    stack: ["HTML5", "Canvas 2D", "Graph Simulation", "Vanilla JS"],
    hint: "Move your cursor through the neural graph to attract connections and ignite synapse pulses.",
    html: `<section class="cortex">
  <canvas id="net"></canvas>
  <div class="copy">
    <span class="pill">NEURAL DIAGNOSTICS</span>
    <h1>See what the model is thinking in real time.</h1>
  </div>
</section>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #06030d; color: #f5f3ff; font-family: system-ui, sans-serif; overflow: hidden; }
.cortex { position: relative; height: 100vh; height: 100dvh; display: grid; place-items: center; text-align: center; overflow: hidden; }
#net { position: absolute; inset: 0; width: 100%; height: 100%; }
.copy { position: relative; z-index: 2; max-width: 640px; padding: 24px; pointer-events: none; }
.pill { font-family: monospace; font-size: 12px; letter-spacing: 0.16em; color: #c084fc; background: rgba(168,85,247,0.14); border: 1px solid rgba(168,85,247,0.35); padding: 5px 12px; border-radius: 999px; }
h1 { font-size: clamp(2.2rem, 4.8vw, 3.9rem); letter-spacing: -0.03em; margin-top: 16px; }`,
    js: `const c = document.getElementById("net"), ctx = c.getContext("2d");
let w, h, mx = -999, my = -999;
const nodes = [];
function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
window.addEventListener("resize", resize); resize();
window.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; });
for (let i = 0; i < 65; i++) nodes.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.7, vy: (Math.random() - 0.5) * 0.7 });
function draw() {
  ctx.fillStyle = "rgba(6, 3, 13, 0.25)";
  ctx.fillRect(0, 0, w, h);
  nodes.forEach((n, i) => {
    n.x += n.vx; n.y += n.vy;
    if (n.x < 0 || n.x > w) n.vx *= -1;
    if (n.y < 0 || n.y > h) n.vy *= -1;
    const dm = Math.hypot(mx - n.x, my - n.y);
    if (dm < 170) {
      ctx.strokeStyle = \`rgba(216, 180, 254, \${1 - dm / 170})\`;
      ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(mx, my); ctx.stroke();
    }
    for (let j = i + 1; j < nodes.length; j++) {
      const m = nodes[j], d = Math.hypot(n.x - m.x, n.y - m.y);
      if (d < 130) {
        ctx.strokeStyle = \`rgba(168, 85, 247, \${0.35 * (1 - d / 130)})\`;
        ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
      }
    }
    ctx.fillStyle = dm < 140 ? "#f0abfc" : "#a855f7";
    ctx.beginPath(); ctx.arc(n.x, n.y, dm < 140 ? 3.5 : 2, 0, Math.PI * 2); ctx.fill();
  });
  requestAnimationFrame(draw);
}
draw();`,
    react: `export default function CortexHero() {
  return <section className="h-screen bg-[#06030d] text-purple-50 grid place-items-center"><h1 className="text-5xl font-bold">See what the model is thinking.</h1></section>;
}`,
    prompt: `Build "Cortex": a deep-violet AI hero featuring a Canvas 2D neural network of drifting nodes that connect dynamically to nearby nodes and glow toward the user's cursor.`,
  },
  {
    id: "ora",
    title: "Ora",
    section: "templates",
    category: "Landing Page",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #111827 0%, #374151 50%, #d4af37 100%)",
    subtitle: "Scroll-scrubbed Geneva horology showcase",
    description:
      "A luxury watch landing page with an exploded mechanical calibre scrubbed by your scrollbar — zero external animation libraries required.",
    madeFor: ["Horology & luxury goods", "Hardware teardown stories", "Precision engineering brands"],
    stack: ["HTML5", "Scroll Scrub", "SVG Calibre", "Vanilla JS"],
    hint: "Scroll down inside the preview to explode and inspect the mechanical watch layers.",
    html: `<div class="ora-scroll">
  <section class="ora-stage">
    <header><span>ORA GEN&Egrave;VE</span><span id="chap">CHAPTER 01 &middot; CASE</span></header>
    <div class="watch-exploded">
      <div class="ring crystal" id="w1">Sapphire Crystal</div>
      <div class="ring dial" id="w2">Guilloch&eacute; Dial</div>
      <div class="ring gear" id="w3">Calibre 8920</div>
    </div>
    <h1 id="headline">240 parts in silent harmony.</h1>
  </section>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
body { background: #090a0d; color: #f8fafc; font-family: Georgia, serif; }
.ora-scroll { height: 260vh; }
.ora-stage { position: sticky; top: 0; height: 100vh; height: 100dvh; padding: 30px 40px; display: flex; flex-direction: column; justify-content: space-between; align-items: center; overflow: hidden; }
header { width: 100%; display: flex; justify-content: space-between; font-family: monospace; font-size: 12px; color: #eab308; }
.watch-exploded { position: relative; width: 220px; height: 220px; display: grid; place-items: center; }
.ring { position: absolute; width: 200px; height: 200px; border-radius: 50%; display: grid; place-items: center; font-family: system-ui, sans-serif; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; transition: transform 0.1s linear; }
.crystal { border: 2px solid rgba(255,255,255,0.45); background: rgba(255,255,255,0.06); backdrop-filter: blur(4px); }
.dial { border: 3px solid #d4af37; background: #111827; color: #fde047; }
.gear { border: 4px dashed #a16207; background: #090a0d; color: #ca8a04; }
h1 { font-size: clamp(1.8rem, 3.8vw, 3rem); text-align: center; }
@media (max-width: 640px) {
  .ora-stage { padding: 20px 16px; }
  header { flex-wrap: wrap; gap: 6px; }
  .watch-exploded { width: 170px; height: 170px; }
  .ring { width: 155px; height: 155px; font-size: 10px; }
}`,
    js: `const w1 = document.getElementById("w1"), w2 = document.getElementById("w2"), w3 = document.getElementById("w3"), chap = document.getElementById("chap");
window.addEventListener("scroll", () => {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const p = Math.min(1, window.scrollY / max);
  w1.style.transform = \`translateY(\${-p * 85}px) scale(\${1 + p * 0.08})\`;
  w2.style.transform = \`rotate(\${p * 45}deg)\`;
  w3.style.transform = \`translateY(\${p * 85}px) rotate(\${-p * 90}deg)\`;
  chap.textContent = p < 0.35 ? "CHAPTER 01 · CASE" : p < 0.7 ? "CHAPTER 02 · DIAL" : "CHAPTER 03 · CALIBRE 8920";
}, { passive: true });`,
    react: `export default function OraWatch() {
  return <section className="h-screen bg-[#090a0d] text-amber-100 grid place-items-center font-serif"><h1 className="text-4xl">ORA GENÈVE</h1></section>;
}`,
    prompt: `Build "Ora": a luxury Geneva watch storefront with a sticky scroll-scrubbed exploded mechanical watch diagram (sapphire crystal, dial, calibre gear) and chapter indicator.`,
  },
];
