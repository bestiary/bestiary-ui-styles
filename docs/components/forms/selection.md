# Selection & Sliders

Covers **`checkbox`**, **`radio`**, **`switch`**, **`select`** & **`listbox`**, **`combobox`**, **`slider`**, and **`rating`**.

<ThemeBar />

## Checkbox, Radio, Switch & Rating

<DemoBox
  title="Boolean & Rating Controls"
  code='<input type="checkbox" class="b-checkbox" checked />
<input type="radio" name="r" class="b-radio" checked />
<input type="checkbox" role="switch" class="b-switch" checked />
<div class="b-rating">
  <button class="b-rating-item" data-filled="true">★</button>
  <button class="b-rating-item" data-half="true">★</button>
  <button class="b-rating-item">★</button>
</div>'
>
  <div class="vp-demo-col">
    <div class="vp-demo-row">
      <label class="vp-demo-row" style="gap:0.4rem;"><input type="checkbox" class="b-checkbox" checked /> Checked</label>
      <label class="vp-demo-row" style="gap:0.4rem;"><input type="radio" name="doc-r" class="b-radio" checked /> Option A</label>
      <label class="vp-demo-row" style="gap:0.4rem;"><input type="radio" name="doc-r" class="b-radio" /> Option B</label>
      <label class="vp-demo-row" style="gap:0.4rem;"><input type="checkbox" role="switch" class="b-switch" checked /> Switch</label>
    </div>
    <div class="b-rating" aria-label="Rating">
      <button class="b-rating-item" data-filled="true">★</button>
      <button class="b-rating-item" data-filled="true">★</button>
      <button class="b-rating-item" data-filled="true">★</button>
      <button class="b-rating-item" data-half="true">★</button>
      <button class="b-rating-item">★</button>
    </div>
  </div>
</DemoBox>

## Select, Listbox, Combobox & Slider

<DemoBox
  title="Select, Combobox & Slider"
  code='<select class="b-select"><option>Vanilla HTML</option><option>Vue 3</option></select>
<div class="b-combobox">
  <div class="b-combobox-chips"><span class="b-chip">OKLCH</span></div>
  <input class="b-combobox-input" placeholder="Add tag..." />
</div>
<input type="range" class="b-slider" value="65" />'
>
  <div class="vp-demo-col">
    <select class="b-select" aria-label="Framework"><option>Vanilla HTML</option><option>Vue 3</option><option>React</option></select>
    <div class="b-combobox">
      <div class="b-combobox-chips">
        <span class="b-chip">OKLCH <button class="b-chip-remove" type="button">×</button></span>
        <span class="b-chip" data-severity="info">@layer <button class="b-chip-remove" type="button">×</button></span>
      </div>
      <input class="b-combobox-input" placeholder="Add tag..." aria-label="Tags" />
    </div>
    <input type="range" class="b-slider" min="0" max="100" value="65" aria-label="Range" />
  </div>
</DemoBox>

<StackCode
  html='<input type="checkbox" role="switch" class="b-switch" data-severity="primary" checked />'
  vue='<input type="checkbox" role="switch" :class="BESTIARY_CLASSES.switch" v-model="enabled" />'
  react='<input type="checkbox" role="switch" className={BESTIARY_CLASSES.switch} checked={enabled} onChange={toggle} />'
/>

## API & Tokens

| Component | Classes | Key Attributes | Component Tokens |
|---|---|---|---|
| **Checkbox** | `.b-checkbox` | `data-severity`, `data-size`, `:indeterminate`, `aria-invalid` | `--b-checkbox-size`, `--b-checkbox-radius`, `--b-checkbox-border` |
| **Radio** | `.b-radio`, `.b-radio-group` | `data-severity`, `data-size`, `data-orientation` | `--b-radio-size`, `--b-radio-border` |
| **Switch** | `.b-switch` | `role="switch"`, `aria-checked`, `data-severity`, `data-size`, `aria-invalid` | `--b-switch-width`, `--b-switch-height`, `--b-switch-thumb` |
| **Select / Listbox** | `.b-select`, `.b-listbox`, `.b-option` | `data-variant`, `data-size`, `data-fluid`, `aria-selected`, `data-highlighted` | `--b-select-height`, `--b-listbox-bg`, `--b-option-radius` |
| **Combobox** | `.b-combobox`, `.b-combobox-chips`, `.b-combobox-input` | `data-variant`, `data-size`, `data-fluid`, `data-loading` | `--b-combobox-bg`, `--b-combobox-min-height` |
| **Slider** | `.b-slider` | `data-severity`, `data-size`, `aria-invalid` | `--b-slider-track-height`, `--b-slider-thumb-size` |
| **Rating** | `.b-rating`, `.b-rating-item` | `data-filled`, `data-half`, `data-severity`, `data-size` | `--b-rating-size`, `--b-rating-empty` |
