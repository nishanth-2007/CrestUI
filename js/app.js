import { createZipBlob, triggerDownload } from "./zip.js";

let CATALOG = [];
let buildStandaloneHtml = null;
let buildProjectFiles = null;
let pascalName = null;
let catalogLoadPromise = null;

async function ensureCatalogLoaded() {
  if (CATALOG.length && buildStandaloneHtml) return true;
  if (!catalogLoadPromise) {
    catalogLoadPromise = (async () => {
      const mod = await import("/api/catalog?file=bundle.js");
      buildStandaloneHtml = mod.buildStandaloneHtml;
      buildProjectFiles = mod.buildProjectFiles;
      pascalName = mod.pascalName;
      CATALOG = [
        ...mod.FULL_WEBSITES,
        ...mod.PREMIUM_TEMPLATES.slice(0, 5),
        ...mod.FREE_TEMPLATES.slice(0, 4),
        ...mod.PREMIUM_TEMPLATES.slice(5),
        ...mod.FREE_TEMPLATES.slice(4),
        ...mod.COMPONENTS,
        ...mod.SHADERS,
        ...mod.SECTIONS_AND_UI,
      ];
      if (els.statTotal) els.statTotal.textContent = String(CATALOG.length);
      if (els.statCategories) els.statCategories.textContent = String(new Set(CATALOG.map((x) => x.category)).size);
    })().catch((err) => {
      catalogLoadPromise = null;
      throw err;
    });
  }
  await catalogLoadPromise;
  return true;
}

const state = {
  section: "all",
  category: "all",
  query: "",
  activeItem: null,
  activeTab: "preview",
  activeSubfile: "full",
};

const els = {
  grid: document.getElementById("library-grid"),
  empty: document.getElementById("empty-state"),
  categoryPills: document.getElementById("category-pills"),
  searchInput: document.getElementById("search-input"),
  clearSearchBtn: document.getElementById("clear-search-btn"),
  emptyText: document.getElementById("empty-text"),
  navContainer: document.getElementById("nav-links"),
  mobileMenuBtn: document.getElementById("mobile-menu-btn"),
  navLinks: Array.from(document.querySelectorAll(".nav-link")),
  statTotal: document.getElementById("stat-total"),
  statCategories: document.getElementById("stat-categories"),
  eyebrow: document.getElementById("library-eyebrow"),
  heading: document.getElementById("library-heading"),
  modal: document.getElementById("detail-modal"),
  modalTitle: document.getElementById("modal-title"),
  modalSectionBadge: document.getElementById("modal-section-badge"),
  modalCategoryBadge: document.getElementById("modal-category-badge"),
  modalOriginBadge: document.getElementById("modal-origin-badge"),
  modalDesc: document.getElementById("modal-description"),
  modalMadeFor: document.getElementById("modal-made-for"),
  modalStack: document.getElementById("modal-stack"),
  previewHint: document.getElementById("preview-hint"),
  previewIframe: document.getElementById("preview-iframe"),
  codeViewer: document.getElementById("code-viewer"),
  reactViewer: document.getElementById("react-viewer"),
  reactFilename: document.getElementById("react-filename"),
  promptViewer: document.getElementById("prompt-viewer"),
  modalTabs: Array.from(document.querySelectorAll(".modal-tab")),
  tabPanes: Array.from(document.querySelectorAll(".tab-pane")),
  modalSidebar: document.getElementById("pane-details"),
  subfileBtns: Array.from(document.querySelectorAll(".subfile-btn")),
  infoModal: document.getElementById("info-modal"),
  navAuthButtons: document.getElementById("nav-auth-buttons"),
  navUserPill: document.getElementById("nav-user-pill"),
  navUserName: document.getElementById("nav-user-name"),
  logoutBtn: document.getElementById("logout-btn"),
  toast: document.getElementById("toast"),
};

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2400);
}

function getSectionItems() {
  if (state.section === "all") return CATALOG;
  return CATALOG.filter((item) => item.section === state.section);
}

