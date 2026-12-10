import { COMMERCE_WEBSITES } from "./websites-commerce.js";
import { LIFESTYLE_WEBSITES } from "./websites-lifestyle.js";

const AETHER_SPATIAL = {
    id: "aether-spatial-3d",
    title: "Aether Spatial (3D Portfolio)",
    section: "websites",
    category: "Portfolio",
    originTier: "premium-inspired",
    gradient: "linear-gradient(135deg, #040711 0%, #0f172a 38%, #0284c7 75%, #38bdf8 100%)",
    subtitle: "Complete 5-page 3D architecture & spatial studio website",
    description:
      "A complete multi-page 3D website featuring Home, Work, interactive 3D Lab Configurator, About, and Contact/Estimator pages — powered by a real 3D projection & lighting engine with drag-to-orbit structures, 3D tilt cards, and procedural isometric 3D visuals.",
    madeFor: [
      "3D design & architecture studios",
      "Spatial computing & hardware brands",
      "Full multi-page agency websites",
      "Interactive product & portfolio launches",
    ],
    stack: ["HTML5", "3D Projection Engine", "Multi-Page SPA", "CSS 3D Tilt", "Vanilla JS"],
    hint: "Navigate all 5 pages (Home, Work, 3D Lab, About, Contact), drag the 3D structures to orbit, and switch 3D models & render modes in the 3D Lab!",
    html: `<div class="site-shell">
  <!-- Top Navigation -->
  <header class="site-nav">
    <button class="brand-btn" data-route="home" type="button">
      <span class="cube-icon" aria-hidden="true"></span>
      <span>AETHER<strong>3D</strong></span>
    </button>

    <nav class="nav-menu" aria-label="Main navigation">
      <button class="nav-item active" data-route="home" type="button">Home</button>
      <button class="nav-item" data-route="work" type="button">Work</button>
      <button class="nav-item" data-route="lab" type="button">3D Lab</button>
      <button class="nav-item" data-route="about" type="button">About</button>
      <button class="nav-item" data-route="contact" type="button">Contact</button>
    </nav>

    <div class="nav-right">
      <button class="nav-cta" data-route="contact" type="button">Start Project &rarr;</button>
      <button class="mobile-toggle" id="mobile-toggle" type="button" aria-label="Toggle menu">&#9776;</button>
    </div>
  </header>

  <!-- Mobile Drawer -->
  <div class="mobile-drawer hidden" id="mobile-drawer">
    <button class="nav-item" data-route="home" type="button">Home</button>
    <button class="nav-item" data-route="work" type="button">Work</button>
    <button class="nav-item" data-route="lab" type="button">3D Lab</button>
    <button class="nav-item" data-route="about" type="button">About</button>
    <button class="nav-item" data-route="contact" type="button">Contact</button>
  </div>

  <!-- PAGE 1: HOME -->
  <section class="page active" data-page="home">
    <div class="hero-grid">
      <div class="hero-copy">
        <span class="badge-pill">SPATIAL ARCHITECTURE &middot; 5-PAGE FULL SITE</span>
        <h1>We engineer <em>living 3D</em> spaces for the open web.</h1>
        <p class="lead">
          Aether Spatial combines real-time 3D geometry, architectural lighting, and multi-page storytelling into fast websites that feel physical under every scroll and drag.
        </p>
        <div class="cta-row">
          <button class="btn-solid" data-route="lab" type="button">Open 3D Lab &rarr;</button>
          <button class="btn-outline" data-route="work" type="button">View Case Studies</button>
        </div>
        <div class="hero-metrics">
          <div><strong>60 FPS</strong><span>Software &amp; WebGL 3D</span></div>
          <div><strong>48+</strong><span>Spatial Launches</span></div>
          <div><strong>5 Pages</strong><span>Complete Site Flow</span></div>
        </div>
      </div>

      <div class="hero-stage-card">
        <canvas id="hero-3d-canvas"></canvas>
        <div class="stage-overlay">
          <span>DRAG TO ORBIT &middot; TORUS KNOT</span>
          <button id="hero-cycle-btn" type="button">Switch 3D Form</button>
        </div>
      </div>
    </div>

    <div class="ticker">
      <div class="ticker-track">
        <span>NORDIC PAVILION</span><span>&bull;</span>
        <span>KINETIC LABS</span><span>&bull;</span>
        <span>SOLARIS TOWER</span><span>&bull;</span>
        <span>HELIOS AUDIO</span><span>&bull;</span>
        <span>ORBITAL OS</span><span>&bull;</span>
        <span>NORDIC PAVILION</span><span>&bull;</span>
        <span>KINETIC LABS</span><span>&bull;</span>
        <span>SOLARIS TOWER</span><span>&bull;</span>
        <span>HELIOS AUDIO</span><span>&bull;</span>
        <span>ORBITAL OS</span>
      </div>
    </div>

    <div class="section-wrap">
      <div class="section-head">
        <div>
          <p class="eyebrow">SELECTED 3D BUILDS</p>
          <h2>Structures engineered in real-time code</h2>
        </div>
        <button class="link-btn" data-route="work" type="button">Explore all projects &rarr;</button>
      </div>

      <div class="featured-grid">
        <article class="tilt-card" data-route="work">
          <div class="iso-art iso-tower">
            <svg viewBox="0 0 220 140" aria-hidden="true">
              <polygon points="110,16 174,48 110,80 46,48" fill="rgba(56,189,248,0.35)" stroke="#7dd3fc" stroke-width="1.5"/>
              <polygon points="46,48 110,80 110,126 46,94" fill="rgba(14,165,233,0.22)" stroke="#38bdf8" stroke-width="1.5"/>
              <polygon points="174,48 110,80 110,126 174,94" fill="rgba(2,132,199,0.4)" stroke="#38bdf8" stroke-width="1.5"/>
              <polygon points="110,32 148,51 110,70 72,51" fill="none" stroke="#e0f2fe" stroke-width="1"/>
            </svg>
          </div>
          <span class="cat">Architecture</span>
          <h3>Solaris Spire Pavilion</h3>
          <p>Interactive 3D structural twin with live sun-angle telemetry and visitor walkthrough.</p>
        </article>

        <article class="tilt-card" data-route="work">
          <div class="iso-art iso-cube">
            <svg viewBox="0 0 220 140" aria-hidden="true">
              <polygon points="110,18 164,45 110,72 56,45" fill="rgba(167,139,250,0.35)" stroke="#c4b5fd" stroke-width="1.5"/>
              <polygon points="56,45 110,72 110,122 56,95" fill="rgba(139,92,246,0.2)" stroke="#a78bfa" stroke-width="1.5"/>
              <polygon points="164,45 110,72 110,122 164,95" fill="rgba(109,40,217,0.45)" stroke="#a78bfa" stroke-width="1.5"/>
              <circle cx="110" cy="70" r="18" fill="none" stroke="#f5f3ff" stroke-width="1.4" stroke-dasharray="4 3"/>
            </svg>
          </div>
          <span class="cat">Spatial Web</span>
          <h3>Orbital OS Showcase</h3>
          <p>Zero-dependency polyhedral interface demonstrating spatial window layering.</p>
        </article>

        <article class="tilt-card" data-route="work">
          <div class="iso-art iso-prism">
            <svg viewBox="0 0 220 140" aria-hidden="true">
              <polygon points="110,16 170,104 50,104" fill="rgba(52,211,153,0.22)" stroke="#6ee7b7" stroke-width="1.5"/>
              <polygon points="110,16 170,104 134,122" fill="rgba(16,185,129,0.35)" stroke="#34d399" stroke-width="1.5"/>
              <line x1="110" y1="16" x2="110" y2="112" stroke="#a7f3d0" stroke-width="1.2" stroke-dasharray="3 3"/>
            </svg>
          </div>
          <span class="cat">Product 3D</span>
          <h3>Helios Monolith Speaker</h3>
          <p>Acoustic prism configurator with real-time material finishes and exploded geometry.</p>
        </article>
      </div>
    </div>

    <div class="section-wrap process-band">
      <p class="eyebrow">HOW WE BUILD</p>
      <h2>From CAD wireframe to live interactive web</h2>
      <div class="process-grid">
        <div class="p-step"><span>01</span><h3>Parametric Geometry</h3><p>Lightweight procedural meshes generated directly in code for instant first load.</p></div>
        <div class="p-step"><span>02</span><h3>Dynamic Lighting</h3><p>Normal-shaded facets, depth sorting, and responsive camera inertia on desktop &amp; mobile.</p></div>
        <div class="p-step"><span>03</span><h3>Multi-Page Flow</h3><p>Complete site architecture covering showcase, interactive configurator, story, and lead capture.</p></div>
      </div>
    </div>

    <div class="cta-banner">
      <div>
        <h2>Need a full 3D website shipped fast?</h2>
        <p>Test our geometry engine live in the 3D Lab or calculate your project scope.</p>
      </div>
      <div class="cta-row">
        <button class="btn-solid" data-route="contact" type="button">Estimate Scope</button>
        <button class="btn-outline" data-route="lab" type="button">Launch 3D Lab</button>
      </div>
    </div>
  </section>

  <!-- PAGE 2: WORK -->
  <section class="page" data-page="work">
    <div class="page-intro">
      <p class="eyebrow">PORTFOLIO ARCHIVE</p>
      <h1>Spatial structures &amp; 3D web experiences</h1>
      <div class="filter-pills" id="work-filters">
        <button class="active" data-cat="all" type="button">All Projects</button>
        <button data-cat="Architecture" type="button">Architecture</button>
        <button data-cat="Spatial Web" type="button">Spatial Web</button>
        <button data-cat="Product 3D" type="button">Product 3D</button>
      </div>
    </div>
    <div class="work-grid" id="work-grid"></div>
    <div class="brief-panel hidden" id="brief-panel">
      <div class="brief-head">
        <div>
          <span class="cat" id="brief-cat"></span>
          <h2 id="brief-title"></h2>
        </div>
        <button id="close-brief" class="btn-outline" type="button">Close Brief</button>
      </div>
      <p id="brief-desc"></p>
      <div class="brief-stats" id="brief-stats"></div>
    </div>
  </section>

  <!-- PAGE 3: 3D LAB -->
  <section class="page" data-page="lab">
    <div class="page-intro">
      <p class="eyebrow">INTERACTIVE 3D STRUCTURE CONFIGURATOR</p>
      <h1>Inspect &amp; orbit live 3D geometry</h1>
    </div>

    <div class="lab-layout">
      <div class="lab-viewport">
        <canvas id="lab-3d-canvas"></canvas>
        <div class="lab-telemetry" id="lab-telemetry">Vertices: 0 &middot; Faces: 0 &middot; Drag to rotate</div>
      </div>

      <aside class="lab-controls">
        <div class="ctrl-group">
          <label>3D Structure</label>
          <div class="ctrl-btns" id="shape-btns">
            <button class="active" data-shape="geodesic" type="button">Geodesic Dome</button>
            <button data-shape="torus" type="button">Torus Knot</button>
            <button data-shape="helix" type="button">Helix Tower</button>
            <button data-shape="monolith" type="button">Crystal Monolith</button>
          </div>
        </div>

        <div class="ctrl-group">
          <label>Render Mode</label>
          <div class="ctrl-btns" id="mode-btns">
            <button class="active" data-mode="shaded" type="button">Shaded + Wire</button>
            <button data-mode="wire" type="button">Wireframe</button>
            <button data-mode="points" type="button">Hologram Dots</button>
          </div>
        </div>

        <div class="ctrl-group">
          <label>Material Light</label>
          <div class="ctrl-btns" id="color-btns">
            <button class="active" data-color="cyan" type="button">Cyan Ice</button>
            <button data-color="amber" type="button">Solar Amber</button>
            <button data-color="emerald" type="button">Bio Emerald</button>
            <button data-color="violet" type="button">Nebula Violet</button>
          </div>
        </div>

        <div class="ctrl-group">
          <label for="speed-range">Auto-Orbit Speed: <span id="speed-val">1.0x</span></label>
          <input id="speed-range" type="range" min="0" max="2.5" step="0.1" value="1" />
        </div>
      </aside>
    </div>
  </section>

  <!-- PAGE 4: ABOUT -->
  <section class="page" data-page="about">
    <div class="page-intro">
      <p class="eyebrow">ABOUT THE STUDIO</p>
      <h1>Built by architects, graphics engineers &amp; typographers.</h1>
      <p class="lead">Founded in Zurich &amp; Tokyo, Aether Spatial designs 3D digital flagships that load under 50 KB without sacrificing depth or tactile motion.</p>
    </div>

    <div class="about-grid">
      <article class="about-card">
        <h3>2022 &middot; Origins</h3>
        <p>Started as an open-source WebGL &amp; software-3D research collective exploring zero-bloat spatial interfaces.</p>
      </article>
      <article class="about-card">
        <h3>2024 &middot; Spatial Engine</h3>
        <p>Released our parametric mesh kernel powering architectural digital twins and product configurators.</p>
      </article>
      <article class="about-card">
        <h3>2026 &middot; Global Practice</h3>
        <p>48+ flagship 3D launches shipped for robotics, climate tech, horology, and architectural studios.</p>
      </article>
    </div>

    <div class="team-grid">
      <div class="team-card"><div class="avatar">KL</div><strong>Klara Lindqvist</strong><span>Principal 3D Architect</span></div>
      <div class="team-card"><div class="avatar">RT</div><strong>Ren Takahashi</strong><span>Graphics &amp; Shaders Lead</span></div>
      <div class="team-card"><div class="avatar">AM</div><strong>Arjun Mehta</strong><span>Design Systems Director</span></div>
    </div>
  </section>

  <!-- PAGE 5: CONTACT & ESTIMATOR -->
  <section class="page" data-page="contact">
    <div class="page-intro">
      <p class="eyebrow">START A PROJECT</p>
      <h1>Scope estimator &amp; studio inquiry</h1>
    </div>

    <div class="contact-layout">
      <div class="estimator-box">
        <h3>Interactive Scope Estimator</h3>
        <div class="est-group">
          <label>Site Scale</label>
          <div class="est-opts" id="est-scale">
            <button class="active" data-val="4500" type="button">5-Page Studio ($4.5k)</button>
            <button data-val="8500" type="button">Full Product + 3D Lab ($8.5k)</button>
            <button data-val="14000" type="button">Enterprise Twin ($14k)</button>
          </div>
        </div>
        <div class="est-group">
          <label>3D Complexity</label>
          <div class="est-opts" id="est-3d">
            <button class="active" data-val="1500" type="button">Hero Sculpture (+$1.5k)</button>
            <button data-val="3500" type="button">Custom Configurator (+$3.5k)</button>
          </div>
        </div>
        <div class="est-total">
          <span>Estimated Investment</span>
          <strong id="est-price">$6,000</strong>
        </div>
      </div>

      <form class="contact-form" id="contact-form">
        <h3>Send Project Brief</h3>
        <input type="text" placeholder="Your name" required />
        <input type="email" placeholder="Work email" required />
        <textarea rows="4" placeholder="Tell us about your 3D structure or multi-page goals..." required></textarea>
        <button class="btn-solid" type="submit">Send Inquiry &rarr;</button>
        <p class="form-status hidden" id="form-status">Inquiry received! We will reply within 24 hours.</p>
      </form>
    </div>
  </section>

  <!-- Global Footer -->
  <footer class="site-footer">
    <div class="footer-grid">
      <div>
        <strong>AETHER3D</strong>
        <p>Spatial architecture &amp; interactive 3D websites.</p>
      </div>
      <div class="footer-links">
        <button data-route="home" type="button">Home</button>
        <button data-route="work" type="button">Work</button>
        <button data-route="lab" type="button">3D Lab</button>
        <button data-route="about" type="button">About</button>
        <button data-route="contact" type="button">Contact</button>
      </div>
    </div>
    <p class="legal">&copy; 2026 Aether Spatial Studio. Self-contained 5-page 3D template.</p>
  </footer>
</div>`,
    css: `* { box-sizing: border-box; margin: 0; }
:root {
  --bg: #050811;
  --surface: #0b1120;
  --card: #10182b;
  --border: rgba(148, 163, 184, 0.18);
  --text: #f8fafc;
  --muted: #94a3b8;
  --accent: #38bdf8;
}
body { background: var(--bg); color: var(--text); font-family: system-ui, -apple-system, sans-serif; line-height: 1.55; }
.hidden { display: none !important; }
.site-shell { min-height: 100vh; display: flex; flex-direction: column; overflow-x: clip; }

/* Navigation */
.site-nav { position: sticky; top: 0; z-index: 50; display: flex; align-items: center; justify-content: space-between; padding: 14px 28px; background: rgba(5, 8, 17, 0.86); backdrop-filter: blur(14px); border-bottom: 1px solid var(--border); gap: 16px; }
.brand-btn { display: inline-flex; align-items: center; gap: 10px; background: none; border: none; color: #fff; font-size: 16px; letter-spacing: 0.08em; cursor: pointer; }
.brand-btn strong { color: var(--accent); }
.cube-icon { width: 18px; height: 18px; border: 2px solid var(--accent); transform: rotate(45deg); box-shadow: 0 0 12px rgba(56, 189, 248, 0.45); }
.nav-menu { display: flex; gap: 6px; }
.nav-item { background: transparent; border: 1px solid transparent; color: var(--muted); padding: 7px 14px; border-radius: 999px; font-size: 13.5px; font-weight: 500; cursor: pointer; transition: 0.18s; }
.nav-item:hover { color: #fff; background: rgba(255,255,255,0.06); }
.nav-item.active { background: #fff; color: #050811; font-weight: 600; }
.nav-right { display: flex; align-items: center; gap: 10px; }
.nav-cta { background: var(--accent); color: #04121f; border: none; padding: 8px 16px; border-radius: 999px; font-weight: 700; font-size: 13px; cursor: pointer; }
.mobile-toggle { display: none; align-items: center; justify-content: center; width: 38px; height: 38px; padding: 0; background: rgba(255,255,255,0.08); color: #fff; border: 1px solid var(--border); border-radius: 10px; font-size: 16px; cursor: pointer; transition: background 0.2s ease, transform 0.18s ease; }
.mobile-toggle:active { transform: scale(0.93); }
.mobile-drawer { display: flex; flex-direction: column; gap: 6px; padding: 14px 24px; background: var(--surface); border-bottom: 1px solid var(--border); animation: fadeIn 0.22s cubic-bezier(0.22, 1, 0.36, 1) both; }

/* Pages */
.page { display: none; flex: 1; }
.page.active { display: block; animation: fadeIn 0.32s cubic-bezier(0.22, 1, 0.36, 1) both; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

/* Home Hero */
.hero-grid { max-width: 1200px; margin: 0 auto; padding: 48px 28px; display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 36px; align-items: center; }
.badge-pill { display: inline-block; font-family: monospace; font-size: 11.5px; letter-spacing: 0.14em; color: var(--accent); background: rgba(56,189,248,0.12); border: 1px solid rgba(56,189,248,0.3); padding: 5px 12px; border-radius: 999px; margin-bottom: 16px; }
h1 { font-size: clamp(2.1rem, 4.4vw, 3.6rem); line-height: 1.06; letter-spacing: -0.03em; margin-bottom: 16px; }
h1 em { font-family: Georgia, serif; font-style: italic; font-weight: 400; color: #7dd3fc; }
.lead { color: var(--muted); font-size: 15.5px; max-width: 540px; margin-bottom: 24px; }
.cta-row { display: flex; gap: 12px; flex-wrap: wrap; }
.btn-solid { background: #fff; color: #050811; border: none; padding: 11px 22px; border-radius: 999px; font-weight: 700; cursor: pointer; }
.btn-outline { background: rgba(255,255,255,0.06); color: #fff; border: 1px solid var(--border); padding: 11px 22px; border-radius: 999px; font-weight: 600; cursor: pointer; }
.hero-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 28px; padding-top: 20px; border-top: 1px solid var(--border); }
.hero-metrics strong { display: block; font-size: 20px; }
.hero-metrics span { font-size: 12px; color: var(--muted); }

.hero-stage-card { position: relative; height: 390px; border-radius: 24px; background: radial-gradient(circle at 50% 45%, #0f1f3d, #060913 72%); border: 1px solid var(--border); overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,0.5); }
#hero-3d-canvas { width: 100%; height: 100%; display: block; cursor: grab; }
.stage-overlay { position: absolute; left: 16px; right: 16px; bottom: 14px; display: flex; justify-content: space-between; align-items: center; font-family: monospace; font-size: 11px; color: #cbd5e1; pointer-events: none; }
.stage-overlay button { pointer-events: auto; background: rgba(5,8,17,0.75); color: #fff; border: 1px solid var(--border); padding: 6px 12px; border-radius: 999px; cursor: pointer; font-size: 11.5px; }

/* Ticker */
.ticker { border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 12px 0; overflow: hidden; background: rgba(255,255,255,0.02); }
.ticker-track { display: flex; gap: 24px; width: max-content; font-family: monospace; font-size: 12px; color: var(--muted); animation: tick 22s linear infinite; }
@keyframes tick { from { transform: translateX(0); } to { transform: translateX(-50%); } }

/* Sections */
.section-wrap { max-width: 1200px; margin: 0 auto; padding: 52px 28px; }
.section-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; margin-bottom: 24px; }
.eyebrow { font-family: monospace; font-size: 11.5px; letter-spacing: 0.14em; color: var(--accent); margin-bottom: 6px; }
.link-btn { background: none; border: none; color: var(--accent); font-weight: 600; cursor: pointer; }

.featured-grid, .work-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 18px; }
.tilt-card, .work-card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 18px; cursor: pointer; transition: transform 0.22s ease, border-color 0.22s ease; }
.tilt-card:hover, .work-card:hover { transform: translateY(-4px); border-color: var(--accent); }
.iso-art { height: 140px; border-radius: 12px; background: radial-gradient(circle at 50% 45%, rgba(56,189,248,0.14), rgba(5,8,17,0.9)); border: 1px solid var(--border); display: grid; place-items: center; margin-bottom: 14px; }
.iso-art svg { width: 100%; height: 120px; }
.cat { font-family: monospace; font-size: 11px; color: var(--accent); text-transform: uppercase; }
.tilt-card h3, .work-card h3 { margin: 6px 0; font-size: 18px; }
.tilt-card p, .work-card p { font-size: 13.5px; color: var(--muted); }

.process-band { border-top: 1px solid var(--border); }
.process-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-top: 20px; }
.p-step { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 20px; }
.p-step span { font-family: monospace; color: var(--accent); font-size: 12px; }
.p-step h3 { margin: 8px 0 6px; }
.p-step p { color: var(--muted); font-size: 13.5px; }

.cta-banner { max-width: 1144px; margin: 12px auto 48px; padding: 28px; border-radius: 20px; background: linear-gradient(135deg, #0f172a, #0c4a6e); border: 1px solid rgba(56,189,248,0.35); display: flex; justify-content: space-between; align-items: center; gap: 20px; flex-wrap: wrap; }
.cta-banner p { color: #bae6fd; font-size: 14px; margin-top: 4px; }

/* Work Page */
.page-intro { max-width: 1200px; margin: 0 auto; padding: 40px 28px 20px; }
.filter-pills { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 18px; }
.filter-pills button { background: var(--surface); color: var(--muted); border: 1px solid var(--border); padding: 7px 14px; border-radius: 999px; cursor: pointer; font-size: 13px; }
.filter-pills button.active { background: #fff; color: #050811; font-weight: 600; }
.work-grid { max-width: 1200px; margin: 0 auto; padding: 10px 28px 48px; }
.brief-panel { max-width: 1144px; margin: 0 auto 48px; background: var(--surface); border: 1px solid var(--accent); border-radius: 18px; padding: 24px; }
.brief-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px; }
.brief-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 16px; }
.brief-stats div { background: rgba(255,255,255,0.04); border-radius: 10px; padding: 12px; }

/* 3D Lab */
.lab-layout { max-width: 1200px; margin: 0 auto; padding: 10px 28px 56px; display: grid; grid-template-columns: 1fr 310px; gap: 20px; }
.lab-viewport { position: relative; height: 430px; border-radius: 20px; background: radial-gradient(circle at 50% 45%, #0f172a, #04060d 75%); border: 1px solid var(--border); overflow: hidden; }
#lab-3d-canvas { width: 100%; height: 100%; display: block; cursor: grab; }
.lab-telemetry { position: absolute; left: 16px; bottom: 14px; font-family: monospace; font-size: 11.5px; color: #cbd5e1; background: rgba(5,8,17,0.72); padding: 5px 10px; border-radius: 8px; }
.lab-controls { background: var(--surface); border: 1px solid var(--border); border-radius: 20px; padding: 20px; display: flex; flex-direction: column; gap: 18px; }
.ctrl-group label { display: block; font-family: monospace; font-size: 11.5px; color: var(--muted); text-transform: uppercase; margin-bottom: 8px; }
.ctrl-btns { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.ctrl-btns button { background: rgba(255,255,255,0.05); color: var(--muted); border: 1px solid var(--border); padding: 8px 10px; border-radius: 10px; font-size: 12px; cursor: pointer; }
.ctrl-btns button.active { background: var(--accent); color: #04121f; border-color: var(--accent); font-weight: 700; }
input[type="range"] { width: 100%; accent-color: var(--accent); }

/* About */
.about-grid, .team-grid { max-width: 1200px; margin: 0 auto; padding: 12px 28px 32px; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
.about-card, .team-card { background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 20px; }
.about-card p { color: var(--muted); font-size: 14px; margin-top: 8px; }
.team-card { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
.avatar { width: 42px; height: 42px; border-radius: 12px; background: linear-gradient(135deg, #38bdf8, #818cf8); color: #050811; font-weight: 800; display: grid; place-items: center; margin-bottom: 6px; }
.team-card span { color: var(--muted); font-size: 13px; }

/* Contact */
.contact-layout { max-width: 1200px; margin: 0 auto; padding: 10px 28px 56px; display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.estimator-box, .contact-form { background: var(--surface); border: 1px solid var(--border); border-radius: 20px; padding: 24px; display: flex; flex-direction: column; gap: 14px; }
.est-group label { display: block; font-size: 12px; color: var(--muted); margin-bottom: 6px; }
.est-opts { display: flex; gap: 8px; flex-wrap: wrap; }
.est-opts button { background: rgba(255,255,255,0.05); color: var(--muted); border: 1px solid var(--border); padding: 8px 12px; border-radius: 10px; font-size: 12.5px; cursor: pointer; }
.est-opts button.active { background: #fff; color: #050811; font-weight: 600; }
.est-total { margin-top: auto; padding-top: 16px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; align-items: baseline; }
.est-total strong { font-size: 28px; color: var(--accent); }
.contact-form input, .contact-form textarea { background: #060913; border: 1px solid var(--border); border-radius: 10px; padding: 11px 14px; color: #fff; font-family: inherit; }
.form-status { color: #4ade80; font-size: 13.5px; font-weight: 600; }

/* Footer */
.site-footer { border-top: 1px solid var(--border); background: #03050b; padding: 28px; margin-top: auto; }
.footer-grid { max-width: 1200px; margin: 0 auto 14px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }
.footer-grid p { color: var(--muted); font-size: 13px; margin-top: 4px; }
.footer-links { display: flex; gap: 12px; flex-wrap: wrap; }
.footer-links button { background: none; border: none; color: var(--muted); cursor: pointer; font-size: 13px; }
.footer-links button:hover { color: #fff; }
.legal { max-width: 1200px; margin: 0 auto; font-size: 12px; color: #64748b; }

@media (max-width: 860px) {
  .nav-inner { padding: 12px 16px; }
  .nav-menu, .nav-cta { display: none; }
  .mobile-toggle { display: inline-flex; }
  .hero-grid, .lab-layout, .contact-layout, .about-grid { grid-template-columns: 1fr; }
  .hero-grid, .section-band, .page-header, .lab-layout, .contact-layout, .site-footer { padding-left: 16px; padding-right: 16px; }
  .featured-grid, .work-grid, .team-grid { grid-template-columns: repeat(auto-fit, minmax(min(270px, 100%), 1fr)); }
}
@media (max-width: 540px) {
  .hero-metrics, .brief-stats { grid-template-columns: 1fr; gap: 10px; }
  .hero-ctas { flex-direction: column; align-items: stretch; }
  .hero-ctas a, .hero-ctas button { width: 100%; text-align: center; justify-content: center; }
  #hero-canvas, #lab-canvas { height: 260px; }
}`,
    js: `// 1. Multi-Page Client Router (works cleanly in standalone files & iframes)
const pages = Array.from(document.querySelectorAll(".page"));
const navButtons = Array.from(document.querySelectorAll("[data-route]"));
const drawer = document.getElementById("mobile-drawer");

function navigate(route) {
  pages.forEach((p) => p.classList.toggle("active", p.dataset.page === route));
  document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b.dataset.route === route));
  drawer.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (route === "lab") labEngine.resize();
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => navigate(btn.dataset.route));
});
document.getElementById("mobile-toggle").addEventListener("click", () => {
  drawer.classList.toggle("hidden");
});

// 2. Real-Time 3D Projection & Lighting Engine (Zero External Dependencies)
function buildGeometry(kind) {
  const verts = [], faces = [];
  if (kind === "geodesic") {
    const t = (1 + Math.sqrt(5)) / 2;
    const raw = [
      [-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],
      [0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],
      [t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]
    ];
    raw.forEach(([x,y,z]) => { const l = Math.hypot(x,y,z); verts.push([x/l*1.45, y/l*1.45, z/l*1.45]); });
    faces.push(
      [0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],
      [1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
      [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],
      [4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]
    );
  } else if (kind === "torus") {
    const segs = 36, radSeg = 10, R = 1.0, r = 0.28;
    for (let i = 0; i < segs; i++) {
      const u = (i / segs) * Math.PI * 2;
      const cx = (R + 0.36 * Math.cos(3 * u)) * Math.cos(2 * u);
      const cy = (R + 0.36 * Math.cos(3 * u)) * Math.sin(2 * u);
      const cz = 0.45 * Math.sin(3 * u);
      for (let j = 0; j < radSeg; j++) {
        const v = (j / radSeg) * Math.PI * 2;
        verts.push([cx + Math.cos(v) * r * Math.cos(2 * u), cy + Math.cos(v) * r * Math.sin(2 * u), cz + Math.sin(v) * r]);
      }
    }
    for (let i = 0; i < segs; i++) {
      const ni = (i + 1) % segs;
      for (let j = 0; j < radSeg; j++) {
        const nj = (j + 1) % radSeg;
        faces.push([i * radSeg + j, ni * radSeg + j, ni * radSeg + nj, i * radSeg + nj]);
      }
    }
  } else if (kind === "helix") {
    const levels = 18;
    for (let i = 0; i < levels; i++) {
      const y = -1.4 + (i / (levels - 1)) * 2.8;
      const a = i * 0.42;
      const s = 0.72 * (1 - i * 0.025);
      for (let k = 0; k < 4; k++) {
        const ak = a + k * Math.PI * 0.5;
        verts.push([Math.cos(ak) * s, y, Math.sin(ak) * s]);
      }
    }
    for (let i = 0; i < levels - 1; i++) {
      for (let k = 0; k < 4; k++) {
        const nk = (k + 1) % 4;
        faces.push([i * 4 + k, (i + 1) * 4 + k, (i + 1) * 4 + nk, i * 4 + nk]);
      }
    }
  } else {
    // Crystal Monolith
    verts.push([0, -1.55, 0], [0, 1.65, 0]);
    const ring = 6;
    for (let i = 0; i < ring; i++) {
      const a = (i / ring) * Math.PI * 2;
      verts.push([Math.cos(a) * 0.85, -0.4, Math.sin(a) * 0.85]);
      verts.push([Math.cos(a + 0.25) * 0.65, 0.55, Math.sin(a + 0.25) * 0.65]);
    }
    for (let i = 0; i < ring; i++) {
      const ni = (i + 1) % ring;
      const b1 = 2 + i * 2, t1 = b1 + 1, b2 = 2 + ni * 2, t2 = b2 + 1;
      faces.push([0, b2, b1], [b1, b2, t2, t1], [1, t1, t2]);
    }
  }
  return { verts, faces };
}

function create3DCanvas(canvasId, initialShape, onStats) {
  const canvas = document.getElementById(canvasId);
  const ctx = canvas.getContext("2d");
  const palettes = {
    cyan: [56, 189, 248],
    amber: [251, 191, 36],
    emerald: [52, 211, 153],
    violet: [167, 139, 250],
  };
  const state = { shape: initialShape, mode: "shaded", color: "cyan", speed: 1, rx: 0.45, ry: 0.3, drag: false, lx: 0, ly: 0 };
  let geo = buildGeometry(initialShape);

  function resize() {
    canvas.width = canvas.clientWidth || 500;
    canvas.height = canvas.clientHeight || 390;
  }
  window.addEventListener("resize", resize);
  resize();

  canvas.addEventListener("pointerdown", (e) => { state.drag = true; state.lx = e.clientX; state.ly = e.clientY; });
  window.addEventListener("pointermove", (e) => {
    if (!state.drag) return;
    state.ry += (e.clientX - state.lx) * 0.01;
    state.rx += (e.clientY - state.ly) * 0.01;
    state.lx = e.clientX; state.ly = e.clientY;
  });
  window.addEventListener("pointerup", () => { state.drag = false; });

  function project(v) {
    const cosX = Math.cos(state.rx), sinX = Math.sin(state.rx);
    const cosY = Math.cos(state.ry), sinY = Math.sin(state.ry);
    const x1 = v[0] * cosY - v[2] * sinY;
    const z1 = v[0] * sinY + v[2] * cosY;
    const y2 = v[1] * cosX - z1 * sinX;
    const z2 = v[1] * sinX + z1 * cosX;
    const fov = Math.min(canvas.width, canvas.height) * 0.56;
    const dist = 4.2 + z2;
    return [canvas.width / 2 + (x1 * fov) / dist, canvas.height / 2 + (y2 * fov) / dist, z2, x1, y2];
  }

  function render() {
    if (!state.drag) state.ry += 0.008 * state.speed;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const pVerts = geo.verts.map(project);
    const [r, g, b] = palettes[state.color];

    if (state.mode === "points") {
      pVerts.forEach(([x, y, z]) => {
        const a = Math.max(0.25, Math.min(1, 0.7 - z * 0.25));
        ctx.fillStyle = \`rgba(\${r},\${g},\${b},\${a})\`;
        ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill();
      });
    } else {
      const sorted = geo.faces.map((f) => {
        const pts = f.map((i) => pVerts[i]);
        const avgZ = pts.reduce((s, p) => s + p[2], 0) / pts.length;
        const ax = pts[1][3] - pts[0][3], ay = pts[1][4] - pts[0][4];
        const bx = pts[2][3] - pts[0][3], by = pts[2][4] - pts[0][4];
        const nz = ax * by - ay * bx;
        return { pts, avgZ, shade: Math.max(0.18, Math.min(1, 0.45 + nz * 0.35)) };
      }).sort((a, b2) => b2.avgZ - a.avgZ);

      sorted.forEach(({ pts, shade }) => {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.closePath();
        if (state.mode === "shaded") {
          ctx.fillStyle = \`rgba(\${Math.round(r * shade)},\${Math.round(g * shade)},\${Math.round(b * shade)},0.76)\`;
          ctx.fill();
        }
        ctx.strokeStyle = \`rgba(\${r},\${g},\${b},0.75)\`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      });
    }
    requestAnimationFrame(render);
  }
  render();

  return {
    resize,
    setShape(s) { state.shape = s; geo = buildGeometry(s); if (onStats) onStats(geo); },
    setMode(m) { state.mode = m; },
    setColor(c) { state.color = c; },
    setSpeed(sp) { state.speed = sp; },
    getGeo: () => geo,
  };
}

const heroShapes = ["torus", "geodesic", "helix", "monolith"];
let heroShapeIdx = 0;
const heroEngine = create3DCanvas("hero-3d-canvas", "torus");
document.getElementById("hero-cycle-btn").addEventListener("click", () => {
  heroShapeIdx = (heroShapeIdx + 1) % heroShapes.length;
  heroEngine.setShape(heroShapes[heroShapeIdx]);
});

const telemetry = document.getElementById("lab-telemetry");
const labEngine = create3DCanvas("lab-3d-canvas", "geodesic", (g) => {
  telemetry.textContent = \`Vertices: \${g.verts.length} · Faces: \${g.faces.length} · Drag to rotate\`;
});
telemetry.textContent = \`Vertices: \${labEngine.getGeo().verts.length} · Faces: \${labEngine.getGeo().faces.length} · Drag to rotate\`;

document.querySelectorAll("#shape-btns button").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll("#shape-btns button").forEach((x) => x.classList.remove("active"));
  b.classList.add("active");
  labEngine.setShape(b.dataset.shape);
}));
document.querySelectorAll("#mode-btns button").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll("#mode-btns button").forEach((x) => x.classList.remove("active"));
  b.classList.add("active");
  labEngine.setMode(b.dataset.mode);
}));
document.querySelectorAll("#color-btns button").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll("#color-btns button").forEach((x) => x.classList.remove("active"));
  b.classList.add("active");
  labEngine.setColor(b.dataset.color);
}));
document.getElementById("speed-range").addEventListener("input", (e) => {
  const v = Number(e.target.value);
  document.getElementById("speed-val").textContent = v.toFixed(1) + "x";
  labEngine.setSpeed(v);
});

// 3. Work Portfolio Filter + Interactive Brief Drawer
const projects = [
  { title: "Solaris Spire Pavilion", cat: "Architecture", desc: "Real-time structural digital twin with wind-load polygons and seasonal solar tracking.", stats: ["14,200 Polygons", "42 KB Bundle", "60 FPS Mobile"] },
  { title: "Orbital OS Showcase", cat: "Spatial Web", desc: "Depth-sorted polyhedral interface built for a spatial operating system announcement.", stats: ["0 Dependencies", "5 Interactive Scenes", "99 Lighthouse"] },
  { title: "Helios Monolith Speaker", cat: "Product 3D", desc: "Interactive acoustic prism configurator allowing users to inspect internal drivers.", stats: ["4 Material Shaders", "+62% Engagement", "Custom WebGL"] },
  { title: "Nordic Timber Atrium", cat: "Architecture", desc: "Modular timber grid pavilion visualized through isometric CAD lines and live lighting.", stats: ["Parametric Grid", "3D Walkthrough", "Zurich Expo"] }
];
const workGrid = document.getElementById("work-grid");
const brief = document.getElementById("brief-panel");
function renderWork(filter = "all") {
  workGrid.innerHTML = "";
  projects.filter((p) => filter === "all" || p.cat === filter).forEach((p) => {
    const card = document.createElement("article");
    card.className = "work-card";
    card.innerHTML = \`<span class="cat">\${p.cat}</span><h3>\${p.title}</h3><p>\${p.desc}</p>\`;
    card.addEventListener("click", () => {
      document.getElementById("brief-cat").textContent = p.cat;
      document.getElementById("brief-title").textContent = p.title;
      document.getElementById("brief-desc").textContent = p.desc;
      document.getElementById("brief-stats").innerHTML = p.stats.map((s) => \`<div><strong>\${s}</strong></div>\`).join("");
      brief.classList.remove("hidden");
    });
    workGrid.appendChild(card);
  });
}
renderWork();
document.querySelectorAll("#work-filters button").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll("#work-filters button").forEach((x) => x.classList.remove("active"));
  b.classList.add("active");
  renderWork(b.dataset.cat);
}));
document.getElementById("close-brief").addEventListener("click", () => brief.classList.add("hidden"));

// 4. Scope Estimator & Contact Form
let scalePrice = 4500, d3Price = 1500;
function updateEst() { document.getElementById("est-price").textContent = "$" + (scalePrice + d3Price).toLocaleString(); }
document.querySelectorAll("#est-scale button").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll("#est-scale button").forEach((x) => x.classList.remove("active"));
  b.classList.add("active"); scalePrice = Number(b.dataset.val); updateEst();
}));
document.querySelectorAll("#est-3d button").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll("#est-3d button").forEach((x) => x.classList.remove("active"));
  b.classList.add("active"); d3Price = Number(b.dataset.val); updateEst();
}));
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("form-status").classList.remove("hidden");
});`,
    react: `import { useState, useEffect, useRef } from "react";

const PAGES = ["home", "work", "lab", "about", "contact"];

export default function AetherSpatialSite() {
  const [route, setRoute] = useState("home");
  const [shape, setShape] = useState("torus");
  const [scaleCost, setScaleCost] = useState(4500);
  const [complexityCost, setComplexityCost] = useState(1500);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let angle = 0, raf;
    const render = () => {
      angle += 0.015;
      canvas.width = canvas.clientWidth || 480;
      canvas.height = canvas.clientHeight || 360;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = canvas.width / 2, cy = canvas.height / 2;
      ctx.strokeStyle = "#38bdf8";
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 + angle;
        const x = cx + Math.cos(a) * 110 * Math.cos(a * 0.5);
        const y = cy + Math.sin(a * 2) * 70;
        ctx.strokeRect(x - 10, y - 10, 20, 20);
      }
      raf = requestAnimationFrame(render);
    };
    render();
    return () => cancelAnimationFrame(raf);
  }, [route, shape]);

  return (
    <div className="min-h-screen bg-[#050811] text-slate-50 flex flex-col">
      <header className="flex items-center justify-between px-7 py-4 border-b border-slate-800">
        <strong className="tracking-widest">AETHER3D</strong>
        <nav className="flex gap-2">
          {PAGES.map((p) => (
            <button
              key={p}
              onClick={() => setRoute(p)}
              className={\`px-4 py-1.5 rounded-full text-sm capitalize \${route === p ? "bg-white text-black font-semibold" : "text-slate-400"}\`}
            >
              {p}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full p-8">
        {route === "home" && (
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-4">We engineer living 3D spaces.</h1>
              <p className="text-slate-400 mb-6">Complete 5-page spatial website with interactive 3D geometry.</p>
              <button onClick={() => setRoute("lab")} className="px-6 py-3 rounded-full bg-sky-400 text-slate-950 font-bold">Open 3D Lab</button>
            </div>
            <canvas ref={canvasRef} className="w-full h-80 rounded-2xl border border-slate-800 bg-slate-950" />
          </div>
        )}
        {route === "work" && <h2 className="text-3xl font-bold">Spatial Portfolio Archive</h2>}
        {route === "lab" && (
          <div>
            <h2 className="text-3xl font-bold mb-4">Interactive 3D Lab ({shape})</h2>
            <div className="flex gap-2 mb-4">
              {["geodesic", "torus", "helix", "monolith"].map((s) => (
                <button key={s} onClick={() => setShape(s)} className="px-4 py-2 rounded-lg bg-slate-800">{s}</button>
              ))}
            </div>
            <canvas ref={canvasRef} className="w-full h-96 rounded-2xl border border-slate-800 bg-slate-950" />
          </div>
        )}
        {route === "about" && <h2 className="text-3xl font-bold">About Aether Spatial Studio</h2>}
        {route === "contact" && (
          <div>
            <h2 className="text-3xl font-bold mb-4">Scope Estimator: \${(scaleCost + complexityCost).toLocaleString()}</h2>
            <button onClick={() => { setScaleCost(8500); setComplexityCost(3500); }} className="px-4 py-2 rounded-lg bg-sky-400 text-black font-semibold">
              Select Full 3D Package
            </button>
          </div>
        )}
      </main>
    </div>
  );
}`,
    prompt: `Build a complete, multi-page 3D architecture & spatial studio website called "Aether Spatial (AETHER3D)" with 5 full pages in a clean dark slate aesthetic (#050811, #38bdf8 sky accent):

1. Persistent Sticky Header + Mobile Drawer + Global Footer:
   - Brand logo with rotated 3D cube mark, 5 route buttons (Home, Work, 3D Lab, About, Contact), and "Start Project ->" CTA.
2. Page 1 — Home:
   - Split 3D Hero with headline, metrics (60 FPS, 48+ launches, 5 pages), and an interactive drag-to-orbit 3D Canvas featuring a button to cycle 3D structures.
   - Client marquee ticker, 3 featured case-study cards with procedural 3D isometric SVG structures, 3-step build process grid, and CTA banner.
3. Page 2 — Work:
   - Category filter pills (All, Architecture, Spatial Web, Product 3D), portfolio grid, and an interactive Project Brief panel showing project stats when clicked.
4. Page 3 — 3D Lab Configurator:
   - Large interactive 3D Canvas powered by a custom 3D projection & depth-sorted Lambert shading engine supporting 4 switchable structures (Geodesic Dome, Torus Knot, Helix Tower, Crystal Monolith), 3 render modes (Shaded+Wire, Wireframe, Hologram Dots), 4 lighting palettes, speed slider, and live vertex/face telemetry.
5. Page 4 — About:
   - Studio story, 3-column timeline cards, and team member cards.
6. Page 5 — Contact & Scope Estimator:
   - Interactive project cost estimator (Site Scale + 3D Complexity updating total live) paired with a validated project inquiry form.`,
};

export const FULL_WEBSITES = [
  AETHER_SPATIAL,
  ...COMMERCE_WEBSITES,
  ...LIFESTYLE_WEBSITES,
];
