# Themes

All themes live strictly inside `@layer bestiary.theme` and override **only Theme Tokens (`--b-*`)**. They can be applied to `<html>` or any nested subtree via 5 orthogonal axes (`data-theme`, `data-accent`, `data-contrast`, `data-density`, `data-radius`).

<ThemeBar />

## Built-in Theme Files

| Theme File | Selector / Axis | Description |
|---|---|---|
| `tokens.css` (default) | `:where(:root)` | Bestiary Emerald Light (`oklch(50% 0.15 164)`), soft borders and shadows. |
| `themes.css` | Aggregated modes | Combines `light.css`, `dark.css`, `system.css`, `high-contrast.css`, `compact.css` (excludes `accents.css` and `radius.css`). |
| `themes/light.css` | `[data-theme="light"]` | Explicit Light theme reset (for light islands inside dark pages). |
| `themes/dark.css` | `[data-theme="dark"]` | Balanced OKLCH dark surfaces (no pure `#000`), brighter Emerald `oklch(68% 0.15 164)`. |
| `themes/system.css` | `@media (prefers-color-scheme: dark)` | Automatically activates dark palette when `data-theme` is unset or `"system"`. |
| `themes/high-contrast.css` | `[data-contrast="high"]` | WCAG AAA (≥7.0:1) Light & Dark contrast, `2px` borders, `3px` focus rings, `prefers-contrast: more`, `forced-colors: active`. |
| `themes/compact.css` | `[data-density="compact"]` | Tighter `--b-space-unit: 0.2rem` and compact typography (combinable with any theme). |
| `themes/accents.css` | `[data-accent="..."]` | Optional brand accents: `emerald`, `blue`, `indigo`, `mono`, `amber`, `rose`. |
| `themes/radius.css` | `[data-radius="sharp\|default\|round"]` | Optional corner radius scale presets. |

## Creating a Custom Brand Theme (Light + Dark in One File)

Use modern CSS `color-scheme: light dark` and `light-dark()` to ship both light and dark modes in a single theme file without duplicating component rules:

```css
@layer bestiary.reset, bestiary.tokens, bestiary.theme, bestiary.base, bestiary.components, bestiary.utilities;

@layer bestiary.theme {
  [data-theme="ocean"] {
    color-scheme: light dark;
    --b-radius-md: 0.75rem;
    --b-color-primary: light-dark(oklch(52% 0.18 240), oklch(70% 0.17 240));
    --b-color-on-primary: light-dark(oklch(99% 0.005 240), oklch(15% 0.02 240));
    --b-bg-canvas: light-dark(oklch(98% 0.005 240), oklch(15% 0.015 240));
    --b-bg-surface: light-dark(oklch(100% 0 0), oklch(19% 0.016 240));
    --b-text-main: light-dark(oklch(20% 0.02 240), oklch(93% 0.008 240));
  }

  [data-theme="ocean"][data-mode="light"] { color-scheme: light; }
  [data-theme="ocean"][data-mode="dark"]  { color-scheme: dark; }
}
```
