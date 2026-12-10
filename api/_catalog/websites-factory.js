// Reusable multi-page full website generator supporting both 3D-enabled and standard sites

const GEOMETRY_LIB_JS = `function buildMesh(kind) {
  const verts = [], faces = [];
  if (kind === "ring" || kind === "bag") {
    const segs = 28, radSeg = 10, R = 1.05, r = kind === "bag" ? 0.36 : 0.24;
    for (let i = 0; i < segs; i++) {
      const u = (i / segs) * Math.PI * 2;
      for (let j = 0; j < radSeg; j++) {
        const v = (j / radSeg) * Math.PI * 2;
        const x = (R + r * Math.cos(v)) * Math.cos(u);
        const y = (R + r * Math.cos(v)) * Math.sin(u) * (kind === "bag" ? 0.72 : 1);
        const z = r * Math.sin(v);
        verts.push([x, y, z]);
      }
    }
    for (let i = 0; i < segs; i++) {
      const ni = (i + 1) % segs;
      for (let j = 0; j < radSeg; j++) {
        const nj = (j + 1) % radSeg;
        faces.push([i * radSeg + j, ni * radSeg + j, ni * radSeg + nj, i * radSeg + nj]);
      }
    }
  } else if (kind === "dome" || kind === "globe") {
    const t = (1 + Math.sqrt(5)) / 2;
    [[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]]
      .forEach(([x,y,z]) => { const l = Math.hypot(x,y,z); verts.push([x/l*1.4, y/l*1.4, z/l*1.4]); });
    faces.push(
      [0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],
      [1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
      [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],
      [4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]
    );
  } else if (kind === "bowl" || kind === "speaker") {
    const rings = kind === "bowl" ? 10 : 8, segs = 16;
    for (let i = 0; i < rings; i++) {
      const t = i / (rings - 1);
      const y = kind === "bowl" ? 0.8 - t * 1.4 : -1.1 + t * 2.2;
      const rad = kind === "bowl" ? 1.25 - t * 0.55 : 0.72 + Math.sin(t * Math.PI) * 0.25;
      for (let j = 0; j < segs; j++) {
        const a = (j / segs) * Math.PI * 2;
        verts.push([Math.cos(a) * rad, y, Math.sin(a) * rad]);
      }
    }
    for (let i = 0; i < rings - 1; i++) {
      for (let j = 0; j < segs; j++) {
        const nj = (j + 1) % segs;
        faces.push([i * segs + j, (i + 1) * segs + j, (i + 1) * segs + nj, i * segs + nj]);
      }
    }
  } else {
    // Faceted prism / monolith
    verts.push([0, -1.5, 0], [0, 1.5, 0]);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      verts.push([Math.cos(a) * 0.9, -0.45, Math.sin(a) * 0.9]);
      verts.push([Math.cos(a + 0.28) * 0.7, 0.5, Math.sin(a + 0.28) * 0.7]);
    }
    for (let i = 0; i < 6; i++) {
      const ni = (i + 1) % 6;
      const b1 = 2 + i * 2, t1 = b1 + 1, b2 = 2 + ni * 2, t2 = b2 + 1;
      faces.push([0, b2, b1], [b1, b2, t2, t1], [1, t1, t2]);
    }
  }
  return { verts, faces };
}

function mount3DStage(canvasId, initialKind, rgb) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");
  const st = { kind: initialKind, mode: "shaded", rx: 0.4, ry: 0.4, drag: false, lx: 0, ly: 0 };
  let mesh = buildMesh(initialKind);
  function resize() { canvas.width = canvas.clientWidth || 460; canvas.height = canvas.clientHeight || 340; }
  window.addEventListener("resize", resize); resize();
  canvas.addEventListener("pointerdown", (e) => { st.drag = true; st.lx = e.clientX; st.ly = e.clientY; });
  window.addEventListener("pointermove", (e) => {
    if (!st.drag) return;
    st.ry += (e.clientX - st.lx) * 0.01; st.rx += (e.clientY - st.ly) * 0.01;
    st.lx = e.clientX; st.ly = e.clientY;
  });
  window.addEventListener("pointerup", () => { st.drag = false; });
  function proj(v) {
    const cx = Math.cos(st.rx), sx = Math.sin(st.rx), cy = Math.cos(st.ry), sy = Math.sin(st.ry);
    const x1 = v[0] * cy - v[2] * sy, z1 = v[0] * sy + v[2] * cy;
    const y2 = v[1] * cx - z1 * sx, z2 = v[1] * sx + z1 * cx;
    const f = Math.min(canvas.width, canvas.height) * 0.56, d = 4.1 + z2;
    return [canvas.width / 2 + (x1 * f) / d, canvas.height / 2 + (y2 * f) / d, z2, x1, y2];
  }
  function tick() {
    if (!st.drag) st.ry += 0.008;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const pv = mesh.verts.map(proj);
    const sorted = mesh.faces.map((f) => {
      const pts = f.map((i) => pv[i]);
      const avgZ = pts.reduce((s, p) => s + p[2], 0) / pts.length;
      const nz = (pts[1][3] - pts[0][3]) * (pts[2][4] - pts[0][4]) - (pts[1][4] - pts[0][4]) * (pts[2][3] - pts[0][3]);
      return { pts, avgZ, shade: Math.max(0.22, Math.min(1, 0.48 + nz * 0.36)) };
    }).sort((a, b) => b.avgZ - a.avgZ);
    sorted.forEach(({ pts, shade }) => {
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      if (st.mode === "shaded") {
        ctx.fillStyle = \`rgba(\${Math.round(rgb[0] * shade)},\${Math.round(rgb[1] * shade)},\${Math.round(rgb[2] * shade)},0.78)\`;
        ctx.fill();
      }
      ctx.strokeStyle = \`rgba(\${rgb[0]},\${rgb[1]},\${rgb[2]},0.85)\`;
      ctx.lineWidth = 1.1; ctx.stroke();
    });
    requestAnimationFrame(tick);
  }
  tick();
  return {
    setKind(k) { st.kind = k; mesh = buildMesh(k); },
    setMode(m) { st.mode = m; },
    resize
  };
}`;

