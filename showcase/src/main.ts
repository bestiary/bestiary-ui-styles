import "../../dist/index.css";
import "../../dist/themes/dark.css";
import "../../dist/themes/system.css";
import "../../dist/themes/high-contrast.css";
import "../../dist/themes/compact.css";
import "./showcase.css";

import {
  BESTIARY_CLASSES,
  type DrawerSide,
  type Severity,
} from "../../src/contract/index.js";
import { COMPONENT_CATALOG, type ComponentDoc, type ComponentGroup } from "./catalog.js";

type ShowcaseTheme = "default" | "dark" | "high-contrast" | "compact";

const THEMES: Array<{ id: ShowcaseTheme; label: string }> = [
  { id: "default", label: "Default" },
  { id: "dark", label: "Dark" },
  { id: "high-contrast", label: "High-Contrast" },
  { id: "compact", label: "Compact" },
];

const SEVERITIES: Severity[] = [
  "primary",
  "secondary",
  "success",
  "info",
  "warning",
  "danger",
  "contrast",
];

const GROUPS: Array<{ id: ComponentGroup; label: string }> = [
  { id: "forms", label: "Forms & Inputs" },
  { id: "data", label: "Data & Media" },
  { id: "navigation", label: "Navigation & Layout" },
  { id: "overlays", label: "Overlays & Feedback" },
];

function escapeHtml(str: string): string {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderCodeBlock(title: string, code: string): string {
  return `<div class="docs-code-block">
    <div class="docs-code-bar">
      <span>${title}</span>
      <button class="b-btn" data-variant="ghost" data-size="xs" type="button" data-copy-code="${escapeHtml(code)}">Copy</button>
    </div>
    <pre><code>${escapeHtml(code)}</code></pre>
  </div>`;
}

function renderPlayground(doc: ComponentDoc): string {
  const pg = doc.playground;
  if (!pg) return "";
  const controls: string[] = [];

  if (pg.variants) {
    controls.push(
      `<label class="docs-row" style="gap:0.35rem;font-size:var(--b-text-xs);"><span>Variant</span><select class="b-select" data-size="sm" data-pg-attr="data-variant">${pg.variants
        .map((v) => `<option value="${v}">${v}</option>`)
        .join("")}</select></label>`
    );
  }
  if (pg.severities) {
    controls.push(
      `<label class="docs-row" style="gap:0.35rem;font-size:var(--b-text-xs);"><span>Severity</span><select class="b-select" data-size="sm" data-pg-attr="data-severity">${pg.severities
        .map((s) => `<option value="${s}">${s}</option>`)
        .join("")}</select></label>`
    );
  }
  if (pg.sizes) {
    controls.push(
      `<label class="docs-row" style="gap:0.35rem;font-size:var(--b-text-xs);"><span>Size</span><select class="b-select" data-size="sm" data-pg-attr="data-size">${pg.sizes
        .map((s) => `<option value="${s}"${s === "md" ? " selected" : ""}>${s}</option>`)
        .join("")}</select></label>`
    );
  }
  if (pg.toggles) {
    for (const t of pg.toggles) {
      controls.push(
        `<label class="docs-row" style="gap:0.35rem;font-size:var(--b-text-xs);"><input type="checkbox" class="b-checkbox" data-size="sm" data-pg-toggle="${t}" /><span>${t}</span></label>`
      );
    }
  }

  return `<div class="docs-playground" data-pg-for="${doc.id}">${controls.join("")}</div>`;
}

function renderComponentCard(doc: ComponentDoc): string {
  return `<article class="b-card" id="comp-${doc.id}" data-component-card data-search="${escapeHtml(
    `${doc.id} ${doc.name} ${doc.description} ${doc.tokens.join(" ")} ${doc.attrs.join(" ")}`.toLowerCase()
  )}">
    <div class="b-card-header">
      <div>
        <strong>${doc.name}</strong>
        <p style="font-size:var(--b-text-xs);color:var(--b-text-muted);margin-top:0.15rem;">${escapeHtml(doc.description)}</p>
      </div>
      <span class="b-badge" data-size="xs" data-variant="soft">${doc.id}.css</span>
    </div>
    <div class="b-card-body" style="display:flex;flex-direction:column;gap:0.75rem;">
      <div class="b-tabs" data-variant="line" data-size="sm" data-card-tabs="${doc.id}">
        <div class="b-tab-list" role="tablist">
          <button class="b-tab" role="tab" aria-selected="true" data-card-tab="preview">Preview</button>
          <button class="b-tab" role="tab" aria-selected="false" data-card-tab="code">HTML Code</button>
        </div>
        <div class="b-tab-panel" data-card-panel="preview">
          ${renderPlayground(doc)}
          <div class="docs-preview-stage">${doc.previewHtml}</div>
        </div>
        <div class="b-tab-panel" data-card-panel="code" hidden>
          ${renderCodeBlock("HTML", doc.codeHtml)}
        </div>
      </div>
      <div class="docs-meta">
        <div class="docs-meta-line"><strong>Tokens:</strong> ${doc.tokens.map((t) => `<code>${t}</code>`).join("")}</div>
        <div class="docs-meta-line"><strong>Attributes:</strong> ${doc.attrs.map((a) => `<code>${escapeHtml(a)}</code>`).join("")}</div>
      </div>
    </div>
  </article>`;
}

function renderSidebarNav(): string {
  const counts = Object.fromEntries(
    GROUPS.map((g) => [g.id, COMPONENT_CATALOG.filter((c) => c.group === g.id).length])
  );
  return `<nav class="b-sidebar-nav" aria-label="Showcase navigation">
    <div class="docs-nav-heading">Studio</div>
    <a class="b-nav-item docs-nav-item-row" href="#token-studio" aria-current="page"><span>Token &amp; Theme Studio</span></a>

    <div class="docs-nav-heading">Components (55)</div>
    ${GROUPS.map(
      (g) =>
        `<a class="b-nav-item docs-nav-item-row" href="#section-${g.id}"><span>${g.label}</span><span class="b-badge" data-size="xs" data-variant="soft">${counts[g.id]}</span></a>`
    ).join("")}

    <div class="docs-nav-heading">Patterns</div>
    <a class="b-nav-item docs-nav-item-row" href="#composition"><span>Composition</span><span class="b-badge" data-size="xs" data-variant="soft">6</span></a>
  </nav>`;
}

function renderThemeButtons(cls = ""): string {
  return THEMES.map(
    (t) =>
      `<button class="b-btn ${cls}" type="button" data-size="xs" data-variant="${
        t.id === "default" ? "solid" : "outline"
      }" data-theme-pick="${t.id}">${t.label}</button>`
  ).join("");
}

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) throw new Error("#app root not found");

