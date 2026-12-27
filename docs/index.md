---
layout: home

hero:
  name: Bestiary UI Styles
  text: Framework-Agnostic Modern CSS Design System
  tagline: 55 production components, 2-level OKLCH tokens, 4 built-in themes, and a deterministic @layer cascade — zero JS runtime, ~15 kB gzip.
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: Browse 55 Components
      link: /components/

features:
  - title: 55 Pure-CSS Components
    details: Complete coverage across Forms (19), Data & Media (18), Navigation & Layout (12), and Overlays (6) using native <dialog>, Popover API, :has(), and @starting-style.
  - title: 2-Level OKLCH Tokens
    details: Theme Tokens (--b-*) flow into Component Tokens (--b-<comp>-*). Derived hover, active, and soft tints compute automatically via color-mix(in oklch, ...).
  - title: Deterministic @layer Cascade
    details: Every single CSS entry point starts with the exact 6-layer Bestiary preamble, guaranteeing zero specificity wars with @bestiary-ui/styles-utils or custom CSS.
  - title: Framework-Agnostic Contract
    details: Works identically in plain HTML/CDN, Vite, Vue 3, React, and SSR backends (PHP, Django, Go) via clean .b-* classes and data-*/aria-* attributes.
  - title: 4 Built-in Themes
    details: Default Emerald Light, balanced OKLCH Dark, automatic System preference, WCAG AAA High-Contrast, and Compact density — switchable via data-theme.
  - title: Lightweight & Modular
    details: ~15 kB gzipped for the entire 55-component bundle, or import individual @bestiary-ui/styles/components/*.css files on demand.
---