export function buildFullWebsiteTemplate(cfg) {
  const {
    id,
    title,
    category,
    is3D = false,
    heroImage = "",
    previewImage = "",
    assets = [],
    gradient,
    subtitle,
    description,
    madeFor,
    stack,
    hint,
    brand,
    theme,
    hero,
    items,
    features,
    about,
    extraPage,
    rgb = [56, 189, 248],
    shapes = ["dome", "ring", "prism"],
    hasCart = false,
  } = cfg;

  const cats = ["All", ...new Set(items.map((x) => x.cat))];

  const heroVisualHtml = heroImage
    ? `<div class="hero-visual tilt-3d-stage" id="tilt-stage">
        <div class="tilt-3d-inner" id="tilt-inner">
          <img src="${heroImage}" alt="${escapeHtml(title)}" class="hero-3d-img" />
          <div class="tilt-glare" id="tilt-glare"></div>
        </div>
        <div class="stage-bar">
          <span>MOVE CURSOR TO TILT &middot; 3D RENDER</span>
          <button id="reset-tilt-btn" type="button">Center View</button>
        </div>
      </div>`
    : is3D
    ? `<div class="hero-visual stage-3d">
        <canvas id="hero-3d"></canvas>
        <div class="stage-bar">
          <span>DRAG TO ORBIT &middot; 3D PREVIEW</span>
          <button id="cycle-3d-btn" type="button">Switch 3D Model</button>
        </div>
      </div>`
    : `<div class="hero-visual editorial-card">
        <div class="visual-badge">${escapeHtml(hero.visualBadge || brand)}</div>
        <div class="visual-grid">
          ${items
            .slice(0, 3)
            .map(
              (it, i) => `<div class="mini-card">
              <span class="mini-tag">${escapeHtml(it.cat)}</span>
              <strong>${escapeHtml(it.name)}</strong>
              <small>${escapeHtml(it.meta)}</small>
            </div>`
            )
            .join("")}
        </div>
      </div>`;

  const navPage4Label = hasCart ? `Bag (<span id="cart-count">0</span>)` : extraPage.navLabel;

  const html = `<div class="site">
  <header class="nav">
    <button class="brand" data-route="home" type="button">${escapeHtml(brand)}</button>
    <button class="menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-label="Toggle navigation">
      <svg class="ico-open" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
      <svg class="ico-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
    </button>
    <nav class="links" id="nav-links" aria-label="Site navigation">
      <button class="nav-btn active" data-route="home" type="button">Home</button>
      <button class="nav-btn" data-route="catalog" type="button">${escapeHtml(cfg.catalogNav)}</button>
      <button class="nav-btn" data-route="extra" type="button">${navPage4Label}</button>
      <button class="nav-btn" data-route="about" type="button">About</button>
      <button class="nav-btn" data-route="contact" type="button">Contact</button>
    </nav>
    <button class="nav-cta" data-route="catalog" type="button">${escapeHtml(cfg.navCta)}</button>
  </header>

  <!-- PAGE 1: HOME -->
  <section class="page active" data-page="home">
    <div class="hero">
      <div class="hero-text">
        <span class="pill">${escapeHtml(hero.kicker)}</span>
        <h1>${escapeHtml(hero.headline)}</h1>
        <p class="lead">${escapeHtml(hero.lead)}</p>
        <div class="btn-row">
          <button class="btn-main" data-route="catalog" type="button">${escapeHtml(hero.primaryBtn)}</button>
          <button class="btn-sub" data-route="extra" type="button">${escapeHtml(hero.secondaryBtn)}</button>
        </div>
        <div class="stats">
          ${hero.stats.map(([v, l]) => `<div><strong>${escapeHtml(v)}</strong><span>${escapeHtml(l)}</span></div>`).join("")}
        </div>
      </div>
      ${heroVisualHtml}
    </div>

    <div class="band">
      <div class="band-head">
        <div>
          <p class="eyebrow">${escapeHtml(cfg.featuredEyebrow)}</p>
          <h2>${escapeHtml(cfg.featuredTitle)}</h2>
        </div>
        <button class="link-btn" data-route="catalog" type="button">View all &rarr;</button>
      </div>
      <div class="cards-3">
        ${items
          .slice(0, 3)
          .map(
            (it) => `<article class="card" data-route="catalog">
            <div class="card-thumb" style="background: ${it.swatch};"><span>${escapeHtml(it.badge || it.cat)}</span></div>
            <div class="card-meta"><span>${escapeHtml(it.cat)}</span><strong>${escapeHtml(it.meta)}</strong></div>
            <h3>${escapeHtml(it.name)}</h3>
            <p>${escapeHtml(it.desc)}</p>
          </article>`
          )
          .join("")}
      </div>
    </div>

    <div class="band muted-band">
      <p class="eyebrow">HIGHLIGHTS</p>
      <h2>${escapeHtml(cfg.featuresTitle)}</h2>
      <div class="cards-3">
        ${features
          .map(
            (f, idx) => `<div class="feat-card">
            <span class="num">0${idx + 1}</span>
            <h3>${escapeHtml(f.title)}</h3>
            <p>${escapeHtml(f.desc)}</p>
          </div>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <!-- PAGE 2: CATALOG / MENU / WORK -->
  <section class="page" data-page="catalog">
    <div class="page-head">
      <p class="eyebrow">${escapeHtml(cfg.catalogNav.toUpperCase())}</p>
      <h1>${escapeHtml(cfg.catalogTitle)}</h1>
      <div class="filter-row" id="cat-filters">
        ${cats.map((c, idx) => `<button class="${idx === 0 ? "active" : ""}" data-cat="${escapeHtml(c)}" type="button">${escapeHtml(c)}</button>`).join("")}
      </div>
    </div>
    <div class="cards-3 band" id="catalog-grid"></div>
    <div class="detail-box hidden" id="detail-box">
      <div>
        <span class="eyebrow" id="detail-cat"></span>
        <h2 id="detail-title"></h2>
        <p id="detail-desc"></p>
      </div>
      <div class="detail-actions">
        <strong id="detail-meta"></strong>
        <button class="btn-sub" id="close-detail" type="button">Close</button>
      </div>
    </div>
  </section>

  <!-- PAGE 3: EXTRA INTERACTIVE PAGE (CART / 3D STUDIO / TRACKER / COMPARE) -->
  <section class="page" data-page="extra">
    <div class="page-head">
      <p class="eyebrow">${escapeHtml(extraPage.eyebrow)}</p>
      <h1>${escapeHtml(extraPage.title)}</h1>
      <p class="lead">${escapeHtml(extraPage.subtitle)}</p>
    </div>
    <div class="band" id="extra-content">
      ${extraPage.markup}
    </div>
  </section>

  <!-- PAGE 4: ABOUT -->
  <section class="page" data-page="about">
    <div class="page-head">
      <p class="eyebrow">ABOUT ${escapeHtml(brand)}</p>
      <h1>${escapeHtml(about.headline)}</h1>
      <p class="lead">${escapeHtml(about.story)}</p>
    </div>
    <div class="band cards-3">
      ${about.pillars
        .map(
          (p) => `<div class="feat-card">
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.desc)}</p>
        </div>`
        )
        .join("")}
    </div>
  </section>

  <!-- PAGE 5: CONTACT -->
  <section class="page" data-page="contact">
    <div class="page-head">
      <p class="eyebrow">GET IN TOUCH</p>
      <h1>${escapeHtml(cfg.contactTitle)}</h1>
      <p class="lead">${escapeHtml(cfg.contactSubtitle)}</p>
    </div>
    <div class="band contact-grid">
      <div class="feat-card">
        <h3>Direct Channels</h3>
        <p>Email: hello@${escapeHtml(id)}.example</p>
        <p style="margin-top:8px;">Hours: Mon&ndash;Sat &middot; 09:00&ndash;20:00</p>
        <p style="margin-top:8px;">Location: ${escapeHtml(about.location)}</p>
      </div>
      <form class="contact-form" id="site-contact-form">
        <input type="text" placeholder="Full name" required />
        <input type="email" placeholder="Email address" required />
        <textarea rows="4" placeholder="How can we help?" required></textarea>
        <button class="btn-main" type="submit">Send Message</button>
        <p class="ok-msg hidden" id="contact-ok">Thanks! Your message has been received.</p>
      </form>
    </div>
  </section>

  <footer class="footer">
    <div class="footer-inner">
      <strong>${escapeHtml(brand)}</strong>
      <div class="footer-nav">
        <button data-route="home" type="button">Home</button>
        <button data-route="catalog" type="button">${escapeHtml(cfg.catalogNav)}</button>
        <button data-route="extra" type="button">${escapeHtml(extraPage.navLabel)}</button>
        <button data-route="about" type="button">About</button>
        <button data-route="contact" type="button">Contact</button>
      </div>
    </div>
    <p class="copy">&copy; 2026 ${escapeHtml(brand)}. Complete 5-page website template.</p>
  </footer>
</div>`;

  const css = `* { box-sizing: border-box; margin: 0; }
:root {
  --bg: ${theme.bg};
  --surface: ${theme.surface};
  --card: ${theme.card};
  --text: ${theme.text};
  --muted: ${theme.muted};
  --accent: ${theme.accent};
  --accent-text: ${theme.accentText};
  --border: ${theme.isLight ? "rgba(15, 23, 42, 0.12)" : "rgba(255, 255, 255, 0.12)"};
}
body { background: var(--bg); color: var(--text); font-family: system-ui, -apple-system, sans-serif; line-height: 1.55; }
.hidden { display: none !important; }
.site { min-height: 100vh; display: flex; flex-direction: column; overflow-x: clip; }
.nav { position: sticky; top: 0; z-index: 40; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 28px; background: var(--surface); border-bottom: 1px solid var(--border); flex-wrap: wrap; }
.brand { background: none; border: none; color: var(--text); font-weight: 800; font-size: 16px; letter-spacing: 0.06em; cursor: pointer; }
.links { display: flex; gap: 6px; flex-wrap: wrap; }
.menu-btn { display: none; position: relative; align-items: center; justify-content: center; width: 38px; height: 38px; padding: 0; background: var(--card); color: var(--text); border: 1px solid var(--border); border-radius: 10px; cursor: pointer; transition: background 0.2s ease, transform 0.18s ease; }
.menu-btn:active { transform: scale(0.93); }
.menu-btn svg { position: absolute; transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1); }
.menu-btn .ico-close { opacity: 0; transform: rotate(-90deg) scale(0.7); }
.menu-btn[aria-expanded="true"] .ico-open { opacity: 0; transform: rotate(90deg) scale(0.7); }
.menu-btn[aria-expanded="true"] .ico-close { opacity: 1; transform: rotate(0deg) scale(1); }
.nav-btn { background: transparent; border: none; color: var(--muted); padding: 7px 13px; border-radius: 999px; font-size: 13.5px; font-weight: 500; cursor: pointer; transition: background 0.2s ease, color 0.2s ease, transform 0.18s ease; }
.nav-btn.active { background: var(--text); color: var(--bg); font-weight: 600; }
.nav-cta { background: var(--accent); color: var(--accent-text); border: none; padding: 8px 16px; border-radius: 999px; font-weight: 700; font-size: 13px; cursor: pointer; transition: transform 0.18s ease, opacity 0.18s ease; }
.nav-cta:hover { transform: translateY(-1px); }

