# `@bestiary-ui/styles`

Framework-agnostic modern CSS design system for the **Bestiary UI** ecosystem — **55 components**, **2-level OKLCH tokens**, **4 built-in themes**, zero JS runtime, zero `@apply`, and deterministic `@layer` cascade compatibility with `@bestiary-ui/styles-utils`.

## Installation

```bash
pnpm add @bestiary-ui/styles
```

## Quick Start

### Full Bundle
```ts
import "@bestiary-ui/styles";
// Optional built-in themes:
import "@bestiary-ui/styles/themes/dark.css";
import "@bestiary-ui/styles/themes/system.css";
import "@bestiary-ui/styles/themes/high-contrast.css";
import "@bestiary-ui/styles/themes/compact.css";
```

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

## Themes

Toggle themes dynamically via `data-theme` and orthogonal axes (`data-density`, `data-contrast`) on `<html>` (or any subtree):

- Default Light (`:where(:root)` via `@bestiary-ui/styles-core`)
- `data-theme="dark"` (`@bestiary-ui/styles/themes/dark.css`)
- `data-theme="system"` or automatic `@media (prefers-color-scheme: dark)` (`@bestiary-ui/styles/themes/system.css`)
- `data-theme="high-contrast"` or `data-contrast="high"` (`@bestiary-ui/styles/themes/high-contrast.css` — WCAG AAA, 2px borders)
- `data-density="compact"` (or `data-theme~="compact"`) (`@bestiary-ui/styles/themes/compact.css` — tighter `--b-space-unit` and radii)

Axes compose cleanly without duplicating themes:

```html
<html data-theme="dark" data-density="compact">
```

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