function getFilteredItems() {
  const q = state.query.trim().toLowerCase();
  return getSectionItems().filter((item) => {
    if (state.category !== "all" && item.category !== state.category) return false;
    if (q) {
      const hay = `${item.title} ${item.category} ${item.section} ${item.subtitle} ${item.description} ${item.stack.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function clearSearch(silent = false) {
  state.query = "";
  els.searchInput.value = "";
  if (els.clearSearchBtn) els.clearSearchBtn.classList.add("hidden");
  if (!silent) showToast("Cleared search filter");
}

function renderCategoryPills() {
  const sectionItems = getSectionItems();
  const cats = ["all", ...new Set(sectionItems.map((item) => item.category))];
  if (!cats.includes(state.category)) state.category = "all";

  els.categoryPills.innerHTML = "";
  for (const cat of cats) {
    const count = cat === "all" ? sectionItems.length : sectionItems.filter((x) => x.category === cat).length;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-pill${state.category === cat ? " active" : ""}`;
    btn.innerHTML = `${escapeHtml(cat === "all" ? "All Categories" : cat)}<span class="pill-count">${count}</span>`;
    btn.addEventListener("click", () => {
      state.category = cat;
      // If an active search term yields 0 matches in the newly clicked category, clear the stale search automatically
      if (state.query.trim() && getFilteredItems().length === 0) {
        const oldQuery = state.query.trim();
        clearSearch(true);
        showToast(`Cleared "${oldQuery}" search to show ${cat === "all" ? "All Categories" : cat}`);
      }
      renderCategoryPills();
      renderGrid();
    });
    els.categoryPills.appendChild(btn);
  }
}

function renderGrid() {
  els.grid.innerHTML = "";
  if (!currentUser || !currentUser.email) {
    if (els.empty) els.empty.classList.add("hidden");
    return;
  }
  const items = getFilteredItems();

  const sectionNames = {
    all: "Every template, component & shader — free to download",
    websites: "Complete Multi-Page Websites — free to download",
    templates: "Full Templates & Hero Sections — free to download",
    components: "Interactive Components — free to download",
    shaders: "Live GPU & Canvas Shaders — free to download",
    sections: "Drop-in Page Sections — free to download",
    ui: "App & Dashboard UI Screens — free to download",
  };
  els.heading.classList.add("is-updating");
  els.eyebrow.classList.add("is-updating");
  els.heading.textContent = sectionNames[state.section] || sectionNames.all;
  els.eyebrow.textContent = `Showing ${items.length} of ${CATALOG.length} open builds`;
  requestAnimationFrame(() => {
    els.heading.classList.remove("is-updating");
    els.eyebrow.classList.remove("is-updating");
  });

  if (items.length === 0) {
    if (els.emptyText) {
      els.emptyText.textContent = state.query.trim()
        ? `No builds matched search "${state.query.trim()}"${state.category !== "all" ? ` in ${state.category}` : ""}.`
        : "No builds matched your filter.";
    }
    els.empty.classList.remove("hidden");
    return;
  }
  els.empty.classList.add("hidden");

  items.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "template-card";
    card.style.setProperty("--stagger", String(Math.min(index, 10)));

    card.innerHTML = `
      <div class="card-visual${item.previewImage ? " has-img" : ""}" data-open="${item.id}">
        <div class="card-visual-bg" style="background: ${item.gradient};"></div>
        ${item.previewImage ? `<img class="card-visual-img" src="${escapeHtml(item.previewImage)}" alt="${escapeHtml(item.title)}" loading="lazy" />` : ""}
        <div class="card-visual-art">
          <div class="card-visual-label">${escapeHtml(item.title)}</div>
          <div class="card-visual-sub">${escapeHtml(item.category)}</div>
        </div>
        <span class="card-hover-cta">Live Preview &rarr;</span>
      </div>
      <div class="card-body">
        <div class="card-top-row">
          <h3 class="card-title">${escapeHtml(item.title)}</h3>
          <span class="badge badge-free">Free</span>
        </div>
        <p class="card-desc">${escapeHtml(item.description)}</p>
        <div class="card-tags">
          ${item.stack.map((tag) => `<span class="card-tag">${escapeHtml(tag)}</span>`).join("")}
        </div>
        <div class="card-actions">
          <button class="card-btn card-btn-primary" data-action="preview" type="button">Preview</button>
          <button class="card-btn" data-action="code" type="button">View Code</button>
          <button class="card-btn" data-action="download" type="button" title="Download ZIP">&#8681; ZIP</button>
        </div>
      </div>
    `;

    card.querySelector(".card-visual").addEventListener("click", () => openModal(item, "preview"));
    card.querySelector('[data-action="preview"]').addEventListener("click", () => openModal(item, "preview"));
    card.querySelector('[data-action="code"]').addEventListener("click", () => openModal(item, "html"));
    const dlBtn = card.querySelector('[data-action="download"]');
    dlBtn.addEventListener("click", () => downloadZip(item, dlBtn));
    els.grid.appendChild(card);
  });
}