.page { display: none; flex: 1; }
.page.active { display: block; animation: fadeUp 0.32s cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

.hero { max-width: 1180px; margin: 0 auto; padding: 48px 28px; display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 32px; align-items: center; }
.pill { display: inline-block; font-family: monospace; font-size: 11.5px; letter-spacing: 0.12em; color: var(--accent); border: 1px solid var(--border); padding: 4px 11px; border-radius: 999px; margin-bottom: 14px; }
h1 { font-size: clamp(2rem, 4.2vw, 3.3rem); line-height: 1.08; letter-spacing: -0.03em; margin-bottom: 14px; }
.lead { color: var(--muted); font-size: 15.5px; max-width: 540px; margin-bottom: 22px; }
.btn-row { display: flex; gap: 10px; flex-wrap: wrap; }
.btn-main { background: var(--accent); color: var(--accent-text); border: none; padding: 11px 20px; border-radius: 999px; font-weight: 700; cursor: pointer; }
.btn-sub { background: transparent; color: var(--text); border: 1px solid var(--border); padding: 11px 20px; border-radius: 999px; font-weight: 600; cursor: pointer; }
.stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 24px; padding-top: 18px; border-top: 1px solid var(--border); }
.stats strong { display: block; font-size: 20px; }
.stats span { font-size: 12px; color: var(--muted); }

