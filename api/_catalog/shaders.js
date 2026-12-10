export const SHADERS = [
  {
    id: "total-eclipse",
    title: "Total Eclipse",
    section: "shaders",
    category: "Light",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #02040a 0%, #1e1b4b 45%, #fb923c 100%)",
    subtitle: "Coronal solar eclipse GLSL / Canvas shader",
    description: "A glowing coronal ring behind a dark lunar disc with pointer-driven solar flare drift.",
    madeFor: ["Hero backgrounds", "Product reveal backdrops", "Dark landing pages"],
    stack: ["HTML5", "Canvas 2D", "Radial Shaders", "Vanilla JS"],
    hint: "Move your cursor across the eclipse to shift the solar corona flare.",
    html: `<canvas id="shader"></canvas>`,
    css: `* { margin: 0; } body { background: #020308; overflow: hidden; } canvas { width: 100%; height: 100vh; height: 100dvh; display: block; }`,
    js: `const c = document.getElementById("shader"), ctx = c.getContext("2d");
let w, h, t = 0, mx = 0.5, my = 0.5;
function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
window.addEventListener("resize", resize); resize();
window.addEventListener("pointermove", (e) => { mx = e.clientX / w; my = e.clientY / h; });
function loop() {
  t += 0.025;
  ctx.fillStyle = "#020308"; ctx.fillRect(0, 0, w, h);
  const cx = w * 0.5, cy = h * 0.5, r = Math.min(w, h) * 0.22;
  const fx = cx + (mx - 0.5) * 40, fy = cy + (my - 0.5) * 40;
  const g = ctx.createRadialGradient(fx, fy, r * 0.85, cx, cy, r * 2.3);
  g.addColorStop(0, "rgba(255,247,237,0.95)");
  g.addColorStop(0.18, "rgba(251,146,60,0.72)");
  g.addColorStop(0.45, "rgba(168,85,247,0.22)");
  g.addColorStop(1, "transparent");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, r * 2.4 + Math.sin(t) * 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#020308";
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  requestAnimationFrame(loop);
}
loop();`,
    react: `export default function TotalEclipseShader() { return <div className="h-screen bg-[#020308]" />; }`,
    prompt: `Create a "Total Eclipse" shader background: black lunar disc over a warm orange-violet corona glow that shifts subtly with pointer position.`,
  },
  {
    id: "mercury",
    title: "Mercury",
    section: "shaders",
    category: "Metal",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #18181b 0%, #71717a 50%, #f4f4f5 100%)",
    subtitle: "Liquid chrome metallic field shader",
    description: "Real-time specular liquid metal waves that bend and reflect smoothly across the entire viewport.",
    madeFor: ["Futuristic SaaS heroes", "Audio & hardware sites", "3D brand backdrops"],
    stack: ["HTML5", "Pixel Shader", "Specular Math", "Vanilla JS"],
    hint: "Move your cursor to bend the liquid chrome specular ridges.",
    html: `<canvas id="mercury"></canvas>`,
    css: `* { margin: 0; } body { background: #09090b; overflow: hidden; } canvas { width: 100%; height: 100vh; height: 100dvh; display: block; }`,
    js: `const c = document.getElementById("mercury"), ctx = c.getContext("2d");
let t = 0, mx = 0.5, my = 0.5;
function resize() { c.width = Math.max(80, Math.round(innerWidth / 6)); c.height = Math.max(80, Math.round(innerHeight / 6)); }
window.addEventListener("resize", resize); resize();
window.addEventListener("pointermove", (e) => { mx = e.clientX / innerWidth; my = e.clientY / innerHeight; });
function loop() {
  t += 0.04;
  const w = c.width, h = c.height, img = ctx.createImageData(w, h), d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = x / w - mx, ny = y / h - my;
      const v = Math.sin(x * 0.08 + t + Math.cos(y * 0.09 - t)) + Math.cos(Math.hypot(nx, ny) * 14 - t * 1.5);
      const spec = Math.pow(Math.abs(Math.sin(v * 1.3)), 3) * 235 + 18;
      const i = (y * w + x) * 4;
      d[i] = spec * 0.96; d[i + 1] = spec * 0.98; d[i + 2] = spec; d[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  requestAnimationFrame(loop);
}
loop();`,
    react: `export default function MercuryShader() { return <div className="h-screen bg-zinc-900" />; }`,
    prompt: `Build a "Mercury" liquid-metal shader background using sinusoidal specular highlights in cool silver chrome reacting to cursor coordinates.`,
  },
  {
    id: "ascii-flow",
    title: "ASCII Flow",
    section: "shaders",
    category: "ASCII",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #04130a 0%, #064e3b 55%, #34d399 100%)",
    subtitle: "Animated ASCII matrix wave shader",
    description: "A crisp monospace ASCII character field rippled by wave interference and pointer proximity.",
    madeFor: ["Developer tools & CLIs", "AI agent platforms", "Terminal-inspired heroes"],
    stack: ["HTML5", "Canvas 2D", "ASCII Grid", "Vanilla JS"],
    hint: "Sweep your pointer over the ASCII field to boost local wave density.",
    html: `<canvas id="ascii"></canvas>`,
    css: `* { margin: 0; } body { background: #030a06; overflow: hidden; } canvas { width: 100%; height: 100vh; height: 100dvh; display: block; }`,
    js: `const c = document.getElementById("ascii"), ctx = c.getContext("2d");
const chars = " .:-=+*#%@";
let w, h, t = 0, mx = 0.5, my = 0.5;
function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
window.addEventListener("resize", resize); resize();
window.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; });
function loop() {
  t += 0.05;
  ctx.fillStyle = "#030a06"; ctx.fillRect(0, 0, w, h);
  ctx.font = "13px monospace";
  const step = 16;
  for (let y = 14; y < h; y += step) {
    for (let x = 6; x < w; x += step) {
      const dist = Math.hypot(x - mx, y - my);
      const val = (Math.sin(x * 0.02 + t) + Math.cos(y * 0.025 - t) + (dist < 140 ? (1 - dist / 140) * 2 : 0) + 2) / 5;
      const idx = Math.max(0, Math.min(chars.length - 1, Math.floor(val * chars.length)));
      ctx.fillStyle = idx > 6 ? "#6ee7b7" : "rgba(52,211,153,0.45)";
      ctx.fillText(chars[idx], x, y);
    }
  }
  requestAnimationFrame(loop);
}
loop();`,
    react: `export default function AsciiFlowShader() { return <div className="h-screen bg-[#030a06]" />; }`,
    prompt: `Build an "ASCII Flow" animated background shader rendering a grid of monospace density glyphs driven by sine/cosine interference and pointer proximity.`,
  },
  {
    id: "voronoi-cells",
    title: "Voronoi Cells",
    section: "shaders",
    category: "Voronoi",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #0f172a 0%, #1d4ed8 50%, #38bdf8 100%)",
    subtitle: "Organic shifting cellular Voronoi shader",
    description: "Smoothly drifting cellular membranes shaded by nearest-seed distance for crisp bio-digital backdrops.",
    madeFor: ["Biotech & AI startups", "Interactive backgrounds", "Data platforms"],
    stack: ["HTML5", "Canvas Pixel Shader", "Voronoi Distance", "Vanilla JS"],
    hint: "One Voronoi seed tracks your pointer in real time.",
    html: `<canvas id="vor"></canvas>`,
    css: `* { margin: 0; } body { background: #020617; overflow: hidden; } canvas { width: 100%; height: 100vh; height: 100dvh; display: block; }`,
    js: `const c = document.getElementById("vor"), ctx = c.getContext("2d");
function resize() { c.width = Math.max(80, Math.round(innerWidth / 7)); c.height = Math.max(80, Math.round(innerHeight / 7)); }
window.addEventListener("resize", resize); resize();
const pts = Array.from({ length: 12 }, (_, i) => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.004, vy: (Math.random() - 0.5) * 0.004, i }));
window.addEventListener("pointermove", (e) => { pts[0].x = e.clientX / innerWidth; pts[0].y = e.clientY / innerHeight; });
function loop() {
  for (let i = 1; i < pts.length; i++) {
    const p = pts[i]; p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > 1) p.vx *= -1;
    if (p.y < 0 || p.y > 1) p.vy *= -1;
  }
  const w = c.width, h = c.height, img = ctx.createImageData(w, h), d = img.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const ux = x / w, uy = y / h;
      let minD = 9;
      for (const p of pts) {
        const dist = Math.hypot(ux - p.x, uy - p.y);
        if (dist < minD) minD = dist;
      }
      const shade = Math.min(255, Math.floor(minD * 720));
      const idx = (y * w + x) * 4;
      d[idx] = 20 + shade * 0.2; d[idx + 1] = 80 + shade * 0.55; d[idx + 2] = 180 + shade * 0.3; d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  requestAnimationFrame(loop);
}
loop();`,
    react: `export default function VoronoiShader() { return <div className="h-screen bg-slate-950" />; }`,
    prompt: `Build a "Voronoi Cells" animated cellular background shader where seeds drift organically and seed #0 follows the user's pointer.`,
  },
  {
    id: "dot-screen",
    title: "Dot Screen",
    section: "shaders",
    category: "Halftone",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #18181b 0%, #be123c 55%, #fb7185 100%)",
    subtitle: "Interactive halftone dot-matrix wave",
    description: "Graphic print-inspired halftone dots scaling smoothly along diagonal wave fronts and cursor gravity.",
    madeFor: ["Print-inspired portfolios", "Creative studios", "Product drop pages"],
    stack: ["HTML5", "Canvas 2D", "Halftone Grid", "Vanilla JS"],
    hint: "Move your cursor to swell the halftone dots underneath it.",
    html: `<canvas id="dots"></canvas>`,
    css: `* { margin: 0; } body { background: #09090b; overflow: hidden; } canvas { width: 100%; height: 100vh; height: 100dvh; display: block; }`,
    js: `const c = document.getElementById("dots"), ctx = c.getContext("2d");
let w, h, t = 0, mx = -500, my = -500;
function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
window.addEventListener("resize", resize); resize();
window.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; });
function loop() {
  t += 0.04;
  ctx.fillStyle = "#09090b"; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#fb7185";
  const step = 22;
  for (let y = step / 2; y < h; y += step) {
    for (let x = step / 2; x < w; x += step) {
      const wave = (Math.sin(x * 0.015 + y * 0.015 - t) + 1) * 0.5;
      const prox = Math.max(0, 1 - Math.hypot(x - mx, y - my) / 180);
      const r = 1.5 + wave * 5 + prox * 5;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  }
  requestAnimationFrame(loop);
}
loop();`,
    react: `export default function DotScreenShader() { return <div className="h-screen bg-zinc-950" />; }`,
    prompt: `Build a "Dot Screen" halftone shader: a Canvas 2D grid of rose circles whose radii pulse along diagonal waves and swell near the cursor.`,
  },
  {
    id: "silk-mesh",
    title: "Silk Mesh",
    section: "shaders",
    category: "Gradient",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #312e81 0%, #db2777 50%, #f59e0b 100%)",
    subtitle: "Flowing multi-orb gradient mesh shader",
    description: "Velvety silk mesh orbs blending smoothly across dark indigo, magenta, and warm amber.",
    madeFor: ["SaaS hero backdrops", "Waitlist landing pages", "App onboarding screens"],
    stack: ["HTML5", "Canvas 2D", "Additive Blend", "Vanilla JS"],
    hint: "Watch the luminous silk orbs blend smoothly, or move your pointer to steer the highlight.",
    html: `<canvas id="mesh"></canvas>`,
    css: `* { margin: 0; } body { background: #0b0716; overflow: hidden; } canvas { width: 100%; height: 100vh; height: 100dvh; display: block; }`,
    js: `const c = document.getElementById("mesh"), ctx = c.getContext("2d");
let w, h, t = 0, mx = 0.5, my = 0.5;
function resize() { w = c.width = innerWidth; h = c.height = innerHeight; }
window.addEventListener("resize", resize); resize();
window.addEventListener("pointermove", (e) => { mx = e.clientX / w; my = e.clientY / h; });
const orbs = [
  { color: "#6366f1", sx: 0.3, sy: 0.4, r: 0.48 },
  { color: "#ec4899", sx: 0.7, sy: 0.5, r: 0.45 },
  { color: "#f59e0b", sx: 0.5, sy: 0.7, r: 0.4 }
];
function loop() {
  t += 0.014;
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#0b0716"; ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "screen";
  orbs.forEach((o, i) => {
    const cx = w * (o.sx + Math.sin(t + i * 2) * 0.14 + (mx - 0.5) * 0.1);
    const cy = h * (o.sy + Math.cos(t * 0.9 + i * 2) * 0.14 + (my - 0.5) * 0.1);
    const rad = Math.max(w, h) * o.r;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
    g.addColorStop(0, o.color); g.addColorStop(1, "transparent");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
  requestAnimationFrame(loop);
}
loop();`,
    react: `export default function SilkMeshShader() { return <div className="h-screen bg-[#0b0716]" />; }`,
    prompt: `Build a "Silk Mesh" shader using additive-blended radial gradient orbs drifting across indigo, pink, and amber over #0b0716.`,
  },
];