function loadPreviewFrame(item) {
  els.previewIframe.classList.add("is-reloading");
  let settled = false;
  const finishFade = () => {
    if (settled) return;
    settled = true;
    els.previewIframe.classList.remove("is-reloading");
  };
  els.previewIframe.addEventListener("load", finishFade, { once: true });
  setTimeout(finishFade, 260);
  els.previewIframe.srcdoc = getPreviewHtml(item);
}

function getPreviewHtml(item) {
  const originMap = {};
  for (const path of item.assets || []) {
    originMap[path] = `${window.location.origin}${path}`;
  }
  const guard = `<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(!a)return;var h=a.getAttribute("href")||"";if(h.startsWith("#")){e.preventDefault();var t=h.length>1?document.querySelector(h):null;if(t)t.scrollIntoView({behavior:"smooth"});}});<\/script>`;
  return buildStandaloneHtml(item, originMap).replace("</body>", `${guard}\n</body>`);
}

function openModal(item, initialTab = "preview") {
  if (!currentUser || !currentUser.email) {
    window.location.href = "/login";
    return;
  }
  state.activeItem = item;
  state.activeSubfile = "full";
  els.modalTitle.textContent = item.title;
  els.modalSectionBadge.textContent = item.section.toUpperCase();
  els.modalCategoryBadge.textContent = item.category;
  els.modalOriginBadge.textContent = "Free & Open Code";

  els.modalDesc.textContent = item.description;
  els.previewHint.textContent = item.hint || "Interactive live preview.";
  els.modalMadeFor.innerHTML = item.madeFor.map((m) => `<li>${escapeHtml(m)}</li>`).join("");
  els.modalStack.innerHTML = item.stack.map((t) => `<span class="card-tag">${escapeHtml(t)}</span>`).join("");

  loadPreviewFrame(item);
  els.reactViewer.textContent = item.react;
  els.reactFilename.textContent = `${pascalName(item.id)}.jsx`;
  els.promptViewer.textContent = item.prompt;

  updateSubfileButtons();
  renderCodeView();
  switchModalTab(initialTab);
  els.modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  els.modal.classList.add("hidden");
  els.previewIframe.srcdoc = "";
  state.activeItem = null;
  document.body.style.overflow = "";
}

function switchModalTab(tabName) {
  state.activeTab = tabName;
  els.modalTabs.forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  els.tabPanes.forEach((pane) => {
    pane.classList.toggle("active", pane.id === `pane-${tabName}`);
  });
  if (els.modalSidebar) {
    els.modalSidebar.classList.toggle("active", tabName === "details");
  }
}

window.addEventListener("resize", () => {
  if (window.innerWidth > 900 && state.activeTab === "details" && state.activeItem) {
    switchModalTab("preview");
  }
});

function updateSubfileButtons() {
  els.subfileBtns.forEach((b) => {
    b.classList.toggle("active", b.dataset.subfile === state.activeSubfile);
  });
}

function getDisplayedCode() {
  const item = state.activeItem;
  if (!item) return "";
  if (state.activeSubfile === "full") return buildStandaloneHtml(item);
  if (state.activeSubfile === "html") return item.html;
  if (state.activeSubfile === "css") return item.css;
  return item.js;
}

function renderCodeView() {
  els.codeViewer.textContent = getDisplayedCode();
}