.hero-visual { border-radius: 22px; border: 1px solid var(--border); background: var(--card); overflow: hidden; min-height: 340px; position: relative; }
.tilt-3d-stage { perspective: 1000px; display: grid; place-items: center; background: radial-gradient(circle at 50% 45%, rgba(255,255,255,0.06), var(--bg)); }
.tilt-3d-inner { position: relative; width: 100%; height: 360px; transform-style: preserve-3d; transition: transform 0.16s ease-out; }
.hero-3d-img { width: 100%; height: 100%; object-fit: cover; display: block; }
.tilt-glare { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.18), transparent 60%); opacity: 0.6; }
.stage-3d canvas { width: 100%; height: 340px; display: block; cursor: grab; }
.stage-bar { position: absolute; left: 14px; right: 14px; bottom: 12px; display: flex; justify-content: space-between; align-items: center; font-family: monospace; font-size: 11px; color: var(--muted); pointer-events: none; }
.stage-bar button { pointer-events: auto; background: var(--surface); color: var(--text); border: 1px solid var(--border); padding: 5px 11px; border-radius: 999px; cursor: pointer; font-size: 11.5px; }
.editorial-card { padding: 22px; display: flex; flex-direction: column; justify-content: space-between; gap: 16px; }
.visual-badge { font-family: monospace; font-size: 11px; color: var(--accent); letter-spacing: 0.14em; }
.visual-grid { display: grid; gap: 10px; }
.mini-card { padding: 14px; border-radius: 14px; background: var(--surface); border: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.mini-tag { font-family: monospace; font-size: 11px; color: var(--accent); }

.band { max-width: 1180px; margin: 0 auto; padding: 36px 28px; }
.muted-band { border-top: 1px solid var(--border); }
.band-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; margin-bottom: 20px; flex-wrap: wrap; }
.eyebrow { font-family: monospace; font-size: 11px; letter-spacing: 0.14em; color: var(--accent); margin-bottom: 6px; }
.link-btn { background: none; border: none; color: var(--accent); font-weight: 700; cursor: pointer; }
.cards-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr)); gap: 18px; }
.card, .feat-card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 18px; }
.card { cursor: pointer; transition: transform 0.2s, border-color 0.2s; display: flex; flex-direction: column; }
.card:hover { transform: translateY(-3px); border-color: var(--accent); }
.card-thumb { height: 120px; border-radius: 12px; display: grid; place-items: center; color: #fff; font-family: monospace; font-size: 12px; font-weight: 700; margin-bottom: 12px; }
.card-meta { display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); margin-bottom: 6px; }
.card h3 { font-size: 17px; margin-bottom: 6px; }
.card p, .feat-card p { font-size: 13.5px; color: var(--muted); }
.card-foot { margin-top: 14px; display: flex; gap: 8px; }
.card-foot button { flex: 1; padding: 8px 10px; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); color: var(--text); font-weight: 600; font-size: 12.5px; cursor: pointer; }
.card-foot button.add-btn { background: var(--accent); color: var(--accent-text); border-color: var(--accent); }
.num { font-family: monospace; font-size: 12px; color: var(--accent); }
.feat-card h3 { margin: 8px 0 6px; }

