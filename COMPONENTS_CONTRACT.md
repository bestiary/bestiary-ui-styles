# `@bestiary-ui/styles` — HTML / CSS / ARIA Component Contract (55 Components)

All 55 component modules live in `@layer bestiary.components`, use `.b-*` class names, and express variants, severities, sizes, and states via `data-*` and `aria-*` attributes.

## Global Conventions

- **Severities (`data-severity`):** `primary` (default) | `secondary` | `success` | `info` | `warning` | `danger` | `contrast`
- **Sizes (`data-size`):** `xs` | `sm` | `md` (default) | `lg` | `xl` (also supported on `.b-btn-group` and `.b-input-group`)
- **Shared Modifiers (where applicable):** `data-fluid="true"` (100% width), `data-raised="true"` (elevated shadow), `data-disabled="true"` / `aria-disabled="true"` / `:disabled`, `data-invalid="true"` / `aria-invalid="true"`, `data-loading="true"`, `:read-only`
- **Themes (5 orthogonal axes on `<html>` or subtree):** `data-theme="light|dark|system"`, `data-accent="emerald|blue|indigo|mono|amber|rose"`, `data-contrast="normal|high"`, `data-density="normal|compact"`, `data-radius="sharp|default|round"`. Axes compose cleanly (e.g. `data-theme="dark" data-density="compact"`). When toggling `data-contrast="high"` or `data-contrast="normal"` on a nested subtree, also set `data-theme="light"` (or `data-theme="dark"`) on the same element.

---

## Group 1 — Forms & Inputs (19)

1. **Button** (`.b-btn`, `.b-btn-group`): `data-variant="solid|soft|outline|ghost|link"`, `data-severity`, `data-size`, `data-icon-only`, `data-loading`, `data-rounded="full"`, `:disabled`/`aria-disabled`.
2. **Input** (`.b-input`, `.b-input-group`, `.b-input-addon`): `data-variant="outlined|filled"`, `data-size`, `aria-invalid="true"`.
3. **Textarea** (`.b-textarea`): `data-variant`, `data-size="sm|md|lg"`, `aria-invalid="true"`, `field-sizing: content`.
4. **Field** (`.b-field`, `.b-field-label`, `.b-field-hint`, `.b-field-error`): reacts via `:has([aria-invalid="true"])`, `:has(:disabled)`, `:has([required])`.
5. **Checkbox** (`.b-checkbox`): `data-severity`, `data-size="xs|sm|md|lg|xl"`, `:indeterminate`, `aria-invalid`, `data-invalid`.
6. **Radio** (`.b-radio`, `.b-radio-group`): `data-severity`, `data-size="xs|sm|md|lg|xl"`, `data-orientation="vertical|horizontal"`.
7. **Switch** (`.b-switch`): `<input type="checkbox" role="switch">` or `<button role="switch" aria-checked>`, `data-severity`, `data-size="xs|sm|md|lg|xl"`.
8. **Select & Listbox** (`.b-select`, `.b-listbox`, `.b-option`): `data-variant`, `data-size="xs|sm|md|lg|xl"`, `aria-selected="true"`, `data-highlighted`, `aria-disabled="true"`.
9. **Slider** (`.b-slider`): `<input type="range">`, `data-severity`, `data-size="sm|md|lg"`.
10. **InputNumber** (`.b-input-number`, `.b-input-number-btn`, `.b-input-number-actions`): `data-layout="stacked|horizontal"`, `data-size="sm|md|lg"`.
11. **InputOTP** (`.b-otp`, `.b-otp-slot`, `.b-otp-separator`): `data-size="sm|md|lg"`, `data-active="true"`, `aria-invalid="true"`.
12. **InputPassword** (`.b-password`, `.b-password-wrap`, `.b-password-toggle`, `.b-password-meter`): `data-strength="weak|fair|good|strong"`.
13. **Combobox** (`.b-combobox`, `.b-combobox-chips`, `.b-combobox-input`): covers AutoComplete & MultiSelect; `data-variant`, `data-size`, `aria-invalid`.
14. **DatePicker & TimePicker** (`.b-calendar`, `.b-calendar-header`, `.b-calendar-grid`, `.b-calendar-day`, `.b-time-picker`): `data-selected`, `data-in-range`, `data-today`, `data-outside`.
15. **ColorPicker** (`.b-color-picker`, `.b-color-area`, `.b-color-hue`, `.b-color-alpha`, `.b-color-swatch`): `--b-color-value`, `--b-color-hue-value`, `aria-selected="true"`.
16. **FileUpload** (`.b-upload`, `.b-upload-dropzone`, `.b-upload-list`, `.b-upload-item`): `data-dragging="true"`.
17. **Rating** (`.b-rating`, `.b-rating-item`): `data-filled`, `data-half`, `data-severity`, `data-size="sm|md|lg"`.
18. **Segmented** (`.b-segmented`, `.b-segmented-item`): covers SelectButton & ToggleButton; `aria-pressed="true"`, `aria-checked="true"`, `data-size="xs|sm|md|lg|xl"`.
19. **FloatLabel** (`.b-float-label`): floats `> label` automatically via `:has(:focus)`, `:has(:not(:placeholder-shown))`, `:has(select:valid)`, or `data-filled="true"`. Requires `placeholder=" "` on `<input>`/`<textarea>` (and `required` on `<select>` with an empty default `<option value="">`); adapts `--b-float-label-bg` for `data-variant="filled"`.

---

## Group 2 — Data Display & Media (18)

