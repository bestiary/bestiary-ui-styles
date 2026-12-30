# 2-Level Token System

`@bestiary-ui/styles` avoids bloated 3-tier primitive palettes. Everything is built on **two semantic levels** in **OKLCH**.

## Interactive Token Playground

Adjust Level-1 Theme Tokens below and watch every component react in real time:

<ThemeBar />
<TokenPlayground />

## Level 1 — Theme Tokens (`--b-*`)

Base layers, reset, tokens, and built-in themes are sourced from `@bestiary-ui/styles-core` (installed automatically as a dependency). Default tokens are declared on `:where(:root)` inside `@layer bestiary.tokens` (zero specificity), so `@theme` overrides in `@bestiary-ui/styles-utils` or custom `:root` rules always win cleanly:

| Category | Key Tokens | Default (Emerald Light) |
|---|---|---|
| **Primary** | `--b-color-primary`, `--b-color-on-primary`, `--b-ring-color` | `oklch(50% 0.15 164)` / `oklch(99% 0.005 155)` |
| **Semantics** | `--b-color-{secondary,success,info,warning,danger,contrast}` | OKLCH semantic palette |
| **Surfaces** | `--b-bg-canvas`, `--b-bg-surface`, `--b-bg-elevated`, `--b-bg-muted` | Warm slate canvas & crisp white surface |
| **Text & Borders** | `--b-text-main`, `--b-text-muted`, `--b-border-default`, `--b-border-width` | High-legibility slate, `1px` border |
| **Spacing & Radii** | `--b-space-unit`, `--b-radius-{xs,sm,md,lg,xl,full}` | `0.25rem`, `0.5rem` (`md`) |
| **Typography** | `--b-font-sans`, `--b-font-mono`, `--b-text-base`, `--b-text-{xs..4xl}` | System UI, `1rem` base |
| **Shadows & Motion** | `--b-shadow`, `--b-shadow-{xs,sm,md,lg,xl}`, `--b-duration-{fast,normal}` | Layered OKLCH shadows, `120ms` / `200ms` |

## Level 2 — Component Tokens (`--b-<comp>-*`)

Every component exposes local variables bound to Theme Tokens so you can customize a single instance without fighting specificity:

```css
.checkout-cta {
  --b-btn-bg: oklch(58% 0.24 315);
  --b-btn-bg-hover: oklch(50% 0.24 315);
  --b-btn-radius: var(--b-radius-full);
  --b-btn-px: calc(var(--b-space-unit) * 6);
}
```