.page-head { max-width: 1180px; margin: 0 auto; padding: 36px 28px 10px; }
.filter-row { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 16px; }
.filter-row button { background: var(--surface); color: var(--muted); border: 1px solid var(--border); padding: 7px 14px; border-radius: 999px; cursor: pointer; font-size: 13px; }
.filter-row button.active { background: var(--accent); color: var(--accent-text); border-color: var(--accent); font-weight: 700; }

.detail-box { max-width: 1124px; margin: 0 auto 32px; background: var(--surface); border: 1px solid var(--accent); border-radius: 18px; padding: 20px; display: flex; justify-content: space-between; align-items: center; gap: 20px; flex-wrap: wrap; }
.detail-actions { display: flex; align-items: center; gap: 14px; }

.extra-panel { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 22px; display: grid; gap: 14px; }
.cart-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; background: var(--surface); border: 1px solid var(--border); border-radius: 12px; gap: 10px; }
.qty-btn { background: var(--card); color: var(--text); border: 1px solid var(--border); width: 28px; height: 28px; border-radius: 8px; cursor: pointer; font-weight: 700; }
.lab-grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 18px; align-items: stretch; }
.lab-box { background: var(--card); border: 1px solid var(--border); border-radius: 18px; min-height: 320px; overflow: hidden; }
.lab-box canvas { width: 100%; height: 320px; display: block; cursor: grab; }