async function loadBinaryAssets(item) {
  const map = {};
  const missing = [];
  for (const assetPath of item.assets || []) {
    try {
      const res = await fetch(assetPath);
      if (res.ok) {
        map[assetPath] = new Uint8Array(await res.arrayBuffer());
      } else {
        missing.push(assetPath);
      }
    } catch {
      missing.push(assetPath);
    }
  }
  return { map, missing };
}

async function loadDataUrlAssets(item) {
  const map = {};
  const missing = [];
  for (const assetPath of item.assets || []) {
    try {
      const res = await fetch(assetPath);
      if (!res.ok) {
        missing.push(assetPath);
        continue;
      }
      const blob = await res.blob();
      const dataUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(blob);
      });
      map[assetPath] = dataUrl;
    } catch {
      missing.push(assetPath);
    }
  }
  return { map, missing };
}

async function downloadZip(item, triggerBtn = null) {
  if (!currentUser || !currentUser.email || !buildProjectFiles) {
    window.location.href = "/login";
    return;
  }
  const origText = triggerBtn ? triggerBtn.textContent : "";
  if (triggerBtn) {
    triggerBtn.disabled = true;
    triggerBtn.textContent = "Preparing...";
  }
  try {
    const { map, missing } = await loadBinaryAssets(item);
    if (missing.length) {
      showToast("Could not bundle all assets — please check your connection and try again.");
      return;
    }
    const blob = createZipBlob(buildProjectFiles(item, map));
    triggerDownload(blob, `${item.id}-crestui.zip`);
    showToast(`Downloaded ${item.id}-crestui.zip`);
  } finally {
    if (triggerBtn) {
      triggerBtn.disabled = false;
      triggerBtn.textContent = origText;
    }
  }
}

async function downloadHtml(item, triggerBtn = null) {
  if (!currentUser || !currentUser.email || !buildStandaloneHtml) {
    window.location.href = "/login";
    return;
  }
  const origText = triggerBtn ? triggerBtn.textContent : "";
  if (triggerBtn) {
    triggerBtn.disabled = true;
    triggerBtn.textContent = "Preparing...";
  }
  try {
    const { map, missing } = await loadDataUrlAssets(item);
    if (missing.length) {
      showToast("Could not embed all assets — please check your connection and try again.");
      return;
    }
    const blob = new Blob([buildStandaloneHtml(item, map)], { type: "text/html;charset=utf-8" });
    triggerDownload(blob, `${item.id}.html`);
    showToast(`Downloaded ${item.id}.html`);
  } finally {
    if (triggerBtn) {
      triggerBtn.disabled = false;
      triggerBtn.textContent = origText;
    }
  }
}

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`Copied ${label} to clipboard!`);
  } catch {
    showToast("Copy failed — select and copy manually.");
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Event bindings
function setMobileMenuOpen(isOpen) {
  if (!els.navContainer || !els.mobileMenuBtn) return;
  els.navContainer.classList.toggle("open", isOpen);
  els.mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
}

if (els.mobileMenuBtn) {
  els.mobileMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = !els.navContainer.classList.contains("open");
    setMobileMenuOpen(open);
  });
}

document.addEventListener("click", (e) => {
  if (!els.navContainer || !els.mobileMenuBtn) return;
  if (
    els.navContainer.classList.contains("open") &&
    !els.navContainer.contains(e.target) &&
    !els.mobileMenuBtn.contains(e.target)
  ) {
    setMobileMenuOpen(false);
  }
});

els.navLinks.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.section = btn.dataset.section;
    state.category = "all";
    if (state.query.trim()) clearSearch(true);
    els.navLinks.forEach((x) => {
      const isCurrent = x === btn;
      x.classList.toggle("active", isCurrent);
      x.setAttribute("aria-selected", String(isCurrent));
    });
    setMobileMenuOpen(false);
    renderCategoryPills();
    renderGrid();
    document.getElementById("library").scrollIntoView({ behavior: "smooth" });
  });
});

els.searchInput.addEventListener("input", (e) => {
  state.query = e.target.value;
  if (els.clearSearchBtn) els.clearSearchBtn.classList.toggle("hidden", !state.query.trim());
  renderGrid();
});

