# Architecture & `@layer` Cascade

## Shared 6-Layer Contract

Every built CSS file in `@bestiary-ui/styles` (all 69 entry points) and every CSS output from `@bestiary-ui/styles-utils` shares the exact same foundation from `@bestiary-ui/styles-core` (installed automatically), beginning with this declaration:

```css
@layer bestiary.reset, bestiary.tokens, bestiary.theme, bestiary.base, bestiary.components, bestiary.utilities;
```

Default tokens in `@bestiary-ui/styles-core` use `:where(:root)` so `@theme` overrides in `@bestiary-ui/styles-utils` always beat defaults cleanly.

| Layer | Purpose |
|---|---|
| `bestiary.reset` | Minimal modern preflight (`box-sizing`, margins, form font inheritance, `<dialog>` reset) |
| `bestiary.tokens` | Default Light theme tokens (`--b-*` on `:root`) |
| `bestiary.theme` | Built-in and custom theme overrides (`[data-theme="..."]`) |
| `bestiary.base` | Base typography, links, `:focus-visible` ring, `prefers-reduced-motion` |
| `bestiary.components` | All 55 `.b-*` component styles and Component Tokens (`--b-<comp>-*`) |
| `bestiary.utilities` | Utility classes from `@bestiary-ui/styles-utils` — always beat components without `!important` |

## Compatibility with `@bestiary-ui/styles-utils`

Because `bestiary.utilities` sits above `bestiary.components`, utility classes override `.b-*` styles cleanly regardless of import order:

<ThemeBar />

<DemoBox
  title="@layer bestiary.utilities overriding .b-btn without !important"
  code='<button class="b-btn">Default .b-btn</button>
<button class="b-btn bg-primary text-base shadow p-8 u-rounded-none">
  Overridden by @layer bestiary.utilities
</button>'
>
  <div class="vp-demo-row">
    <button class="b-btn">Default .b-btn</button>
    <button class="b-btn bg-primary text-base shadow p-8 u-rounded-none">
      Overridden by @layer bestiary.utilities
    </button>
  </div>
</DemoBox>

## HTML / CSS / ARIA Attribute Contract

Instead of generating combinatorial class matrices (`5 variants × 7 severities = 35 classes`), components separate concerns cleanly:

- **`data-severity`**: sets `--b-accent` and `--b-on-accent` (`primary`, `secondary`, `success`, `info`, `warning`, `danger`, `contrast`).
- **`data-variant`**: computes background, border, hover, and active tints dynamically using `color-mix(in oklch, var(--b-accent), ...)`.
- **`data-size`**: scales height, padding, font-size, and radius from `--b-space-unit` (`xs`, `sm`, `md`, `lg`, `xl`).
- **Shared modifiers (where applicable)**: `data-fluid="true"`, `data-raised="true"`, `data-loading="true"`, `data-disabled="true"` / `aria-disabled="true"` / `:disabled`, `data-invalid="true"` / `aria-invalid="true"`, `:read-only`.
