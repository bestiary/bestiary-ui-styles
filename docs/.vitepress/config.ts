import { defineConfig } from "vitepress";

export default defineConfig({
  title: "Bestiary UI Styles",
  description:
    "Framework-agnostic modern CSS design system — 55 components, 2-level OKLCH tokens, 4 built-in themes, deterministic @layer cascade.",
  base: process.env.DOCS_BASE ?? "/bestiary-ui-styles/",
  cleanUrls: true,
  lastUpdated: true,

  themeConfig: {
    siteTitle: "Bestiary UI · Styles",
    search: {
      provider: "local",
    },

    nav: [
      { text: "Guide", link: "/guide/getting-started", activeMatch: "/guide/" },
      { text: "Components", link: "/components/", activeMatch: "/components/" },
      { text: "Tokens", link: "/guide/tokens" },
      { text: "Themes", link: "/guide/themes" },
    ],

    sidebar: [
      {
        text: "Guide",
        items: [
          { text: "Getting Started", link: "/guide/getting-started" },
          { text: "Architecture & @layer", link: "/guide/architecture" },
          { text: "Tokens & Playground", link: "/guide/tokens" },
          { text: "Themes", link: "/guide/themes" },
          { text: "Component Composition", link: "/guide/composition" },
        ],
      },
      {
        text: "Components (55)",
        items: [{ text: "Overview", link: "/components/" }],
      },
      {
        text: "Forms & Inputs (19)",
        collapsed: false,
        items: [
          { text: "Buttons & Segmented", link: "/components/forms/buttons" },
          { text: "Text Inputs & Fields", link: "/components/forms/text-inputs" },
          { text: "Selection & Sliders", link: "/components/forms/selection" },
          { text: "Pickers & File Upload", link: "/components/forms/pickers-and-upload" },
        ],
      },
      {
        text: "Data & Media (18)",
        collapsed: false,
        items: [
          { text: "Cards & Layout", link: "/components/data/cards-and-layout" },
          { text: "Badges, Chips & Avatars", link: "/components/data/badges-and-avatars" },
          { text: "Tables, Trees & Stats", link: "/components/data/tables-and-trees" },
          { text: "Feedback & Media", link: "/components/data/feedback-and-media" },
        ],
      },
      {
        text: "Navigation & Layout (11)",
        collapsed: false,
        items: [
          { text: "Menus, Breadcrumb & Pagination", link: "/components/navigation/menus" },
          { text: "Tabs, Accordion & Stepper", link: "/components/navigation/disclosure" },
        ],
      },
      {
        text: "Overlays & Feedback (7)",
        collapsed: false,
        items: [
          { text: "Modal, Drawer & Command", link: "/components/overlays/dialogs" },
          { text: "Dropdown, Popover, Tooltip, Toast & SpeedDial", link: "/components/overlays/popovers" },
        ],
      },
    ],

    socialLinks: [{ icon: "github", link: "https://github.com/bestiary-ui/bestiary-ui-styles" }],

    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2026 Bestiary UI",
    },
  },
});