if (els.clearSearchBtn) {
  els.clearSearchBtn.addEventListener("click", () => {
    clearSearch(true);
    renderGrid();
  });
}

document.getElementById("reset-filters-btn").addEventListener("click", () => {
  state.section = "all";
  state.category = "all";
  clearSearch(true);
  els.navLinks.forEach((x) => x.classList.toggle("active", x.dataset.section === "all"));
  renderCategoryPills();
  renderGrid();
});

document.getElementById("random-preview-btn").addEventListener("click", () => {
  const pool = getFilteredItems();
  const list = pool.length ? pool : CATALOG;
  const pick = list[Math.floor(Math.random() * list.length)];
  openModal(pick, "preview");
});

els.modalTabs.forEach((btn) => {
  btn.addEventListener("click", () => switchModalTab(btn.dataset.tab));
});

els.subfileBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    state.activeSubfile = btn.dataset.subfile;
    updateSubfileButtons();
    renderCodeView();
  });
});

document.getElementById("copy-code-btn").addEventListener("click", () => {
  copyText(getDisplayedCode(), state.activeSubfile === "full" ? "standalone HTML" : state.activeSubfile.toUpperCase());
});
document.getElementById("copy-react-btn").addEventListener("click", () => {
  if (state.activeItem) copyText(state.activeItem.react, "React component");
});
document.getElementById("copy-prompt-btn").addEventListener("click", () => {
  if (state.activeItem) copyText(state.activeItem.prompt, "AI rebuild prompt");
});
const dlHtmlBtn = document.getElementById("download-html-btn");
dlHtmlBtn.addEventListener("click", () => {
  if (state.activeItem) downloadHtml(state.activeItem, dlHtmlBtn);
});
const dlZipBtn = document.getElementById("download-zip-btn");
dlZipBtn.addEventListener("click", () => {
  if (state.activeItem) downloadZip(state.activeItem, dlZipBtn);
});
document.getElementById("reload-preview-btn").addEventListener("click", () => {
  if (state.activeItem) loadPreviewFrame(state.activeItem);
});
document.getElementById("open-fullscreen-btn").addEventListener("click", () => {
  if (!state.activeItem) return;
  if (window.location.protocol === "file:") {
    const blob = new Blob([getPreviewHtml(state.activeItem)], { type: "text/html;charset=utf-8" });
    window.open(URL.createObjectURL(blob), "_blank", "noopener");
    return;
  }
  const url = `${window.location.pathname}?preview=${encodeURIComponent(state.activeItem.id)}`;
  window.open(url, "_blank", "noopener");
});

document.getElementById("close-modal-btn").addEventListener("click", closeModal);
els.modal.addEventListener("click", (e) => {
  if (e.target === els.modal) closeModal();
});

function openInfoModal() {
  if (!els.infoModal) return;
  els.infoModal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeInfoModal() {
  if (!els.infoModal) return;
  els.infoModal.classList.add("hidden");
  if (!els.modal || els.modal.classList.contains("hidden")) {
    document.body.style.overflow = "";
  }
}

document.getElementById("open-how-it-works").addEventListener("click", openInfoModal);
document.getElementById("close-info-btn").addEventListener("click", closeInfoModal);
els.infoModal.addEventListener("click", (e) => {
  if (e.target === els.infoModal) closeInfoModal();
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    setMobileMenuOpen(false);
    if (!els.modal.classList.contains("hidden")) closeModal();
    if (!els.infoModal.classList.contains("hidden")) closeInfoModal();
  }
});

// Session & Navbar Auth State
let currentUser = null;

function getAuthHint() {
  try {
    const parsed = JSON.parse(localStorage.getItem("crestui_auth_hint") || "null");
    return parsed && parsed.email ? parsed : null;
  } catch {
    return null;
  }
}