app.innerHTML = `
  <header class="docs-header">
    <div class="docs-row" style="gap:0.5rem;">
      <button class="b-btn docs-mobile-btn" id="mobile-menu-btn" data-variant="ghost" data-size="sm" data-icon-only aria-label="Open navigation">☰</button>
      <a class="docs-brand" href="#token-studio">
        <span class="docs-brand-dot" aria-hidden="true"></span>
        <span>Bestiary UI</span>
        <span class="b-badge docs-brand-badge" data-size="xs" data-variant="soft">Showcase</span>
      </a>
    </div>

    <div class="docs-search-wrap">
      <input class="b-input" id="docs-search" data-size="sm" data-variant="filled" type="search" placeholder="Search 55 components..." aria-label="Search components" />
    </div>

    <div class="docs-header-actions">
      <div class="docs-row docs-theme-switcher" role="group" aria-label="Theme switcher" style="gap:0.25rem;">
        ${renderThemeButtons()}
      </div>
    </div>
  </header>

  <div class="docs-layout">
    <aside class="docs-sidebar b-scroll-area" id="desktop-sidebar">
      ${renderSidebarNav()}
    </aside>

    <main class="docs-main">
      <!-- 1. INTERACTIVE TOKEN & THEME STUDIO -->
      <section class="docs-section" id="token-studio">
        <div class="docs-section-header">
          <div>
            <h1 style="font-size:var(--b-text-2xl);">Interactive Token &amp; Theme Studio</h1>
            <p style="color:var(--b-text-muted);font-size:var(--b-text-sm);">Visual sandbox for all 55 @bestiary-ui/styles components · Adjust Level-1 OKLCH Theme Tokens live.</p>
          </div>
          <button class="b-btn" data-variant="outline" data-size="sm" id="studio-reset">Reset Tokens</button>
        </div>

        <div class="b-card">
          <div class="b-card-body docs-studio-grid">
            <div class="b-field">
              <label class="b-field-label" for="studio-primary">Primary Color (<code>--b-color-primary</code>)</label>
              <div class="docs-row">
                <input type="color" id="studio-primary" class="docs-color-input" value="#158f5e" />
                <button class="b-btn" data-size="xs" data-variant="soft" data-preset-primary="oklch(50% 0.15 164)">Emerald</button>
                <button class="b-btn" data-size="xs" data-variant="soft" data-preset-primary="oklch(55% 0.22 260)">Indigo</button>
                <button class="b-btn" data-size="xs" data-variant="soft" data-preset-primary="oklch(58% 0.21 25)">Crimson</button>
              </div>
            </div>

            <div class="b-field">
              <label class="b-field-label" for="studio-space">Space Unit (<code>--b-space-unit</code>): <span id="studio-space-val">0.25rem</span></label>
              <input type="range" id="studio-space" class="b-slider" min="0.16" max="0.34" step="0.01" value="0.25" />
            </div>

            <div class="b-field">
              <label class="b-field-label" for="studio-radius">Radius MD (<code>--b-radius-md</code>): <span id="studio-radius-val">0.5rem</span></label>
              <input type="range" id="studio-radius" class="b-slider" min="0" max="1.25" step="0.05" value="0.5" />
            </div>
          </div>
        </div>
      </section>

      <!-- 3. ALL 55 COMPONENTS BY GROUP -->
      <div id="search-status" style="display:none;font-size:var(--b-text-sm);color:var(--b-text-muted);"></div>
      ${GROUPS.map((g) => {
        const items = COMPONENT_CATALOG.filter((c) => c.group === g.id);
        return `<section class="docs-section" id="section-${g.id}" data-component-section>
          <div class="docs-section-header">
            <h2 style="font-size:var(--b-text-2xl);">${g.label}</h2>
            <span class="b-badge" data-variant="soft">${items.length} components</span>
          </div>
          <div class="docs-grid">
            ${items.map(renderComponentCard).join("")}
          </div>
        </section>`;
      }).join("")}

      <!-- 4. COMPONENT COMPOSITION -->
      <section class="docs-section" id="composition">
        <div class="docs-section-header">
          <div>
            <h2 style="font-size:var(--b-text-2xl);">Component Composition &amp; Cascade Proof</h2>
            <p style="color:var(--b-text-muted);font-size:var(--b-text-sm);">6 real-world compositions + live @layer bestiary.utilities override verification.</p>
          </div>
        </div>

        <div class="docs-grid">
          <div class="b-card">
            <div class="b-card-header"><strong>1. InputGroup (Addon + Input + Select + Button)</strong></div>
            <div class="b-card-body" style="display:flex;flex-direction:column;gap:0.75rem;">
              <div class="b-input-group" id="comp-input-group">
                <span class="b-input-addon">$</span>
                <input class="b-input" placeholder="Amount" aria-label="Amount" />
                <select class="b-select" aria-label="Currency"><option>USD</option><option>EUR</option></select>
                <button class="b-btn" type="button">Pay</button>
              </div>
              <div class="b-input-group" data-size="sm">
                <input class="b-input" placeholder="Quick filter..." aria-label="Quick filter" />
                <button class="b-btn" data-variant="outline" type="button">Go</button>
              </div>
            </div>
          </div>

          <div class="b-card">
            <div class="b-card-header"><strong>2–4. BtnGroup (H/V), Rich Button, Avatar + Badge</strong></div>
            <div class="b-card-body" style="display:flex;flex-direction:column;gap:0.85rem;">
              <div class="docs-row">
                <div class="b-btn-group" id="comp-btn-group-h" data-size="sm">
                  <button class="b-btn" data-variant="outline">One</button>
                  <button class="b-btn" data-variant="outline">Two</button>
                  <button class="b-btn" data-variant="outline">Three</button>
                </div>
                <div class="b-btn-group" id="comp-btn-group-v" data-orientation="vertical" data-size="xs">
                  <button class="b-btn" data-variant="outline">Top</button>
                  <button class="b-btn" data-variant="outline">Bottom</button>
                </div>
              </div>
              <div class="docs-row">
                <button class="b-btn" data-raised="true" id="comp-rich-btn">
                  <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="8" cy="8" r="6" /></svg>
                  <span>Inbox</span>
                  <span class="b-badge" data-variant="solid" data-severity="danger" data-size="xs">9</span>
                </button>
                <button class="b-btn" data-variant="soft">
                  <span class="b-spinner" aria-hidden="true"></span>
                  <span>Syncing</span>
                </button>
                <span class="b-avatar-wrap" id="comp-avatar-wrap">
                  <span class="b-avatar">JD</span>
                  <span class="b-badge" data-dot data-severity="success" aria-label="Online"></span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="b-card" id="comp-table-card">
          <div class="b-card-header"><strong>5. Card + Table + Checkbox + Badge + Chip + IconBtn + Pagination</strong></div>
          <div class="b-table-wrap" style="border:0;border-radius:0;">
            <table class="b-table" data-hoverable data-size="sm">
              <thead>
                <tr><th><input type="checkbox" class="b-checkbox" aria-label="Select all" /></th><th>Component</th><th>Status</th><th>Tags</th><th>Action</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><input type="checkbox" class="b-checkbox" checked aria-label="Select Button" /></td>
                  <td>Button</td>
                  <td><span class="b-badge" data-severity="success">Stable</span></td>
                  <td><span class="b-chip" data-size="sm">Core</span></td>
                  <td><button class="b-btn" data-variant="ghost" data-size="xs" data-icon-only aria-label="Edit">✎</button></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="b-card-footer">
            <span style="font-size:var(--b-text-xs);color:var(--b-text-muted);">Showing 1 of 55</span>
            <ul class="b-pagination" data-size="sm">
              <li><button class="b-pagination-item" aria-current="page">1</button></li>
              <li><button class="b-pagination-item">2</button></li>
            </ul>
          </div>
        </div>

        <div class="b-card">
          <div class="b-card-header"><strong>6. Component Token Override &amp; @bestiary-ui/styles-utils Cascade Proof</strong></div>
          <div class="b-card-body docs-row">
            <button class="b-btn custom-token-btn" id="custom-token-btn">Custom --b-btn-* Tokens</button>
            <button class="b-btn u-bg-emerald u-rounded-none" id="utility-override-btn">@layer bestiary.utilities (no !important)</button>
            <button class="b-btn bg-primary text-base shadow p-8" id="utils-compat-btn">bg-primary text-base shadow p-8</button>
          </div>
        </div>
      </section>
    </main>
  </div>

  <!-- Mobile Sidebar Drawer -->
  <dialog class="b-drawer" id="mobile-nav-drawer" data-side="left" data-size="sm">
    <div class="b-drawer-header">
      <span>Bestiary UI</span>
      <button class="b-btn" data-variant="ghost" data-size="xs" data-close-mobile-nav aria-label="Close">✕</button>
    </div>
    <div class="b-drawer-body" style="display:flex;flex-direction:column;gap:1rem;">
      <div class="docs-row" style="gap:0.35rem;">${renderThemeButtons()}</div>
      ${renderSidebarNav()}
    </div>
  </dialog>

  <!-- Interactive Overlays -->
  <dialog class="b-modal" id="demo-modal">
    <div class="b-modal-header">
      <span>6. Modal + Tabs + Field + FloatLabel</span>
      <button class="b-btn" data-variant="ghost" data-size="xs" data-close-modal aria-label="Close">✕</button>
    </div>
    <div class="b-modal-body" style="display:flex;flex-direction:column;gap:1rem;">
      <div class="b-tabs" data-variant="line" data-size="sm">
        <div class="b-tab-list" role="tablist">
          <button class="b-tab" role="tab" aria-selected="true">Details</button>
          <button class="b-tab" role="tab" aria-selected="false">Access</button>
        </div>
      </div>
      <div class="b-field">
        <div class="b-float-label">
          <input class="b-input" id="modal-float" placeholder=" " />
          <label for="modal-float">Project Name</label>
        </div>
      </div>
    </div>
    <div class="b-modal-footer">
      <button class="b-btn" data-variant="outline" data-close-modal>Cancel</button>
      <button class="b-btn" data-close-modal>Confirm</button>
    </div>
  </dialog>

  <dialog class="b-drawer" id="demo-drawer" data-side="right">
    <div class="b-drawer-header">
      <span>Slide-over Drawer</span>
      <button class="b-btn" data-variant="ghost" data-size="xs" data-close-drawer aria-label="Close">✕</button>
    </div>
    <div class="b-drawer-body">Supports <code>data-side="left|right|top|bottom"</code> and <code>data-size="sm|md|lg"</code>.</div>
    <div class="b-drawer-footer"><button class="b-btn" data-variant="outline" data-close-drawer>Close</button></div>
  </dialog>

  <div class="b-menu" id="demo-menu" popover>
    <button class="b-menu-item">Duplicate</button>
    <button class="b-menu-item">Archive</button>
    <hr class="b-menu-separator" />
    <button class="b-menu-item" data-severity="danger">Delete</button>
  </div>

  <div class="b-popover" id="demo-popover" popover>
    <strong>Native Popover API</strong>
    <p style="margin-top:0.25rem;font-size:var(--b-text-sm);color:var(--b-text-muted);">Light-dismissable top-layer popover via <code>:popover-open</code>.</p>
  </div>

  <div class="b-tooltip" id="demo-tooltip" popover="auto">Tooltip using contrast tokens</div>
  <div class="b-toast-viewport" id="toast-viewport" data-position="bottom-right" aria-live="polite"></div>
`;