.contact-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 20px; }
.contact-form { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 22px; display: grid; gap: 12px; }
.contact-form input, .contact-form textarea { background: var(--surface); border: 1px solid var(--border); border-radius: 10px; padding: 10px 14px; color: var(--text); font-family: inherit; }
.ok-msg { color: #22c55e; font-weight: 600; font-size: 13.5px; }

.footer { border-top: 1px solid var(--border); background: var(--surface); padding: 24px 28px; margin-top: auto; }
.footer-inner { max-width: 1180px; margin: 0 auto 10px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
.footer-nav { display: flex; gap: 12px; flex-wrap: wrap; }
.footer-nav button { background: none; border: none; color: var(--muted); cursor: pointer; font-size: 13px; }
.copy { max-width: 1180px; margin: 0 auto; font-size: 12px; color: var(--muted); }

@media (max-width: 820px) {
  .nav { position: relative; padding: 12px 16px; flex-wrap: nowrap; gap: 10px; }
  .menu-btn { display: inline-flex; }
  .nav-cta { display: none; }
  .links { display: flex; position: absolute; top: 100%; left: 0; right: 0; background: var(--surface); border-bottom: 1px solid var(--border); padding: 12px 16px 14px; flex-direction: column; align-items: stretch; gap: 6px; box-shadow: 0 18px 40px rgba(0,0,0,0.35); opacity: 0; visibility: hidden; pointer-events: none; transform: translateY(-8px); transition: opacity 0.22s cubic-bezier(0.22, 1, 0.36, 1), transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.22s; }
  .links.open { opacity: 1; visibility: visible; pointer-events: auto; transform: translateY(0); }
  .nav-btn { width: 100%; text-align: left; padding: 10px 12px; border-radius: 10px; }
  .hero { grid-template-columns: 1fr; padding: 28px 16px; gap: 22px; }
  .band, .page-head { padding-left: 16px; padding-right: 16px; }
  .lab-grid, .contact-grid { grid-template-columns: 1fr; }
  .stats { grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); }
}
@media (max-width: 520px) {
  .hero h1 { font-size: clamp(1.75rem, 8vw, 2.3rem); }
  .hero-actions { flex-direction: column; align-items: stretch; }
  .hero-actions .btn, .hero-actions .btn-primary { width: 100%; text-align: center; }
  .stage-3d canvas, .lab-box canvas { height: 260px; }
  .tilt-3d-inner { padding: 18px; min-height: 220px; }
  .cart-row { flex-wrap: wrap; }
  .footer { padding: 20px 16px; }
}`;

  const itemsJson = JSON.stringify(items);
  const shapesJson = JSON.stringify(shapes);
  const rgbJson = JSON.stringify(rgb);

  const js = `const ITEMS = ${itemsJson};
const SHAPES = ${shapesJson};
const HAS_CART = ${hasCart};
const IS_3D = ${is3D};

// 1. Multi-Page Client Router
const pages = Array.from(document.querySelectorAll(".page"));
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const open = !navLinks.classList.contains("open");
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  });
}
function go(route) {
  pages.forEach((p) => p.classList.toggle("active", p.dataset.page === route));
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.route === route));
  if (navLinks && menuBtn) {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (extra3D && route === "extra") extra3D.resize();
}
document.querySelectorAll("[data-route]").forEach((b) => {
  b.addEventListener("click", () => go(b.dataset.route));
});

// 2. Catalog Render & Category Filter
const grid = document.getElementById("catalog-grid");
const detailBox = document.getElementById("detail-box");
let activeCat = "All";
const cart = [];