20. **Card** (`.b-card`, `.b-card-header`, `.b-card-body`, `.b-card-footer`): `data-variant="elevated|outlined|filled"`, `data-interactive`.
21. **Badge** (`.b-badge`): `data-variant="soft|solid|outline"`, `data-severity`, `data-size="xs|sm|md|lg"`, `data-dot`.
22. **Avatar** (`.b-avatar`, `.b-avatar-wrap`, `.b-avatar-group`): `data-size="xs|sm|md|lg|xl"`, `data-shape="circle|square"`; place `.b-badge` inside `.b-avatar-wrap` for corner dot/counter.
23. **Divider** (`.b-divider`): `data-orientation="horizontal|vertical"`, supports centered text.
24. **Table** (`.b-table-wrap`, `.b-table`): `data-striped`, `data-hoverable`, `data-bordered`, `data-size="sm|md|lg"`, sticky `thead th`.
25. **Skeleton** (`.b-skeleton`): `data-shape="text|rect|circle"`.
26. **Progress** (`.b-progress`, `.b-progress-bar`): `--b-progress-value`, `data-indeterminate`, `data-severity`, `data-size`.
27. **Spinner** (`.b-spinner`): `data-severity`, `data-size="xs|sm|md|lg|xl"`.
28. **Alert** (`.b-alert`, `.b-alert-title`, `.b-alert-body`): `data-variant="soft|solid|outline"`, `data-severity`.
29. **Kbd** (`.b-kbd`): `data-size="sm|md|lg"`.
30. **Chip** (`.b-chip`, `.b-chip-remove`): `data-variant="soft|solid|outline"`, `data-severity`, `data-size="sm|md|lg"`.
31. **Tree** (`.b-tree`, `.b-tree-item`, `.b-tree-row`, `.b-tree-toggle`, `.b-tree-children`): `aria-expanded="true|false"`, `aria-selected="true"`.
32. **Timeline** (`.b-timeline`, `.b-timeline-item`, `.b-timeline-marker`, `.b-timeline-connector`): `data-orientation="vertical|horizontal"`, `data-severity`.
33. **Empty & Result** (`.b-empty`, `.b-result`, `.b-result-icon`, `.b-result-title`, `.b-result-actions`): `data-severity`.
34. **Statistic & Descriptions** (`.b-stat`, `.b-stat-label`, `.b-stat-value`, `.b-stat-trend`, `.b-descriptions`, `.b-descriptions-item`): `data-severity` on trend.
35. **Carousel** (`.b-carousel`, `.b-carousel-track`, `.b-carousel-slide`, `.b-carousel-dots`, `.b-carousel-nav`): native CSS scroll-snap track.
36. **Image** (`.b-image`, `.b-image-preview`, `.b-image-toolbar`): preview lightbox via `[open]` / `data-state="open"`.
37. **Meter** (`.b-meter`, `.b-meter-track`, `.b-meter-segment`, `.b-meter-legend`): `--b-meter-value`, `data-severity`.

---

## Group 3 — Navigation, Disclosure & Layout (11)

38. **Tabs** (`.b-tabs`, `.b-tab-list`, `.b-tab`, `.b-tab-panel`): `data-variant="line|pills|enclosed"`, `data-orientation`, `aria-selected="true"`.
39. **Accordion** (`.b-accordion`, `.b-accordion-item`, `.b-accordion-trigger`, `.b-accordion-panel`): `<details>`/`<summary>` or `data-state="open"`.
40. **Breadcrumb** (`.b-breadcrumb`, `.b-breadcrumb-item`): `aria-current="page"`.
41. **Pagination** (`.b-pagination`, `.b-pagination-item`): `data-size="xs|sm|md|lg|xl"`, `aria-current="page"`.
42. **Stepper** (`.b-stepper`, `.b-step`, `.b-step-indicator`, `.b-step-connector`): `data-status="pending|active|complete|error"`, `data-orientation`.
43. **NavMenu** (`.b-menubar`, `.b-sidebar-nav`, `.b-nav-group`, `.b-nav-item`): `aria-current="page"`, `data-state="active"`.
44. **Command** (`.b-command`, `.b-command-input`, `.b-command-list`, `.b-command-group`, `.b-command-item`, `.b-command-shortcut`): `data-label` on group, `data-highlighted`.
45. **Splitter** (`.b-splitter`, `.b-splitter-pane`, `.b-splitter-handle`): `data-orientation="horizontal|vertical"`.
46. **Toolbar** (`.b-toolbar`, `.b-toolbar-group`, `.b-toolbar-separator`).
47. **Transfer** (`.b-transfer`, `.b-transfer-list`, `.b-transfer-actions`).
48. **ScrollArea** (`.b-scroll-area`): `scrollbar-width: thin`, `scrollbar-color`, `::-webkit-scrollbar`.

---

## Group 4 — Overlays & Feedback (7)

49. **Modal** (`.b-modal`, `.b-modal-header`, `.b-modal-body`, `.b-modal-footer`): `<dialog>` + `::backdrop` + `@starting-style`, `data-size="sm|md|lg|xl|full"`.
50. **Drawer** (`.b-drawer`, `.b-drawer-header`, `.b-drawer-body`, `.b-drawer-footer`): `<dialog>`, `data-side="left|right|top|bottom"`, `data-size="sm|md|lg"`.
51. **Dropdown** (`.b-menu`, `.b-menu-item`, `.b-menu-separator`): `:popover-open` / `data-state="open"`, `data-severity="danger"`.
52. **Popover** (`.b-popover`): `:popover-open` / `data-state="open"`, `@starting-style`.
53. **Tooltip** (`.b-tooltip`): `:popover-open` / `data-state="open"`.
54. **Toast** (`.b-toast-viewport`, `.b-toast`, `.b-toast-title`, `.b-toast-body`): `data-position`, `data-severity`.
55. **SpeedDial** (`.b-speed-dial`, `.b-speed-dial-trigger`, `.b-speed-dial-actions`): `data-direction="up|down|left|right"`, `data-state="open"`.