// Indeterminate checkbox
const cbIndet = document.querySelector<HTMLInputElement>("#cb-indet");
if (cbIndet) cbIndet.indeterminate = true;

// Theme switcher (syncs desktop + mobile drawer buttons)
function applyTheme(theme: ShowcaseTheme): void {
  document.documentElement.removeAttribute("data-density");
  document.documentElement.removeAttribute("data-contrast");
  if (theme === "compact") {
    document.documentElement.setAttribute("data-theme", "light");
    document.documentElement.setAttribute("data-density", "compact");
  } else if (theme === "high-contrast") {
    document.documentElement.setAttribute("data-theme", "light");
    document.documentElement.setAttribute("data-contrast", "high");
  } else if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
  }
  document.querySelectorAll<HTMLButtonElement>("[data-theme-pick]").forEach((b) => {
    b.dataset.variant = b.dataset.themePick === theme ? "solid" : "outline";
  });
}
applyTheme("default");

document.querySelectorAll<HTMLButtonElement>("[data-theme-pick]").forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themePick as ShowcaseTheme));
});

// Mobile drawer
const mobileDrawer = document.querySelector<HTMLDialogElement>("#mobile-nav-drawer");
document.querySelector("#mobile-menu-btn")?.addEventListener("click", () => mobileDrawer?.showModal());
document.querySelectorAll("[data-close-mobile-nav], #mobile-nav-drawer .b-nav-item").forEach((el) => {
  el.addEventListener("click", () => mobileDrawer?.close());
});