function renderCatalog() {
  grid.innerHTML = "";
  ITEMS.filter((it) => activeCat === "All" || it.cat === activeCat).forEach((it) => {
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML = \`
      <div class="card-thumb" style="background: \${it.swatch};"><span>\${it.badge || it.cat}</span></div>
      <div class="card-meta"><span>\${it.cat}</span><strong>\${it.meta}</strong></div>
      <h3>\${it.name}</h3>
      <p>\${it.desc}</p>
      <div class="card-foot">
        <button class="view-btn" type="button">Inspect</button>
        \${HAS_CART ? '<button class="add-btn" type="button">Add to Bag</button>' : ''}
      </div>\`;
    el.querySelector(".view-btn").addEventListener("click", () => {
      document.getElementById("detail-cat").textContent = it.cat;
      document.getElementById("detail-title").textContent = it.name;
      document.getElementById("detail-desc").textContent = it.desc;
      document.getElementById("detail-meta").textContent = it.meta;
      detailBox.classList.remove("hidden");
    });
    if (HAS_CART) {
      el.querySelector(".add-btn").addEventListener("click", () => addToCart(it));
    }
    grid.appendChild(el);
  });
}
document.querySelectorAll("#cat-filters button").forEach((b) => {
  b.addEventListener("click", () => {
    document.querySelectorAll("#cat-filters button").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    activeCat = b.dataset.cat;
    renderCatalog();
  });
});
document.getElementById("close-detail").addEventListener("click", () => detailBox.classList.add("hidden"));
renderCatalog();

// 3. Cart State (for Storefront / Delivery / Electronics sites)
function addToCart(item) {
  const existing = cart.find((c) => c.name === item.name);
  if (existing) existing.qty += 1;
  else cart.push({ name: item.name, price: item.price || 49, qty: 1 });
  renderCart();
}
function renderCart() {
  if (!HAS_CART) return;
  const countEl = document.getElementById("cart-count");
  const listEl = document.getElementById("cart-list");
  const totalEl = document.getElementById("cart-total");
  const totalQty = cart.reduce((s, x) => s + x.qty, 0);
  if (countEl) countEl.textContent = String(totalQty);
  if (!listEl || !totalEl) return;
  if (cart.length === 0) {
    listEl.innerHTML = "<p style='color:var(--muted)'>Your bag is empty — add items from the catalog.</p>";
    totalEl.textContent = "$0";
    return;
  }
  listEl.innerHTML = "";
  let sum = 0;
  cart.forEach((c, idx) => {
    sum += c.price * c.qty;
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = \`<div><strong>\${c.name}</strong> <span style="color:var(--muted)">$\${c.price} each</span></div>
      <div style="display:flex;align-items:center;gap:8px;">
        <button class="qty-btn" data-d="-1" type="button">-</button>
        <strong>\${c.qty}</strong>
        <button class="qty-btn" data-d="1" type="button">+</button>
      </div>\`;
    row.querySelector('[data-d="-1"]').addEventListener("click", () => {
      c.qty -= 1; if (c.qty <= 0) cart.splice(idx, 1); renderCart();
    });
    row.querySelector('[data-d="1"]').addEventListener("click", () => {
      c.qty += 1; renderCart();
    });
    listEl.appendChild(row);
  });
  totalEl.textContent = "$" + sum.toLocaleString();
}
if (HAS_CART) {
  addToCart(ITEMS[0]);
  const chk = document.getElementById("checkout-btn");
  if (chk) chk.addEventListener("click", () => {
    const msg = document.getElementById("checkout-msg");
    if (msg) msg.classList.remove("hidden");
  });
}

// 4. Optional Interactive Extra Controls
${extraPage.js || ""}

// 5. Optional 3D Geometry Engine & 3D Tilt Stage
let extra3D = null;
const tiltStage = document.getElementById("tilt-stage");
const tiltInner = document.getElementById("tilt-inner");
const tiltGlare = document.getElementById("tilt-glare");
if (tiltStage && tiltInner) {
  tiltStage.addEventListener("pointermove", (e) => {
    const r = tiltStage.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    tiltInner.style.transform = \`rotateY(\${nx * 18}deg) rotateX(\${-ny * 16}deg) scale(1.04)\`;
    if (tiltGlare) tiltGlare.style.background = \`radial-gradient(circle at \${(nx + 0.5) * 100}% \${(ny + 0.5) * 100}%, rgba(255,255,255,0.22), transparent 55%)\`;
  });
  tiltStage.addEventListener("pointerleave", () => { tiltInner.style.transform = "rotateY(0) rotateX(0) scale(1)"; });
  const resetTilt = document.getElementById("reset-tilt-btn");
  if (resetTilt) resetTilt.addEventListener("click", () => { tiltInner.style.transform = "rotateY(0) rotateX(0) scale(1)"; });
}
if (IS_3D) {
  ${GEOMETRY_LIB_JS}
  const hero3D = mount3DStage("hero-3d", SHAPES[0], ${rgbJson});
  let sIdx = 0;
  const cyc = document.getElementById("cycle-3d-btn");
  if (cyc && hero3D) cyc.addEventListener("click", () => {
    sIdx = (sIdx + 1) % SHAPES.length;
    hero3D.setKind(SHAPES[sIdx]);
  });
  extra3D = mount3DStage("extra-3d", SHAPES[0], ${rgbJson});
  document.querySelectorAll("[data-shape]").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("[data-shape]").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    if (extra3D) extra3D.setKind(b.dataset.shape);
  }));
  document.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("[data-mode]").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    if (extra3D) extra3D.setMode(b.dataset.mode);
  }));
}

// 6. Contact Form
document.getElementById("site-contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("contact-ok").classList.remove("hidden");
});`;

  const react = `import { useState } from "react";

const ITEMS = ${JSON.stringify(items.map((x) => ({ name: x.name, cat: x.cat, meta: x.meta, desc: x.desc })), null, 2)};

export default function ${pascal(id)}Site() {
  const [route, setRoute] = useState("home");
  const [cat, setCat] = useState("All");

  return (
    <div style={{ minHeight: "100vh", background: "${theme.bg}", color: "${theme.text}" }} className="flex flex-col font-sans">
      <header className="flex items-center justify-between px-7 py-4 border-b border-white/10">
        <strong>${brand}</strong>
        <nav className="flex gap-3">
          {["home", "catalog", "extra", "about", "contact"].map((r) => (
            <button key={r} onClick={() => setRoute(r)} className="px-3 py-1 rounded-full text-sm capitalize">
              {r}
            </button>
          ))}
        </nav>
      </header>
      <main className="flex-1 max-w-6xl mx-auto w-full p-8">
        {route === "home" && (
          <div>
            <h1 className="text-5xl font-bold mb-4">${hero.headline}</h1>
            <p className="opacity-75 mb-6">${hero.lead}</p>
          </div>
        )}
        {route === "catalog" && (
          <div className="grid md:grid-cols-3 gap-4">
            {ITEMS.filter((i) => cat === "All" || i.cat === cat).map((i) => (
              <div key={i.name} className="p-4 rounded-xl border border-white/15">
                <small>{i.cat}</small>
                <h3 className="font-bold text-lg">{i.name}</h3>
                <p className="text-sm opacity-75">{i.desc}</p>
              </div>
            ))}
          </div>
        )}
        {route === "extra" && <h2 className="text-3xl font-bold">${extraPage.title}</h2>}
        {route === "about" && <h2 className="text-3xl font-bold">${about.headline}</h2>}
        {route === "contact" && <h2 className="text-3xl font-bold">${cfg.contactTitle}</h2>}
      </main>
    </div>
  );
}`;

  const prompt = `Build a complete 5-page ${category} website called "${brand}" (${title}):
- Pages: Home, ${cfg.catalogNav}, ${extraPage.navLabel}, About, and Contact with persistent sticky navigation and footer.
- Palette: background ${theme.bg}, surface ${theme.surface}, accent ${theme.accent}.
- Home: Hero ("${hero.headline}") with ${is3D ? "an interactive drag-to-orbit 3D Canvas geometry viewer" : "curated editorial feature cards"}, 3 featured cards, and 3 highlight pillars.
- ${cfg.catalogNav}: Filterable grid across ${cats.join(", ")} with item detail inspection${hasCart ? " and interactive shopping bag add/quantity/subtotal controls" : ""}.
- ${extraPage.navLabel}: ${extraPage.title} — ${extraPage.subtitle}.
- About & Contact: Brand story, 3 pillars, and validated inquiry form.`;

  return {
    id,
    title,
    section: "websites",
    category,
    originTier: "premium-inspired",
    previewImage: previewImage || heroImage || "",
    assets: assets.length ? assets : heroImage ? [heroImage] : [],
    gradient,
    subtitle,
    description,
    madeFor,
    stack,
    hint,
    html,
    css,
    js,
    react,
    prompt,
  };
}

function pascal(slug) {
  return slug
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join("");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
