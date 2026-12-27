export type ComponentGroup = "forms" | "data" | "navigation" | "overlays";

export interface PlaygroundConfig {
  target: string;
  variants?: string[];
  severities?: string[];
  sizes?: string[];
  toggles?: Array<"disabled" | "invalid" | "fluid" | "raised" | "loading">;
}

export interface ComponentDoc {
  id: string;
  name: string;
  group: ComponentGroup;
  description: string;
  tokens: string[];
  attrs: string[];
  previewHtml: string;
  codeHtml: string;
  playground?: PlaygroundConfig;
}

const ALL_SEVERITIES = ["primary", "secondary", "success", "info", "warning", "danger", "contrast"];
const ALL_SIZES = ["xs", "sm", "md", "lg", "xl"];

export const COMPONENT_CATALOG: ComponentDoc[] = [
  // ===================== FORMS & INPUTS (19) =====================
  {
    id: "button",
    name: "Button",
    group: "forms",
    description: "Primary interactive action with 5 variants, 7 severities, 5 sizes, loading, raised, and fluid modes.",
    tokens: ["--b-btn-bg", "--b-btn-color", "--b-btn-border", "--b-btn-radius", "--b-btn-height"],
    attrs: ["data-variant", "data-severity", "data-size", "data-fluid", "data-raised", "data-loading", "data-rounded"],
    playground: {
      target: "[data-pg-target]",
      variants: ["solid", "soft", "outline", "ghost", "link"],
      severities: ALL_SEVERITIES,
      sizes: ALL_SIZES,
      toggles: ["disabled", "fluid", "raised", "loading"],
    },
    previewHtml: `<div class="docs-row">
      <button class="b-btn" data-pg-target data-variant="solid" data-severity="primary" data-size="md">Action Button</button>
      <button class="b-btn" data-variant="soft">Soft</button>
      <button class="b-btn" data-variant="outline">Outline</button>
      <button class="b-btn" data-variant="ghost">Ghost</button>
      <button class="b-btn" data-variant="link">Link</button>
    </div>`,
    codeHtml: `<button class="b-btn" data-variant="solid" data-severity="primary" data-size="md">Action Button</button>
<button class="b-btn" data-variant="outline" data-raised="true">Raised Outline</button>`,
  },
  {
    id: "input",
    name: "Input",
    group: "forms",
    description: "Text input with outlined/filled variants, sizes, invalid, readonly, loading, and input-group addons.",
    tokens: ["--b-input-bg", "--b-input-border", "--b-input-border-focus", "--b-input-height", "--b-input-radius"],
    attrs: ["data-variant", "data-size", "data-fluid", "aria-invalid", "data-loading", "readonly", "disabled"],
    playground: {
      target: "[data-pg-target]",
      variants: ["outlined", "filled"],
      sizes: ALL_SIZES,
      toggles: ["disabled", "invalid", "fluid", "loading"],
    },
    previewHtml: `<input class="b-input" data-pg-target placeholder="Enter workspace name..." aria-label="Workspace name" />`,
    codeHtml: `<input class="b-input" data-variant="outlined" data-size="md" placeholder="Enter workspace name..." />`,
  },
  {
    id: "textarea",
    name: "Textarea",
    group: "forms",
    description: "Multi-line input with native field-sizing: content auto-grow and outlined/filled variants.",
    tokens: ["--b-textarea-bg", "--b-textarea-border", "--b-textarea-min-height", "--b-textarea-radius"],
    attrs: ["data-variant", "data-size", "data-fluid", "aria-invalid", "readonly", "disabled"],
    previewHtml: `<textarea class="b-textarea" placeholder="Type multiple lines to auto-grow..." aria-label="Description"></textarea>`,
    codeHtml: `<textarea class="b-textarea" data-variant="filled" placeholder="Description..."></textarea>`,
  },
  {
    id: "field",
    name: "Field",
    group: "forms",
    description: "Form field wrapper using :has() to auto-style labels on required, invalid, and disabled inputs.",
    tokens: ["--b-field-gap", "--b-field-label-color", "--b-field-hint-color", "--b-field-error-color"],
    attrs: [":has([required])", ":has([aria-invalid='true'])", ":has(:disabled)"],
    previewHtml: `<div style="display:flex;flex-direction:column;gap:0.75rem;">
      <div class="b-field">
        <label class="b-field-label" for="inp-domain">Workspace URL</label>
        <input id="inp-domain" class="b-input" placeholder="bestiary.dev" required />
        <span class="b-field-hint">Required asterisk added via :has([required]).</span>
      </div>
      <div class="b-field">
        <label class="b-field-label" for="inp-err">Email</label>
        <input id="inp-err" class="b-input" value="not-an-email" aria-invalid="true" />
        <span class="b-field-error">Label turns danger automatically via :has([aria-invalid="true"]).</span>
      </div>
    </div>`,
    codeHtml: `<div class="b-field">
  <label class="b-field-label" for="email">Email</label>
  <input id="email" class="b-input" required aria-invalid="true" />
  <span class="b-field-error">Invalid email address</span>
</div>`,
  },
  {
    id: "checkbox",
    name: "Checkbox",
    group: "forms",
    description: "Custom-styled native checkbox supporting :checked, :indeterminate, severities, and sizes.",
    tokens: ["--b-checkbox-size", "--b-checkbox-radius", "--b-checkbox-bg", "--b-checkbox-border"],
    attrs: ["data-severity", "data-size", ":indeterminate", "aria-invalid", "disabled"],
    previewHtml: `<div class="docs-row">
      <label class="docs-row" style="gap:0.5rem;"><input type="checkbox" class="b-checkbox" checked /> Checked</label>
      <label class="docs-row" style="gap:0.5rem;"><input type="checkbox" class="b-checkbox" id="cb-indet" data-severity="success" /> Indeterminate</label>
      <label class="docs-row" style="gap:0.5rem;"><input type="checkbox" class="b-checkbox" disabled /> Disabled</label>
    </div>`,
    codeHtml: `<input type="checkbox" class="b-checkbox" data-severity="primary" checked />`,
  },
  {
    id: "radio",
    name: "Radio",
    group: "forms",
    description: "Custom radio input and horizontal/vertical radio group.",
    tokens: ["--b-radio-size", "--b-radio-bg", "--b-radio-border"],
    attrs: ["data-severity", "data-size", "data-orientation='horizontal|vertical'"],
    previewHtml: `<div class="b-radio-group" data-orientation="horizontal">
      <label class="docs-row" style="gap:0.5rem;"><input type="radio" name="plan" class="b-radio" checked /> Starter</label>
      <label class="docs-row" style="gap:0.5rem;"><input type="radio" name="plan" class="b-radio" data-severity="info" /> Pro</label>
      <label class="docs-row" style="gap:0.5rem;"><input type="radio" name="plan" class="b-radio" disabled /> Enterprise</label>
    </div>`,
    codeHtml: `<div class="b-radio-group" data-orientation="horizontal">
  <label><input type="radio" name="plan" class="b-radio" checked /> Starter</label>
  <label><input type="radio" name="plan" class="b-radio" /> Pro</label>
</div>`,
  },
  {
    id: "switch",
    name: "Switch",
    group: "forms",
    description: "Toggle switch supporting both <input type='checkbox' role='switch'> and <button role='switch'>.",
    tokens: ["--b-switch-width", "--b-switch-height", "--b-switch-bg", "--b-switch-thumb"],
    attrs: ["role='switch'", "aria-checked", "data-severity", "data-size", "aria-invalid"],
    previewHtml: `<div class="docs-row">
      <label class="docs-row" style="gap:0.5rem;"><input type="checkbox" role="switch" class="b-switch" checked /> Email alerts</label>
      <button type="button" role="switch" aria-checked="false" class="b-switch" data-severity="info" id="btn-switch" aria-label="Button switch"></button>
    </div>`,
    codeHtml: `<input type="checkbox" role="switch" class="b-switch" checked />
<button type="button" role="switch" aria-checked="true" class="b-switch"></button>`,
  },
  {
    id: "select",
    name: "Select & Listbox",
    group: "forms",
    description: "Styled native <select> plus custom ARIA listbox/options with highlight and selected states.",
    tokens: ["--b-select-bg", "--b-select-height", "--b-listbox-bg", "--b-option-radius"],
    attrs: ["data-variant", "data-size", "data-fluid", "aria-selected", "data-highlighted"],
    previewHtml: `<div style="display:flex;flex-direction:column;gap:0.75rem;">
      <select class="b-select" aria-label="Framework"><option>Vanilla HTML</option><option>Vue 3</option><option>React 19</option></select>
      <ul class="b-listbox" role="listbox" aria-label="Options">
        <li class="b-option" role="option" aria-selected="true">Emerald Tokens</li>
        <li class="b-option" role="option" data-highlighted>Native @layer</li>
        <li class="b-option" role="option" aria-disabled="true">Disabled Option</li>
      </ul>
    </div>`,
    codeHtml: `<select class="b-select"><option>Vanilla HTML</option></select>
<ul class="b-listbox" role="listbox"><li class="b-option" aria-selected="true">Option</li></ul>`,
  },
  {
    id: "slider",
    name: "Slider",
    group: "forms",
    description: "Styled range slider supporting severities, sizes, and invalid state.",
    tokens: ["--b-slider-track-bg", "--b-slider-track-height", "--b-slider-thumb-size"],
    attrs: ["data-severity", "data-size", "aria-invalid", "disabled"],
    previewHtml: `<input type="range" class="b-slider" min="0" max="100" value="65" aria-label="Volume" />`,
    codeHtml: `<input type="range" class="b-slider" min="0" max="100" value="65" data-severity="primary" />`,
  },
  {
    id: "input-number",
    name: "InputNumber",
    group: "forms",
    description: "Numeric stepper input with horizontal or stacked +/- buttons.",
    tokens: ["--b-input-number-bg", "--b-input-number-height", "--b-input-number-btn-bg"],
    attrs: ["data-layout='horizontal|stacked'", "data-variant", "data-size", "data-fluid"],
    previewHtml: `<div class="b-input-number" data-layout="horizontal">
      <button class="b-input-number-btn" type="button" aria-label="Decrease">−</button>
      <input type="number" value="42" aria-label="Quantity" />
      <button class="b-input-number-btn" type="button" aria-label="Increase">+</button>
    </div>`,
    codeHtml: `<div class="b-input-number" data-layout="horizontal">
  <button class="b-input-number-btn" type="button">−</button>
  <input type="number" value="42" />
  <button class="b-input-number-btn" type="button">+</button>
</div>`,
  },
  {
    id: "input-otp",
    name: "InputOTP",
    group: "forms",
    description: "One-time passcode slot inputs with monospace alignment and separator.",
    tokens: ["--b-otp-gap", "--b-otp-slot-size", "--b-otp-radius"],
    attrs: ["data-size", "data-variant", "data-active", "aria-invalid"],
    previewHtml: `<div class="b-otp" data-size="sm">
      <input class="b-otp-slot" value="4" maxlength="1" aria-label="Digit 1" />
      <input class="b-otp-slot" value="8" maxlength="1" aria-label="Digit 2" />
      <span class="b-otp-separator">-</span>
      <input class="b-otp-slot" value="1" maxlength="1" aria-label="Digit 3" />
      <input class="b-otp-slot" value="5" maxlength="1" aria-label="Digit 4" />
    </div>`,
    codeHtml: `<div class="b-otp"><input class="b-otp-slot" maxlength="1" /><span class="b-otp-separator">-</span><input class="b-otp-slot" maxlength="1" /></div>`,
  },
  {
    id: "input-password",
    name: "InputPassword",
    group: "forms",
    description: "Password field with show/hide toggle and 4-level strength meter.",
    tokens: ["--b-password-radius", "--b-password-strength"],
    attrs: ["data-strength='weak|fair|good|strong'", "data-variant", "data-size", "data-fluid"],
    previewHtml: `<div class="b-password">
      <div class="b-password-wrap">
        <input class="b-input" type="password" value="Bestiary#2026" id="demo-pwd" aria-label="Password" />
        <button class="b-password-toggle" type="button" id="toggle-pwd">Show</button>
      </div>
      <div class="b-password-meter" data-strength="strong"></div>
    </div>`,
    codeHtml: `<div class="b-password">
  <div class="b-password-wrap"><input class="b-input" type="password" /><button class="b-password-toggle">Show</button></div>
  <div class="b-password-meter" data-strength="strong"></div>
</div>`,
  },
  {
    id: "combobox",
    name: "Combobox",
    group: "forms",
    description: "Multi-tag combobox / autocomplete container combining chips and inline text input.",
    tokens: ["--b-combobox-bg", "--b-combobox-min-height", "--b-combobox-radius"],
    attrs: ["data-variant", "data-size", "data-fluid", "data-loading", "aria-invalid"],
    previewHtml: `<div class="b-combobox">
      <div class="b-combobox-chips">
        <span class="b-chip">CSS Layers <button class="b-chip-remove" type="button" aria-label="Remove">×</button></span>
        <span class="b-chip" data-severity="info">OKLCH <button class="b-chip-remove" type="button" aria-label="Remove">×</button></span>
      </div>
      <input class="b-combobox-input" placeholder="Add tag..." aria-label="Add tag" />
    </div>`,
    codeHtml: `<div class="b-combobox">
  <div class="b-combobox-chips"><span class="b-chip">OKLCH</span></div>
  <input class="b-combobox-input" placeholder="Add tag..." />
</div>`,
  },
  {
    id: "date-picker",
    name: "DatePicker & TimePicker",
    group: "forms",
    description: "Calendar grid with today, selected, range, and outside-month states plus time picker.",
    tokens: ["--b-calendar-bg", "--b-calendar-day-size", "--b-calendar-radius"],
    attrs: ["data-selected", "data-in-range", "data-today", "data-size", "data-fluid"],
    previewHtml: `<div class="b-calendar" data-size="sm">
      <div class="b-calendar-header"><span>Dec 2026</span><span class="b-time-picker">14:30</span></div>
      <div class="b-calendar-grid">
        <button class="b-calendar-day" data-outside>30</button>
        <button class="b-calendar-day">1</button>
        <button class="b-calendar-day" data-today>2</button>
        <button class="b-calendar-day" data-selected>3</button>
        <button class="b-calendar-day" data-in-range>4</button>
        <button class="b-calendar-day" data-in-range>5</button>
        <button class="b-calendar-day" data-selected>6</button>
      </div>
    </div>`,
    codeHtml: `<div class="b-calendar"><div class="b-calendar-grid"><button class="b-calendar-day" data-selected>3</button></div></div>`,
  },
  {
    id: "color-picker",
    name: "ColorPicker",
    group: "forms",
    description: "2D saturation/lightness canvas, OKLCH hue & alpha tracks, and selectable swatches.",
    tokens: ["--b-color-picker-width", "--b-color-value", "--b-swatch-size"],
    attrs: ["data-size", "aria-selected", "aria-invalid", "data-disabled"],
    previewHtml: `<div class="b-color-picker" data-size="sm">
      <div class="b-color-area"></div>
      <div class="b-color-hue"></div>
      <div class="b-color-alpha"></div>
      <div class="docs-row">
        <span class="b-color-swatch" aria-selected="true" style="--b-color-value: oklch(54% 0.16 155);"></span>
        <span class="b-color-swatch" style="--b-color-value: oklch(62% 0.16 235);"></span>
        <span class="b-color-swatch" style="--b-color-value: oklch(58% 0.22 25);"></span>
      </div>
    </div>`,
    codeHtml: `<div class="b-color-picker"><div class="b-color-area"></div><div class="b-color-hue"></div><div class="b-color-alpha"></div></div>`,
  },
  {
    id: "file-upload",
    name: "FileUpload",
    group: "forms",
    description: "Drag-and-drop upload zone with data-dragging highlight and file list.",
    tokens: ["--b-upload-gap", "--b-upload-radius"],
    attrs: ["data-dragging='true'", "aria-invalid", "data-disabled"],
    previewHtml: `<div class="b-upload">
      <div class="b-upload-dropzone">Drop files here or click to browse</div>
      <ul class="b-upload-list"><li class="b-upload-item"><span>tokens.css</span><span class="b-badge" data-severity="success">2.4 KB</span></li></ul>
    </div>`,
    codeHtml: `<div class="b-upload"><div class="b-upload-dropzone" data-dragging="true">Drop files</div></div>`,
  },
  {
    id: "rating",
    name: "Rating",
    group: "forms",
    description: "Star rating widget supporting full, half-filled, severities, and sizes.",
    tokens: ["--b-rating-size", "--b-rating-gap", "--b-rating-empty"],
    attrs: ["data-filled", "data-half", "data-severity", "data-size", "aria-invalid"],
    previewHtml: `<div class="b-rating" aria-label="Rating">
      <button class="b-rating-item" data-filled="true">★</button>
      <button class="b-rating-item" data-filled="true">★</button>
      <button class="b-rating-item" data-filled="true">★</button>
      <button class="b-rating-item" data-half="true">★</button>
      <button class="b-rating-item">★</button>
    </div>`,
    codeHtml: `<div class="b-rating"><button class="b-rating-item" data-filled="true">★</button></div>`,
  },
  {
    id: "segmented",
    name: "Segmented",
    group: "forms",
    description: "Segmented toggle / select button group with pressed/checked states and fluid mode.",
    tokens: ["--b-segmented-bg", "--b-segmented-height", "--b-segmented-radius"],
    attrs: ["aria-pressed='true'", "aria-checked='true'", "data-size", "data-fluid"],
    previewHtml: `<div class="b-segmented" role="group" id="demo-segmented">
      <button class="b-segmented-item" aria-pressed="true">Grid</button>
      <button class="b-segmented-item" aria-pressed="false">List</button>
      <button class="b-segmented-item" aria-pressed="false">Board</button>
    </div>`,
    codeHtml: `<div class="b-segmented"><button class="b-segmented-item" aria-pressed="true">Grid</button><button class="b-segmented-item">List</button></div>`,
  },
  {
    id: "float-label",
    name: "FloatLabel",
    group: "forms",
    description: "Pure-CSS floating label powered by :has(input:focus) and :has(input:not(:placeholder-shown)).",
    tokens: ["--b-float-label-color", "--b-float-label-focus-color", "--b-float-label-bg"],
    attrs: ["placeholder=' '", ":has(input:focus)", ":has([aria-invalid='true'])"],
    previewHtml: `<div class="b-float-label" id="demo-float-label">
      <input class="b-input" id="float-input" placeholder=" " />
      <label for="float-input">Floating Label (:has)</label>
    </div>`,
    codeHtml: `<div class="b-float-label"><input class="b-input" id="f" placeholder=" " /><label for="f">Email</label></div>`,
  },

  // ===================== DATA DISPLAY & MEDIA (18) =====================
  {
    id: "card",
    name: "Card",
    group: "data",
    description: "Surface container with header, body, footer, variants, raised shadow, and loading bar.",
    tokens: ["--b-card-bg", "--b-card-border", "--b-card-radius", "--b-card-pad-x", "--b-card-shadow"],
    attrs: ["data-variant='elevated|outlined|filled'", "data-size", "data-raised", "data-loading", "data-interactive"],
    playground: {
      target: "[data-pg-target]",
      variants: ["elevated", "outlined", "filled"],
      sizes: ALL_SIZES,
      toggles: ["raised", "loading", "fluid"],
    },
    previewHtml: `<div class="b-card" data-pg-target data-variant="elevated">
      <div class="b-card-header"><strong>Card Title</strong><span class="b-badge">v1.0</span></div>
      <div class="b-card-body">Flexible surface built on 2-level OKLCH tokens.</div>
      <div class="b-card-footer"><button class="b-btn" data-size="xs" data-variant="outline">Cancel</button><button class="b-btn" data-size="xs">Save</button></div>
    </div>`,
    codeHtml: `<div class="b-card" data-variant="elevated"><div class="b-card-header">Title</div><div class="b-card-body">Body</div></div>`,
  },
  {
    id: "badge",
    name: "Badge",
    group: "data",
    description: "Compact status indicator with soft/solid/outline variants, 7 severities, and dot mode.",
    tokens: ["--b-badge-bg", "--b-badge-color", "--b-badge-radius", "--b-badge-px"],
    attrs: ["data-variant='soft|solid|outline'", "data-severity", "data-size", "data-dot"],
    playground: {
      target: "[data-pg-target]",
      variants: ["soft", "solid", "outline"],
      severities: ALL_SEVERITIES,
      sizes: ["xs", "sm", "md", "lg"],
    },
    previewHtml: `<div class="docs-row">
      <span class="b-badge" data-pg-target data-variant="soft" data-severity="primary">Emerald</span>
      <span class="b-badge" data-variant="solid" data-severity="success">Active</span>
      <span class="b-badge" data-variant="outline" data-severity="warning">Beta</span>
      <span class="b-badge" data-dot data-severity="danger" aria-label="Alert"></span>
    </div>`,
    codeHtml: `<span class="b-badge" data-variant="soft" data-severity="primary">Emerald</span>`,
  },
  {
    id: "avatar",
    name: "Avatar",
    group: "data",
    description: "Circular or square user avatar with initials fallback, groups, and corner badge wrapper.",
    tokens: ["--b-avatar-size", "--b-avatar-bg", "--b-avatar-color", "--b-avatar-radius"],
    attrs: ["data-size='xs|sm|md|lg|xl'", "data-shape='circle|square'"],
    previewHtml: `<div class="docs-row">
      <span class="b-avatar" data-size="sm">AB</span>
      <span class="b-avatar" data-shape="square">UI</span>
      <div class="b-avatar-group"><span class="b-avatar" data-size="sm">A</span><span class="b-avatar" data-size="sm">B</span><span class="b-avatar" data-size="sm">C</span></div>
    </div>`,
    codeHtml: `<span class="b-avatar" data-size="md" data-shape="circle">AB</span>`,
  },
  {
    id: "divider",
    name: "Divider",
    group: "data",
    description: "Horizontal or vertical visual separator with optional centered text.",
    tokens: ["--b-divider-color", "--b-divider-thickness", "--b-divider-gap"],
    attrs: ["data-orientation='horizontal|vertical'"],
    previewHtml: `<div style="display:flex;flex-direction:column;gap:0.75rem;">
      <hr class="b-divider" />
      <div class="b-divider">OR</div>
    </div>`,
    codeHtml: `<div class="b-divider">OR</div>`,
  },
  {
    id: "table",
    name: "Table",
    group: "data",
    description: "Responsive data table with sticky header, striped rows, hover highlight, and borders.",
    tokens: ["--b-table-cell-px", "--b-table-header-bg", "--b-table-stripe-bg", "--b-table-hover-bg"],
    attrs: ["data-striped", "data-hoverable", "data-bordered", "data-size='sm|md|lg'"],
    previewHtml: `<div class="b-table-wrap"><table class="b-table" data-striped data-hoverable data-size="sm">
      <thead><tr><th>Package</th><th>Layer</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td>@bestiary-ui/styles</td><td>bestiary.components</td><td><span class="b-badge" data-severity="success">1.0</span></td></tr>
        <tr><td>@bestiary-ui/styles-utils</td><td>bestiary.utilities</td><td><span class="b-badge" data-severity="info">Synced</span></td></tr>
      </tbody>
    </table></div>`,
    codeHtml: `<div class="b-table-wrap"><table class="b-table" data-striped data-hoverable>...</table></div>`,
  },
  {
    id: "skeleton",
    name: "Skeleton",
    group: "data",
    description: "Animated shimmer placeholder (text, rect, circle) respecting prefers-reduced-motion.",
    tokens: ["--b-skeleton-bg", "--b-skeleton-highlight", "--b-skeleton-radius"],
    attrs: ["data-shape='text|rect|circle'"],
    previewHtml: `<div class="docs-row" style="width:100%;">
      <span class="b-skeleton" data-shape="circle"></span>
      <div style="flex:1;display:flex;flex-direction:column;gap:0.4rem;">
        <span class="b-skeleton" data-shape="text" style="width:60%;"></span>
        <span class="b-skeleton" data-shape="text" style="width:90%;"></span>
      </div>
    </div>`,
    codeHtml: `<span class="b-skeleton" data-shape="circle"></span><span class="b-skeleton" data-shape="text"></span>`,
  },
  {
    id: "progress",
    name: "Progress",
    group: "data",
    description: "Linear progress bar with deterministic --b-progress-value and indeterminate animation.",
    tokens: ["--b-progress-bg", "--b-progress-height", "--b-progress-value"],
    attrs: ["data-severity", "data-size='sm|md|lg'", "data-indeterminate"],
    previewHtml: `<div style="display:flex;flex-direction:column;gap:0.75rem;">
      <div class="b-progress"><div class="b-progress-bar" style="--b-progress-value: 72%;"></div></div>
      <div class="b-progress" data-indeterminate data-size="sm"><div class="b-progress-bar"></div></div>
    </div>`,
    codeHtml: `<div class="b-progress"><div class="b-progress-bar" style="--b-progress-value: 72%;"></div></div>`,
  },
  {
    id: "spinner",
    name: "Spinner",
    group: "data",
    description: "Lightweight pure-CSS loading indicator with sizes and severities.",
    tokens: ["--b-spinner-size", "--b-spinner-thickness", "--b-spinner-track"],
    attrs: ["data-size='xs|sm|md|lg|xl'", "data-severity"],
    previewHtml: `<div class="docs-row">
      <span class="b-spinner" data-size="sm"></span>
      <span class="b-spinner" data-severity="primary"></span>
      <span class="b-spinner" data-size="lg" data-severity="info"></span>
    </div>`,
    codeHtml: `<span class="b-spinner" data-size="md" data-severity="primary"></span>`,
  },
  {
    id: "alert",
    name: "Alert",
    group: "data",
    description: "Contextual callout banner with soft, solid, and outline variants across 7 severities.",
    tokens: ["--b-alert-bg", "--b-alert-border", "--b-alert-radius", "--b-alert-pad"],
    attrs: ["data-variant='soft|solid|outline'", "data-severity"],
    playground: {
      target: "[data-pg-target]",
      variants: ["soft", "solid", "outline"],
      severities: ALL_SEVERITIES,
    },
    previewHtml: `<div class="b-alert" data-pg-target data-variant="soft" data-severity="primary">
      <div class="b-alert-title">Zero-Runtime CSS</div>
      <div class="b-alert-body">All variants and states compute natively via OKLCH color-mix().</div>
    </div>`,
    codeHtml: `<div class="b-alert" data-variant="soft" data-severity="info"><div class="b-alert-title">Title</div><div class="b-alert-body">Message</div></div>`,
  },
  {
    id: "kbd",
    name: "Kbd",
    group: "data",
    description: "Keyboard shortcut keycap styling with sm/md/lg sizes.",
    tokens: ["--b-kbd-bg", "--b-kbd-border", "--b-kbd-font-size"],
    attrs: ["data-size='sm|md|lg'"],
    previewHtml: `<div class="docs-row"><kbd class="b-kbd">⌘</kbd><kbd class="b-kbd">K</kbd><kbd class="b-kbd" data-size="sm">Esc</kbd></div>`,
    codeHtml: `<kbd class="b-kbd">⌘</kbd> <kbd class="b-kbd">K</kbd>`,
  },
  {
    id: "chip",
    name: "Chip",
    group: "data",
    description: "Removable tag/chip supporting variants, severities, raised shadow, and disabled state.",
    tokens: ["--b-chip-bg", "--b-chip-color", "--b-chip-radius"],
    attrs: ["data-variant", "data-severity", "data-size", "data-raised", "data-disabled"],
    previewHtml: `<div class="docs-row">
      <span class="b-chip">Emerald <button class="b-chip-remove" type="button" aria-label="Remove">×</button></span>
      <span class="b-chip" data-variant="solid" data-raised="true">Raised</span>
      <span class="b-chip" data-variant="outline" data-severity="info">Outline</span>
    </div>`,
    codeHtml: `<span class="b-chip" data-variant="soft">Tag <button class="b-chip-remove">×</button></span>`,
  },
  {
    id: "tree",
    name: "Tree",
    group: "data",
    description: "Hierarchical tree view with expand/collapse ARIA states and selection.",
    tokens: ["--b-tree-indent", "--b-tree-radius"],
    attrs: ["aria-expanded='true|false'", "aria-selected='true'", "data-disabled"],
    previewHtml: `<ul class="b-tree" role="tree">
      <li class="b-tree-item" aria-expanded="true">
        <div class="b-tree-row"><button class="b-tree-toggle" type="button">▸</button><span>src/</span></div>
        <ul class="b-tree-children">
          <li class="b-tree-item"><div class="b-tree-row" aria-selected="true">tokens.css</div></li>
          <li class="b-tree-item"><div class="b-tree-row">components/</div></li>
        </ul>
      </li>
    </ul>`,
    codeHtml: `<ul class="b-tree"><li class="b-tree-item" aria-expanded="true"><div class="b-tree-row">src/</div></li></ul>`,
  },
  {
    id: "timeline",
    name: "Timeline",
    group: "data",
    description: "Vertical or horizontal chronological event list with severity markers.",
    tokens: ["--b-timeline-gap", "--b-timeline-marker-size", "--b-timeline-line-color"],
    attrs: ["data-orientation='vertical|horizontal'", "data-severity"],
    previewHtml: `<ol class="b-timeline">
      <li class="b-timeline-item" data-severity="success"><span class="b-timeline-marker"></span><span class="b-timeline-connector"></span><div><strong>Tokens</strong> · OKLCH Emerald</div></li>
      <li class="b-timeline-item" data-severity="primary"><span class="b-timeline-marker"></span><div><strong>Release 1.0</strong> · 55 Components</div></li>
    </ol>`,
    codeHtml: `<ol class="b-timeline"><li class="b-timeline-item"><span class="b-timeline-marker"></span><div>Event</div></li></ol>`,
  },
  {
    id: "empty",
    name: "Empty & Result",
    group: "data",
    description: "Empty state and outcome result panels with icon badge, title, and actions.",
    tokens: ["--b-empty-pad", "--b-empty-gap"],
    attrs: ["data-severity"],
    previewHtml: `<div class="b-result" data-severity="primary" style="padding:1rem;">
      <div class="b-result-icon">✓</div>
      <div class="b-result-title">Workspace Ready</div>
      <div class="b-result-actions"><button class="b-btn" data-size="sm">Get Started</button></div>
    </div>`,
    codeHtml: `<div class="b-result" data-severity="success"><div class="b-result-icon">✓</div><div class="b-result-title">Done</div></div>`,
  },
  {
    id: "statistic",
    name: "Statistic & Descriptions",
    group: "data",
    description: "KPI metric block with trend indicator and responsive key-value descriptions grid.",
    tokens: ["--b-stat-gap", "--b-descriptions-gap"],
    attrs: ["data-severity"],
    previewHtml: `<div style="display:flex;flex-direction:column;gap:0.75rem;">
      <div class="b-stat"><span class="b-stat-label">Components</span><span class="b-stat-value">55</span><span class="b-stat-trend">+26 in v1.0</span></div>
      <dl class="b-descriptions"><div class="b-descriptions-item"><dt>Engine</dt><dd>LightningCSS</dd></div><div class="b-descriptions-item"><dt>Color</dt><dd>OKLCH</dd></div></dl>
    </div>`,
    codeHtml: `<div class="b-stat"><span class="b-stat-label">Total</span><span class="b-stat-value">55</span></div>`,
  },
  {
    id: "carousel",
    name: "Carousel",
    group: "data",
    description: "Zero-JS scroll-snap carousel track with dot indicators and navigation.",
    tokens: ["--b-carousel-radius", "--b-carousel-gap"],
    attrs: ["aria-current='true'"],
    previewHtml: `<div class="b-carousel">
      <div class="b-carousel-track">
        <div class="b-carousel-slide" style="padding:1.25rem;background:var(--b-bg-muted);text-align:center;">Slide 1 · CSS Scroll Snap</div>
        <div class="b-carousel-slide" style="padding:1.25rem;background:var(--b-bg-muted);text-align:center;">Slide 2 · Native Track</div>
      </div>
      <div class="b-carousel-nav"><div class="b-carousel-dots"><button aria-current="true" aria-label="Slide 1"></button><button aria-label="Slide 2"></button></div></div>
    </div>`,
    codeHtml: `<div class="b-carousel"><div class="b-carousel-track"><div class="b-carousel-slide">Slide 1</div></div></div>`,
  },
  {
    id: "image",
    name: "Image",
    group: "data",
    description: "Rounded image container with lightbox preview dialog and floating toolbar.",
    tokens: ["--b-image-radius"],
    attrs: ["open", "data-state='open'"],
    previewHtml: `<div class="b-image" style="width:100%;height:5.5rem;display:grid;place-items:center;color:var(--b-text-muted);font-size:var(--b-text-sm);">
      <span>16:9 Media Preview Container (.b-image)</span>
    </div>`,
    codeHtml: `<div class="b-image"><img src="..." alt="Preview" /></div>`,
  },
  {
    id: "meter",
    name: "Meter",
    group: "data",
    description: "Multi-segment capacity meter bar with legend and semantic severities.",
    tokens: ["--b-meter-height", "--b-meter-value"],
    attrs: ["data-severity"],
    previewHtml: `<div class="b-meter">
      <div class="b-meter-track">
        <div class="b-meter-segment" data-severity="primary" style="--b-meter-value: 45%;"></div>
        <div class="b-meter-segment" data-severity="info" style="--b-meter-value: 30%;"></div>
        <div class="b-meter-segment" data-severity="warning" style="--b-meter-value: 15%;"></div>
      </div>
      <ul class="b-meter-legend"><li>Core 45%</li><li>Media 30%</li><li>Overlays 15%</li></ul>
    </div>`,
    codeHtml: `<div class="b-meter"><div class="b-meter-track"><div class="b-meter-segment" style="--b-meter-value:45%"></div></div></div>`,
  },

  // ===================== NAVIGATION & LAYOUT (12) =====================
  {
    id: "tabs",
    name: "Tabs",
    group: "navigation",
    description: "Horizontal or vertical tabs in line, pills, and enclosed variants with 5 sizes.",
    tokens: ["--b-tabs-gap", "--b-tabs-accent", "--b-tab-px", "--b-tab-py"],
    attrs: ["data-variant='line|pills|enclosed'", "data-orientation", "data-size", "aria-selected='true'"],
    previewHtml: `<div class="b-tabs" data-variant="pills" id="demo-tabs">
      <div class="b-tab-list" role="tablist">
        <button class="b-tab" role="tab" aria-selected="true" data-tab="t1">Overview</button>
        <button class="b-tab" role="tab" aria-selected="false" data-tab="t2">Tokens</button>
        <button class="b-tab" role="tab" aria-selected="false" data-tab="t3">Cascade</button>
      </div>
      <div class="b-tab-panel" data-panel="t1">Line, pills, and enclosed variants out of the box.</div>
      <div class="b-tab-panel" data-panel="t2" hidden>2-level OKLCH tokens: Theme → Component.</div>
      <div class="b-tab-panel" data-panel="t3" hidden>6 deterministic @layer levels.</div>
    </div>`,
    codeHtml: `<div class="b-tabs" data-variant="pills"><div class="b-tab-list" role="tablist"><button class="b-tab" aria-selected="true">Tab 1</button></div></div>`,
  },
  {
    id: "accordion",
    name: "Accordion",
    group: "navigation",
    description: "Disclosure panel working natively with <details>/<summary> or data-state='open'.",
    tokens: ["--b-accordion-bg", "--b-accordion-border", "--b-accordion-radius"],
    attrs: ["open", "data-state='open'", "aria-expanded='true'"],
    previewHtml: `<div class="b-accordion">
      <details class="b-accordion-item" open>
        <summary class="b-accordion-trigger">Native &lt;details&gt; Accordion</summary>
        <div class="b-accordion-panel">Zero JavaScript required with native HTML disclosure.</div>
      </details>
      <details class="b-accordion-item">
        <summary class="b-accordion-trigger">Framework-ready ARIA states</summary>
        <div class="b-accordion-panel">Also supports data-state="open" and aria-expanded="true".</div>
      </details>
    </div>`,
    codeHtml: `<div class="b-accordion"><details class="b-accordion-item"><summary class="b-accordion-trigger">Title</summary><div class="b-accordion-panel">Body</div></details></div>`,
  },
  {
    id: "breadcrumb",
    name: "Breadcrumb",
    group: "navigation",
    description: "Hierarchical navigation trail with automatic CSS slash separators.",
    tokens: ["--b-breadcrumb-gap", "--b-breadcrumb-color", "--b-breadcrumb-current-color"],
    attrs: ["aria-current='page'"],
    previewHtml: `<nav aria-label="Breadcrumb"><ol class="b-breadcrumb">
      <li class="b-breadcrumb-item"><a href="#getting-started">Bestiary</a></li>
      <li class="b-breadcrumb-item"><a href="#section-navigation">Navigation</a></li>
      <li class="b-breadcrumb-item" aria-current="page">Breadcrumb</li>
    </ol></nav>`,
    codeHtml: `<ol class="b-breadcrumb"><li class="b-breadcrumb-item"><a href="/">Home</a></li><li class="b-breadcrumb-item" aria-current="page">Docs</li></ol>`,
  },
  {
    id: "pagination",
    name: "Pagination",
    group: "navigation",
    description: "Page navigation buttons with active page highlight and sm/md/lg sizes.",
    tokens: ["--b-pagination-gap", "--b-pagination-item-size", "--b-pagination-radius"],
    attrs: ["data-size='sm|md|lg'", "aria-current='page'", "disabled"],
    previewHtml: `<nav aria-label="Pagination"><ul class="b-pagination" data-size="sm">
      <li><button class="b-pagination-item" disabled>Prev</button></li>
      <li><button class="b-pagination-item" aria-current="page">1</button></li>
      <li><button class="b-pagination-item">2</button></li>
      <li><button class="b-pagination-item">3</button></li>
      <li><button class="b-pagination-item">Next</button></li>
    </ul></nav>`,
    codeHtml: `<ul class="b-pagination"><li><button class="b-pagination-item" aria-current="page">1</button></li></ul>`,
  },
  {
    id: "stepper",
    name: "Stepper",
    group: "navigation",
    description: "Multi-step workflow indicator with pending, active, complete, and error statuses.",
    tokens: ["--b-step-size", "--b-step-gap"],
    attrs: ["data-status='pending|active|complete|error'", "data-orientation", "data-size", "data-disabled"],
    previewHtml: `<ol class="b-stepper" data-size="sm">
      <li class="b-step" data-status="complete"><span class="b-step-indicator">✓</span><span>Tokens</span><span class="b-step-connector"></span></li>
      <li class="b-step" data-status="active"><span class="b-step-indicator">2</span><span>Styles</span><span class="b-step-connector"></span></li>
      <li class="b-step" data-status="pending"><span class="b-step-indicator">3</span><span>Ship</span></li>
    </ol>`,
    codeHtml: `<ol class="b-stepper"><li class="b-step" data-status="active"><span class="b-step-indicator">1</span><span>Step</span></li></ol>`,
  },
  {
    id: "nav-menu",
    name: "NavMenu (Menubar & Sidebar)",
    group: "navigation",
    description: "Horizontal menubar and vertical sidebar navigation (used by this docs portal itself).",
    tokens: ["--b-menubar-bg", "--b-nav-item-px", "--b-nav-item-radius"],
    attrs: ["aria-current='page'", "data-state='active'"],
    previewHtml: `<ul class="b-menubar">
      <li><a class="b-nav-item" href="#getting-started" aria-current="page">Home</a></li>
      <li><a class="b-nav-item" href="#token-studio">Studio</a></li>
      <li><a class="b-nav-item" href="#composition">Composition</a></li>
    </ul>`,
    codeHtml: `<ul class="b-menubar"><li><a class="b-nav-item" aria-current="page">Home</a></li></ul>`,
  },
  {
    id: "command",
    name: "Command Palette",
    group: "navigation",
    description: "Spotlight-style command menu with grouped items and keyboard shortcuts.",
    tokens: ["--b-command-bg", "--b-command-radius", "--b-command-shadow"],
    attrs: ["data-label", "data-highlighted", "aria-selected='true'"],
    previewHtml: `<div class="b-command">
      <input class="b-command-input" placeholder="Type a command..." aria-label="Command search" />
      <div class="b-command-list">
        <div class="b-command-group" data-label="Themes">
          <button class="b-command-item" data-highlighted>Toggle Dark Mode <span class="b-command-shortcut">⌘D</span></button>
          <button class="b-command-item">Reset Tokens <span class="b-command-shortcut">⌘R</span></button>
        </div>
      </div>
    </div>`,
    codeHtml: `<div class="b-command"><input class="b-command-input" /><div class="b-command-list"><button class="b-command-item">Run</button></div></div>`,
  },
  {
    id: "splitter",
    name: "Splitter",
    group: "navigation",
    description: "Resizable multi-pane split layout with horizontal/vertical handle.",
    tokens: ["--b-splitter-border", "--b-splitter-handle-size"],
    attrs: ["data-orientation='horizontal|vertical'", "data-state='active'"],
    previewHtml: `<div class="b-splitter" style="min-height:6rem;">
      <div class="b-splitter-pane"><strong>Pane A</strong></div>
      <div class="b-splitter-handle" role="separator" tabindex="0"></div>
      <div class="b-splitter-pane"><strong>Pane B</strong></div>
    </div>`,
    codeHtml: `<div class="b-splitter"><div class="b-splitter-pane">A</div><div class="b-splitter-handle"></div><div class="b-splitter-pane">B</div></div>`,
  },
  {
    id: "toolbar",
    name: "Toolbar",
    group: "navigation",
    description: "Action bar with logical groups, vertical separators, and sizes.",
    tokens: ["--b-toolbar-bg", "--b-toolbar-pad", "--b-toolbar-radius"],
    attrs: ["data-size='xs|sm|md|lg|xl'"],
    previewHtml: `<div class="b-toolbar" data-size="sm">
      <div class="b-toolbar-group"><button class="b-btn" data-size="xs" data-variant="ghost">Bold</button><button class="b-btn" data-size="xs" data-variant="ghost">Italic</button></div>
      <hr class="b-toolbar-separator" />
      <div class="b-toolbar-group"><button class="b-btn" data-size="xs">Publish</button></div>
    </div>`,
    codeHtml: `<div class="b-toolbar"><div class="b-toolbar-group"><button class="b-btn">Save</button></div></div>`,
  },
  {
    id: "transfer",
    name: "Transfer",
    group: "navigation",
    description: "Dual-list item transfer widget with action buttons.",
    tokens: ["--b-transfer-gap"],
    attrs: ["data-disabled"],
    previewHtml: `<div class="b-transfer">
      <ul class="b-transfer-list" style="min-height:7rem;"><li class="b-option">Button</li><li class="b-option" aria-selected="true">Modal</li></ul>
      <div class="b-transfer-actions"><button class="b-btn" data-size="xs" data-variant="outline">→</button><button class="b-btn" data-size="xs" data-variant="outline">←</button></div>
      <ul class="b-transfer-list" style="min-height:7rem;"><li class="b-option">Stepper</li></ul>
    </div>`,
    codeHtml: `<div class="b-transfer"><ul class="b-transfer-list"></ul><div class="b-transfer-actions"></div><ul class="b-transfer-list"></ul></div>`,
  },
  {
    id: "scroll-area",
    name: "ScrollArea",
    group: "navigation",
    description: "Modern thin scrollbar container using scrollbar-width: thin & ::-webkit-scrollbar.",
    tokens: ["--b-scrollbar-thumb", "--b-scrollbar-track", "--b-scrollbar-size"],
    attrs: [".b-scroll-area"],
    previewHtml: `<div class="b-scroll-area" style="max-height:5.5rem;padding:0.5rem;border:1px solid var(--b-border-default);border-radius:var(--b-radius-sm);font-size:var(--b-text-xs);">
      Scrollable content line 1<br/>Scrollable content line 2<br/>Scrollable content line 3<br/>Scrollable content line 4<br/>Scrollable content line 5<br/>Scrollable content line 6
    </div>`,
    codeHtml: `<div class="b-scroll-area" style="max-height: 12rem;">...</div>`,
  },
  {
    id: "speed-dial",
    name: "SpeedDial",
    group: "navigation",
    description: "Floating action trigger expanding directional sub-actions.",
    tokens: ["--b-speed-dial-gap"],
    attrs: ["data-direction='up|down|left|right'", "data-state='open'", "data-raised"],
    previewHtml: `<div class="docs-row" style="padding:0.5rem;">
      <div class="b-speed-dial" data-direction="right" data-raised="true" id="demo-speed-dial">
        <button class="b-btn b-speed-dial-trigger" type="button" id="speed-dial-btn">+</button>
        <div class="b-speed-dial-actions">
          <button class="b-btn" data-size="sm" data-rounded="full">A</button>
          <button class="b-btn" data-size="sm" data-rounded="full" data-severity="info">B</button>
        </div>
      </div>
    </div>`,
    codeHtml: `<div class="b-speed-dial" data-direction="up" data-state="open"><button class="b-btn b-speed-dial-trigger">+</button></div>`,
  },

  // ===================== OVERLAYS & FEEDBACK (6) =====================
  {
    id: "modal",
    name: "Modal",
    group: "overlays",
    description: "Native <dialog> modal with ::backdrop blur and @starting-style entry animation.",
    tokens: ["--b-modal-bg", "--b-modal-width", "--b-modal-radius", "--b-modal-shadow"],
    attrs: ["open", "data-size='sm|md|lg|xl|full'"],
    previewHtml: `<button class="b-btn" id="open-modal">Open Native &lt;dialog&gt; Modal</button>`,
    codeHtml: `<dialog class="b-modal"><div class="b-modal-header">Title</div><div class="b-modal-body">Body</div><div class="b-modal-footer">...</div></dialog>`,
  },
  {
    id: "drawer",
    name: "Drawer",
    group: "overlays",
    description: "Slide-over <dialog> drawer supporting left, right, top, and bottom edges.",
    tokens: ["--b-drawer-bg", "--b-drawer-size", "--b-drawer-shadow"],
    attrs: ["open", "data-side='left|right|top|bottom'", "data-size='sm|md|lg'"],
    previewHtml: `<div class="docs-row">
      <button class="b-btn" data-variant="outline" id="open-drawer-right">Drawer (Right)</button>
      <button class="b-btn" data-variant="outline" id="open-drawer-left">Drawer (Left)</button>
    </div>`,
    codeHtml: `<dialog class="b-drawer" data-side="right"><div class="b-drawer-header">Drawer</div><div class="b-drawer-body">...</div></dialog>`,
  },
  {
    id: "dropdown",
    name: "Dropdown Menu",
    group: "overlays",
    description: "Popover-based menu with items, separators, and danger severity.",
    tokens: ["--b-menu-bg", "--b-menu-min-width", "--b-menu-radius"],
    attrs: ["popover", ":popover-open", "data-severity='danger'"],
    previewHtml: `<button class="b-btn" data-variant="soft" popovertarget="demo-menu">Open Dropdown Menu</button>`,
    codeHtml: `<div class="b-menu" popover><button class="b-menu-item">Edit</button><hr class="b-menu-separator" /><button class="b-menu-item" data-severity="danger">Delete</button></div>`,
  },
  {
    id: "popover",
    name: "Popover",
    group: "overlays",
    description: "Top-layer popover surface with light-dismiss and @starting-style animation.",
    tokens: ["--b-popover-bg", "--b-popover-radius", "--b-popover-shadow", "--b-popover-pad"],
    attrs: ["popover", ":popover-open", "data-state='open'"],
    previewHtml: `<button class="b-btn" data-variant="soft" popovertarget="demo-popover">Open Popover</button>`,
    codeHtml: `<div class="b-popover" popover>Popover content</div>`,
  },
  {
    id: "tooltip",
    name: "Tooltip",
    group: "overlays",
    description: "High-contrast floating tooltip using contrast tokens and Popover API.",
    tokens: ["--b-tooltip-bg", "--b-tooltip-color", "--b-tooltip-radius"],
    attrs: ["popover='auto'", ":popover-open", "data-state='open'"],
    previewHtml: `<button class="b-btn" data-variant="ghost" popovertarget="demo-tooltip">Show Tooltip</button>`,
    codeHtml: `<div class="b-tooltip" popover="auto">Helpful hint</div>`,
  },
  {
    id: "toast",
    name: "Toast",
    group: "overlays",
    description: "Corner toast viewport and severity-accented notification cards with @starting-style.",
    tokens: ["--b-toast-bg", "--b-toast-radius", "--b-toast-offset"],
    attrs: ["data-position", "data-severity"],
    previewHtml: `<button class="b-btn" data-severity="primary" id="spawn-toast">Spawn Live Toast</button>`,
    codeHtml: `<div class="b-toast-viewport" data-position="bottom-right"><div class="b-toast" data-severity="success"><div class="b-toast-title">Saved</div></div></div>`,
  },
];