// Sidebar active state on click
document.querySelectorAll<HTMLAnchorElement>(".b-sidebar-nav .b-nav-item").forEach((link) => {
  link.addEventListener("click", () => {
    const href = link.getAttribute("href");
    document.querySelectorAll<HTMLAnchorElement>(".b-sidebar-nav .b-nav-item").forEach((a) => {
      if (a.getAttribute("href") === href) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  });
});

// Live search across all 55 components
const searchInput = document.querySelector<HTMLInputElement>("#docs-search");
const searchStatus = document.querySelector<HTMLElement>("#search-status");
searchInput?.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll<HTMLElement>("[data-component-card]").forEach((card) => {
    const match = !q || (card.dataset.search ?? "").includes(q);
    card.hidden = !match;
    if (match) visible += 1;
  });
  document.querySelectorAll<HTMLElement>("[data-component-section]").forEach((sec) => {
    const anyVisible = sec.querySelector("[data-component-card]:not([hidden])") !== null;
    sec.hidden = !anyVisible;
  });
  if (searchStatus) {
    searchStatus.style.display = q ? "block" : "none";
    searchStatus.textContent = q ? `Found ${visible} matching component${visible === 1 ? "" : "s"} for "${q}".` : "";
  }
});

// Preview | HTML Code card tabs
document.querySelectorAll<HTMLElement>("[data-card-tabs]").forEach((tabsEl) => {
  tabsEl.querySelectorAll<HTMLButtonElement>("[data-card-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.cardTab;
      tabsEl.querySelectorAll<HTMLButtonElement>("[data-card-tab]").forEach((t) => {
        t.setAttribute("aria-selected", String(t.dataset.cardTab === target));
      });
      tabsEl.querySelectorAll<HTMLElement>("[data-card-panel]").forEach((p) => {
        p.hidden = p.dataset.cardPanel !== target;
      });
    });
  });
});

