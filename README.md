# `@bestiary-ui/styles`

Framework-agnostic modern CSS design system — **55 pure-CSS components**, **2-level OKLCH tokens**, **5-axis opt-in themes**, zero JS runtime, zero `@apply`, and deterministic `@layer` cascade. Works standalone in plain HTML/CDN, SSR (PHP, Django, Go, Rails), or any frontend framework (Vue, React, Svelte, Astro, Angular).

- **Documentation:** [bestiary.github.io/bestiary-ui-styles](https://bestiary.github.io/bestiary-ui-styles/)
- **Component Contract:** [COMPONENTS_CONTRACT.md](./COMPONENTS_CONTRACT.md)

> **Browser support:** Chrome 111+, Safari 16.4+, Firefox 121+ (CSS Nesting is compiled out; `:has()` is used by 7 form/layout components; native `<dialog>` entry transitions via `@starting-style`, Popover API, and `field-sizing` progressively enhance in newer browsers).

## Installation

```bash
npm install @bestiary-ui/styles
# or
pnpm add @bestiary-ui/styles
# or
yarn add @bestiary-ui/styles
```

> Works with any bundler (Vite, Webpack, Rollup, Parcel, LightningCSS), PostCSS, SSR templates, or directly via CDN `<link rel="stylesheet">` with zero build step.

## Quick Start

### Full Bundle
```ts
import "@bestiary-ui/styles";
// All functional theme modes (light, dark, system, high-contrast, compact):
import "@bestiary-ui/styles/themes.css";
// Optional accent & radius presets (not bundled inside themes.css):
import "@bestiary-ui/styles/themes/accents.css";
import "@bestiary-ui/styles/themes/radius.css";
```

Individual theme files can also be imported separately (`themes/light.css`, `themes/dark.css`, `themes/system.css`, `themes/high-contrast.css`, `themes/compact.css`).

### CDN (No Build Step)
```html
<!-- Full bundle (core + all 55 components) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@bestiary-ui/styles@1/dist/index.css" />

<!-- Optional: built-in themes, accents & radius presets -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@bestiary-ui/styles@1/dist/themes.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@bestiary-ui/styles@1/dist/themes/accents.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@bestiary-ui/styles@1/dist/themes/radius.css" />
```

*(Also available via `https://unpkg.com/@bestiary-ui/styles@1/dist/index.css` — or load individual components via `.../dist/components/button.css`.)*

### Zero-Duplication Core + Components (Vite / npm)
Pair `@bestiary-ui/styles-core` directly with the components-only bundle so token updates propagate automatically via `pnpm up @bestiary-ui/styles-core`:

```ts
import "@bestiary-ui/styles-core/index.css";
import "@bestiary-ui/styles/components.css";
```

### Granular / Modular Imports
Every CSS entry point starts with the identical `@layer` preamble, so import order never breaks cascade precedence:

```ts
import "@bestiary-ui/styles/reset.css";
import "@bestiary-ui/styles/tokens.css";
import "@bestiary-ui/styles/base.css";
import "@bestiary-ui/styles/components/button.css";
import "@bestiary-ui/styles/components/modal.css";
```

### TypeScript Contract
Use the zero-runtime contract in `@bestiary-ui/vue`, `@bestiary-ui/react`, or `@bestiary-ui/vanilla`:

```ts
import { BESTIARY_CLASSES, type Severity, type ButtonVariant } from "@bestiary-ui/styles/contract";
```

See [COMPONENTS_CONTRACT.md](./COMPONENTS_CONTRACT.md) for the complete HTML/CSS/ARIA reference for all 55 components.

## Themes (5 Orthogonal Axes)

Toggle themes dynamically via 5 independent attributes on `<html>` (or any nested subtree):

- `data-theme="light|dark|system"` (`themes/light.css`, `themes/dark.css`, `themes/system.css`, or aggregated `themes.css`)
- `data-contrast="normal|high"` (`themes/high-contrast.css` — WCAG AAA ≥7.0:1, 2px borders, `prefers-contrast: more`, `forced-colors: active`)
- `data-density="normal|compact"` (`themes/compact.css` — tighter `--b-space-unit` and typography)
- `data-accent="emerald|blue|indigo|mono|amber|rose"` (`themes/accents.css`, separate from `themes.css`)
- `data-radius="sharp|default|round"` (`themes/radius.css`, separate from `themes.css`)

Axes compose cleanly without duplicating themes:

```html
<html data-theme="dark" data-accent="indigo" data-contrast="high" data-density="compact" data-radius="sharp">
```

> **Nested `data-contrast` subtrees:** When toggling `data-contrast="high"` or `data-contrast="normal"` on a nested subtree, also specify `data-theme="light"` (or `data-theme="dark"`) on that same element so high-contrast tokens resolve against the intended polarity.

## 2-Level Token Customization

### Level 1 — Theme Tokens (`--b-*`)
Override global brand tokens in `@layer bestiary.theme`:

```css
@layer bestiary.theme {
  :root {
    --b-color-primary: oklch(58% 0.21 155);
    --b-radius-md: 0.75rem;
  }
}
```

### Level 2 — Component Tokens (`--b-<component>-*`)
Override individual components without fighting specificity:

```css
.my-cta {
  --b-btn-bg: oklch(58% 0.24 315);
  --b-btn-radius: var(--b-radius-full);
}
```

## Compatibility with `@bestiary-ui/styles-utils`

Every entry point declares the shared Bestiary cascade order:

```css
@layer bestiary.reset, bestiary.tokens, bestiary.theme, bestiary.base, bestiary.components, bestiary.utilities;
```

Utilities from `@bestiary-ui/styles-utils` live in `bestiary.utilities` and always override `.b-*` component styles cleanly without `!important`.

## IDE Autocomplete (Zero Plugins)

`@bestiary-ui/styles` ships built-in metadata for `.b-*` classes, `data-*` attributes, and `--b-*` CSS custom properties:

- **WebStorm / JetBrains IDEs:** automatic via `"web-types": "./dist/web-types.json"` in `package.json`.
- **VS Code:** point `html.customData` and `css.customData` in `.vscode/settings.json` to:
  - `node_modules/@bestiary-ui/styles/dist/vscode.html-custom-data.json`
  - `node_modules/@bestiary-ui/styles/dist/vscode.css-custom-data.json`

## Documentation & Development

- **Full multi-page VitePress documentation:** run `pnpm docs:dev` locally or build for GitHub Pages with `pnpm docs:build` (`docs/`).
- **Component Contract:** [COMPONENTS_CONTRACT.md](./COMPONENTS_CONTRACT.md).
- **Interactive 55-component visual sandbox:** `pnpm dev:showcase`.

```bash
pnpm build
pnpm typecheck
pnpm test
pnpm docs:dev
pnpm docs:build
pnpm dev:showcase
pnpm test:e2e
```
