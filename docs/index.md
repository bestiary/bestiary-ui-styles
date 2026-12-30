---
layout: home

hero:
  name: Bestiary UI Styles
  text: Framework-Agnostic Modern CSS Design System
  tagline: 55 production components, 2-level OKLCH tokens, 5-axis opt-in themes, and a deterministic @layer cascade — zero JS runtime, ~19 kB gzip.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: Browse 55 Components
      link: /components/

features:
  - title: 55 Pure-CSS Components
    details: Complete coverage across Forms (19), Data & Media (18), Navigation & Layout (11), and Overlays (7) using native <dialog>, Popover API, :has(), and @starting-style.
  - title: 2-Level OKLCH Tokens
    details: Theme Tokens (--b-*) flow into Component Tokens (--b-<comp>-*). Derived hover, active, and soft tints compute automatically via color-mix(in oklch, ...).
  - title: Deterministic @layer Cascade
    details: Every single CSS entry point starts with the exact 6-layer Bestiary preamble, guaranteeing zero specificity wars with @bestiary-ui/styles-utils or custom CSS.
  - title: Framework-Agnostic Contract
    details: Works identically in plain HTML/CDN, Vite, Vue 3, React, and SSR backends (PHP, Django, Go) via clean .b-* classes and data-*/aria-* attributes.
  - title: 5-Axis Theme System
    details: Light, balanced OKLCH Dark, automatic System, WCAG AAA High-Contrast, Compact density, 6 Accents, and 3 Radius presets — composable via data-* attributes.
  - title: Lightweight & Modular
    details: ~19 kB gzipped for the entire 55-component bundle (~17 kB components-only), or import individual @bestiary-ui/styles/components/*.css files on demand.
---