// Interactive per-component Playgrounds
document.querySelectorAll<HTMLElement>("[data-pg-for]").forEach((pgEl) => {
  const card = pgEl.closest("[data-component-card]");
  const target = card?.querySelector<HTMLElement>("[data-pg-target]");
  if (!target) return;

  pgEl.querySelectorAll<HTMLSelectElement>("[data-pg-attr]").forEach((sel) => {
    sel.addEventListener("change", () => {
      const attr = sel.dataset.pgAttr;
      if (attr) target.setAttribute(attr, sel.value);
    });
  });

  pgEl.querySelectorAll<HTMLInputElement>("[data-pg-toggle]").forEach((cb) => {
    cb.addEventListener("change", () => {
      const toggle = cb.dataset.pgToggle;
      if (!toggle) return;
      if (toggle === "disabled") {
        if (cb.checked) {
          target.setAttribute("data-disabled", "true");
          target.setAttribute("aria-disabled", "true");
        } else {
          target.removeAttribute("data-disabled");
          target.removeAttribute("aria-disabled");
        }
      } else if (toggle === "invalid") {
        if (cb.checked) target.setAttribute("aria-invalid", "true");
        else target.removeAttribute("aria-invalid");
      } else {
        if (cb.checked) target.setAttribute(`data-${toggle}`, "true");
        else target.removeAttribute(`data-${toggle}`);
      }
    });
  });
});

