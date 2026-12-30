<script setup lang="ts">
const installCode = {
  html: `<!-- Full bundle via CDN -->
<link rel="stylesheet" href="https://unpkg.com/@bestiary-ui/styles@1/dist/index.css" />
<!-- Optional built-in themes -->
<link rel="stylesheet" href="https://unpkg.com/@bestiary-ui/styles@1/dist/themes/dark.css" />
<link rel="stylesheet" href="https://unpkg.com/@bestiary-ui/styles@1/dist/themes/compact.css" />`,
  vite: `// Install: pnpm add @bestiary-ui/styles
// main.ts
import "@bestiary-ui/styles";
import "@bestiary-ui/styles/themes/dark.css";
import "@bestiary-ui/styles/themes/compact.css";`,
  vue: `// Install: pnpm add @bestiary-ui/styles
// src/main.ts
import { createApp } from "vue";
import "@bestiary-ui/styles";
import "@bestiary-ui/styles/themes/dark.css";
import App from "./App.vue";

createApp(App).mount("#app");`,
  react: `// Install: pnpm add @bestiary-ui/styles
// src/main.tsx
import { createRoot } from "react-dom/client";
import "@bestiary-ui/styles";
import "@bestiary-ui/styles/themes/dark.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(<App />);`,
  ssr: `{# Base layout template (Twig / Jinja2 / Go html/template) #}
<!doctype html>
<html lang="en" data-theme="light">
  <head>
    <link rel="stylesheet" href="/static/bestiary/index.css" />
    <link rel="stylesheet" href="/static/bestiary/themes/dark.css" />
  </head>
  <body>
    <button class="b-btn" data-variant="solid" data-severity="primary">Save</button>
  </body>
</html>`,
};

const modularCode = {
  html: `<link rel="stylesheet" href="https://unpkg.com/@bestiary-ui/styles@1/dist/reset.css" />
<link rel="stylesheet" href="https://unpkg.com/@bestiary-ui/styles@1/dist/tokens.css" />
<link rel="stylesheet" href="https://unpkg.com/@bestiary-ui/styles@1/dist/base.css" />
<link rel="stylesheet" href="https://unpkg.com/@bestiary-ui/styles@1/dist/components/button.css" />
<link rel="stylesheet" href="https://unpkg.com/@bestiary-ui/styles@1/dist/components/card.css" />`,
  vite: `import "@bestiary-ui/styles/reset.css";
import "@bestiary-ui/styles/tokens.css";
import "@bestiary-ui/styles/base.css";
import "@bestiary-ui/styles/components/button.css";
import "@bestiary-ui/styles/components/card.css";`,
  vue: `import "@bestiary-ui/styles/reset.css";
import "@bestiary-ui/styles/tokens.css";
import "@bestiary-ui/styles/base.css";
import "@bestiary-ui/styles/components/button.css";`,
  react: `import "@bestiary-ui/styles/reset.css";
import "@bestiary-ui/styles/tokens.css";
import "@bestiary-ui/styles/base.css";
import "@bestiary-ui/styles/components/button.css";`,
  ssr: `<link rel="stylesheet" href="/static/bestiary/reset.css" />
<link rel="stylesheet" href="/static/bestiary/tokens.css" />
<link rel="stylesheet" href="/static/bestiary/base.css" />
<link rel="stylesheet" href="/static/bestiary/components/button.css" />`,
};

const contractCode = {
  html: `<button class="b-btn" data-variant="solid" data-severity="primary">Save</button>`,
  vue: `// Button.vue
import { BESTIARY_CLASSES, type ButtonVariant, type Severity } from "@bestiary-ui/styles/contract";

// Template:
// <button :class="BESTIARY_CLASSES.button" :data-variant="variant" :data-severity="severity">
//   <slot />
// </button>`,
  react: `import { BESTIARY_CLASSES, type ButtonVariant, type Severity } from "@bestiary-ui/styles/contract";

export function Button({ variant = "solid", severity = "primary", children }: {
  variant?: ButtonVariant;
  severity?: Severity;
  children: React.ReactNode;
}) {
  return (
    <button className={BESTIARY_CLASSES.button} data-variant={variant} data-severity={severity}>
      {children}
    </button>
  );
}`,
};
</script>

# Getting Started

`@bestiary-ui/styles` is a zero-runtime CSS design system. Choose your stack in the top navigation bar — every code example across this documentation site updates automatically.

## Installation & Setup

<StackCode
  :html="installCode.html"
  :vite="installCode.vite"
  :vue="installCode.vue"
  :react="installCode.react"
  :ssr="installCode.ssr"
/>

## Modular Per-Component Imports

Every entry point starts with the identical `@layer` preamble, so import order never breaks cascade precedence:

<StackCode
  :html="modularCode.html"
  :vite="modularCode.vite"
  :vue="modularCode.vue"
  :react="modularCode.react"
  :ssr="modularCode.ssr"
/>

## TypeScript Contract (`@bestiary-ui/styles/contract`)

Framework wrappers (`@bestiary-ui/vue`, `@bestiary-ui/react`, `@bestiary-ui/vanilla`) import zero-runtime class constants and union types without bundling CSS:

<StackCode
  :html="contractCode.html"
  :vue="contractCode.vue"
  :react="contractCode.react"
/>