function saveAuthHint(user) {
  try {
    if (user && user.email) {
      localStorage.setItem(
        "crestui_auth_hint",
        JSON.stringify({
          username: user.username || "",
          name: user.name || user.username || user.email.split("@")[0],
          email: user.email,
        })
      );
      document.documentElement.dataset.auth = "in";
    } else {
      localStorage.removeItem("crestui_auth_hint");
      delete document.documentElement.dataset.auth;
    }
  } catch {}
}

async function renderAuthState(user = currentUser) {
  currentUser = user && user.email ? user : null;
  const signedIn = Boolean(currentUser);
  saveAuthHint(signedIn ? currentUser : null);
  if (els.navAuthButtons) els.navAuthButtons.classList.toggle("hidden", signedIn);
  if (els.navUserPill) els.navUserPill.classList.toggle("hidden", !signedIn);
  if (els.navUserName && signedIn) {
    els.navUserName.textContent = currentUser.username || currentUser.name || currentUser.email.split("@")[0];
  }
  if (signedIn && els.infoModal) {
    closeInfoModal();
  }
  if (!signedIn) {
    if (els.modal && !els.modal.classList.contains("hidden")) closeModal();
    if (els.grid) els.grid.innerHTML = "";
    if (els.categoryPills) els.categoryPills.innerHTML = "";
    return;
  }
  if (!CATALOG.length) {
    if (els.grid) {
      els.grid.innerHTML = '<p class="empty-state" style="grid-column:1/-1;">Loading open library builds...</p>';
    }
    try {
      await ensureCatalogLoaded();
    } catch {
      if (els.grid) {
        els.grid.innerHTML = '<p class="empty-state" style="grid-column:1/-1;">Unable to load library builds. Please refresh.</p>';
      }
      return;
    }
  }
  if (!currentUser) return;
  renderCategoryPills();
  renderGrid();
}

async function loadSession() {
  try {
    const res = await fetch("/api/auth/me", { credentials: "same-origin" });
    if (!res.ok) {
      await renderAuthState(null);
      return null;
    }
    const data = await res.json();
    const user = data.user && data.user.email ? data.user : null;
    await renderAuthState(user);
    return user;
  } catch {
    await renderAuthState(null);
    return null;
  }
}

if (els.logoutBtn) {
  els.logoutBtn.addEventListener("click", async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
    } catch {}
    await renderAuthState(null);
    showToast("Logged out");
  });
}

// Init: standalone new-tab preview mode (?preview=<id>) or full library
const previewId = new URLSearchParams(window.location.search).get("preview");
if (previewId !== null) {
  (async () => {
    try {
      const res = await fetch("/api/auth/me", { credentials: "same-origin" });
      const data = res.ok ? await res.json().catch(() => ({})) : {};
      const user = data.user && data.user.email ? data.user : null;
      if (!user) {
        saveAuthHint(null);
        window.location.replace("/login");
        return;
      }
      await ensureCatalogLoaded();
      const previewTarget = CATALOG.find((x) => x.id === previewId);
      if (!previewTarget) {
        document.title = "Template not found — CrestUI";
        document.body.innerHTML =
          '<div style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#07080a;color:#f3f4f6;font-family:Inter,sans-serif;text-align:center;padding:24px;"><h1 style="margin:0;font-size:24px;">Template not found</h1><p style="margin:0;color:#9ca3af;">No build matched that preview link.</p><a href="/" style="padding:10px 18px;border-radius:999px;background:#fff;color:#07080a;text-decoration:none;font-weight:600;font-size:14px;">Back to library</a></div>';
        document.documentElement.style.visibility = "";
        return;
      }
      document.title = `${previewTarget.title} — CrestUI`;
      document.body.style.cssText = "margin:0;padding:0;overflow:hidden;background:#000;";
      document.body.innerHTML = "";
      const frame = document.createElement("iframe");
      frame.title = previewTarget.title;
      frame.style.cssText = "position:fixed;inset:0;width:100%;height:100vh;height:100dvh;border:0;display:block;";
      frame.srcdoc = getPreviewHtml(previewTarget);
      document.body.appendChild(frame);
      document.documentElement.style.visibility = "";
    } catch {
      window.location.replace("/login");
    }
  })();
} else {
  document.documentElement.style.visibility = "";
  clearSearch(true);
  loadSession();
}