// Interactive Token & Theme Studio
const rootStyle = document.documentElement.style;
const primaryPicker = document.querySelector<HTMLInputElement>("#studio-primary");
const spaceSlider = document.querySelector<HTMLInputElement>("#studio-space");
const spaceVal = document.querySelector<HTMLElement>("#studio-space-val");
const radiusSlider = document.querySelector<HTMLInputElement>("#studio-radius");
const radiusVal = document.querySelector<HTMLElement>("#studio-radius-val");

primaryPicker?.addEventListener("input", () => {
  rootStyle.setProperty("--b-color-primary", primaryPicker.value);
});
document.querySelectorAll<HTMLButtonElement>("[data-preset-primary]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const val = btn.dataset.presetPrimary;
    if (val) rootStyle.setProperty("--b-color-primary", val);
  });
});
spaceSlider?.addEventListener("input", () => {
  const val = `${spaceSlider.value}rem`;
  rootStyle.setProperty("--b-space-unit", val);
  if (spaceVal) spaceVal.textContent = val;
});
radiusSlider?.addEventListener("input", () => {
  const val = `${radiusSlider.value}rem`;
  rootStyle.setProperty("--b-radius-md", val);
  if (radiusVal) radiusVal.textContent = val;
});
document.querySelector("#studio-reset")?.addEventListener("click", () => {
  rootStyle.removeProperty("--b-color-primary");
  rootStyle.removeProperty("--b-space-unit");
  rootStyle.removeProperty("--b-radius-md");
  if (spaceSlider) spaceSlider.value = "0.25";
  if (spaceVal) spaceVal.textContent = "0.25rem";
  if (radiusSlider) radiusSlider.value = "0.5";
  if (radiusVal) radiusVal.textContent = "0.5rem";
  if (primaryPicker) primaryPicker.value = "#158f5e";
});

// Copy buttons
document.querySelectorAll<HTMLButtonElement>("[data-copy-code]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const code = btn.dataset.copyCode ?? "";
    try {
      await navigator.clipboard?.writeText(code);
    } catch {
      // Fallback for non-secure contexts
    }
    const prev = btn.textContent;
    btn.textContent = "Copied!";
    setTimeout(() => {
      btn.textContent = prev;
    }, 1200);
  });
});

// Interactive component demos
document.querySelector<HTMLButtonElement>("#btn-switch")?.addEventListener("click", (e) => {
  const btn = e.currentTarget as HTMLButtonElement;
  btn.setAttribute("aria-checked", String(btn.getAttribute("aria-checked") !== "true"));
});

const tabsRoot = document.querySelector("#demo-tabs");
tabsRoot?.querySelectorAll<HTMLButtonElement>(".b-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    tabsRoot.querySelectorAll<HTMLButtonElement>(".b-tab").forEach((t) => {
      t.setAttribute("aria-selected", String(t.dataset.tab === target));
    });
    tabsRoot.querySelectorAll<HTMLElement>(".b-tab-panel").forEach((p) => {
      p.hidden = p.dataset.panel !== target;
    });
  });
});

const modal = document.querySelector<HTMLDialogElement>("#demo-modal");
document.querySelector("#open-modal")?.addEventListener("click", () => modal?.showModal());
document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", () => modal?.close());
});

const drawer = document.querySelector<HTMLDialogElement>("#demo-drawer");
function openDrawer(side: DrawerSide): void {
  if (!drawer) return;
  drawer.dataset.side = side;
  drawer.showModal();
}
document.querySelector("#open-drawer-right")?.addEventListener("click", () => openDrawer("right"));
document.querySelector("#open-drawer-left")?.addEventListener("click", () => openDrawer("left"));
document.querySelectorAll("[data-close-drawer]").forEach((el) => {
  el.addEventListener("click", () => drawer?.close());
});

const viewport = document.querySelector("#toast-viewport");
let toastCount = 0;
document.querySelector("#spawn-toast")?.addEventListener("click", () => {
  if (!viewport) return;
  const sev = SEVERITIES[toastCount % SEVERITIES.length];
  toastCount += 1;
  const toast = document.createElement("div");
  toast.className = BESTIARY_CLASSES.toast;
  toast.dataset.severity = sev;
  toast.innerHTML = `<div class="${BESTIARY_CLASSES.toastTitle}">Toast #${toastCount} (${sev})</div><div class="${BESTIARY_CLASSES.toastBody}">Dismisses automatically in 3 seconds.</div>`;
  viewport.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
});

const pwdInput = document.querySelector<HTMLInputElement>("#demo-pwd");
const pwdToggle = document.querySelector<HTMLButtonElement>("#toggle-pwd");
pwdToggle?.addEventListener("click", () => {
  if (!pwdInput) return;
  const isPwd = pwdInput.type === "password";
  pwdInput.type = isPwd ? "text" : "password";
  pwdToggle.textContent = isPwd ? "Hide" : "Show";
});

document.querySelectorAll<HTMLButtonElement>("#demo-segmented .b-segmented-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll<HTMLButtonElement>("#demo-segmented .b-segmented-item")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
  });
});

const speedDial = document.querySelector<HTMLElement>("#demo-speed-dial");
document.querySelector("#speed-dial-btn")?.addEventListener("click", () => {
  if (!speedDial) return;
  speedDial.dataset.state = speedDial.dataset.state === "open" ? "closed" : "open";
});
