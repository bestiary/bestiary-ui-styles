<script setup lang="ts">
import { ref } from "vue";
const speedOpen = ref(false);
</script>

# Dropdown, Popover, Tooltip, Toast & SpeedDial

Covers **`dropdown`** (`.b-menu`), **`popover`**, **`tooltip`**, **`toast`**, and **`speed-dial`**.

<ThemeBar />

## Popover API Overlays & SpeedDial

<DemoBox
  title="Dropdown, Popover, Tooltip & SpeedDial"
  code='<button class="b-btn" popovertarget="doc-menu">Open Menu</button>
<div class="b-menu" id="doc-menu" popover>
  <button class="b-menu-item">Duplicate</button>
  <hr class="b-menu-separator" />
  <button class="b-menu-item" data-severity="danger">Delete</button>
</div>'
>
  <div class="vp-demo-row">
    <button class="b-btn" data-variant="soft" popovertarget="doc-menu" type="button">Dropdown Menu</button>
    <button class="b-btn" data-variant="soft" popovertarget="doc-pop" type="button">Popover</button>
    <button class="b-btn" data-variant="ghost" popovertarget="doc-tip" type="button">Tooltip</button>

    <div class="b-speed-dial" data-direction="right" :data-state="speedOpen ? 'open' : 'closed'" data-raised="true">
      <button class="b-btn b-speed-dial-trigger" type="button" @click="speedOpen = !speedOpen">+</button>
      <div class="b-speed-dial-actions">
        <button class="b-btn" data-size="sm" data-rounded="full">A</button>
        <button class="b-btn" data-size="sm" data-rounded="full" data-severity="info">B</button>
      </div>
    </div>
  </div>

  <div class="b-menu" id="doc-menu" popover>
    <button class="b-menu-item">Duplicate</button>
    <button class="b-menu-item">Archive</button>
    <hr class="b-menu-separator" />
    <button class="b-menu-item" data-severity="danger">Delete</button>
  </div>

  <div class="b-popover" id="doc-pop" popover>
    <strong>Native Popover</strong>
    <p style="margin-top:0.25rem;font-size:var(--b-text-sm);color:var(--b-text-muted);">Light-dismissable top-layer surface via <code>:popover-open</code>.</p>
  </div>

  <div class="b-tooltip" id="doc-tip" popover="auto">Contrast-token tooltip</div>
</DemoBox>

## Toast Preview

<DemoBox
  title="Toast Notification Cards"
  code='<div class="b-toast-viewport" data-position="bottom-right">
  <div class="b-toast" data-severity="success">
    <div class="b-toast-title">Published</div>
    <div class="b-toast-body">All 69 CSS entry points compiled with zero warnings.</div>
  </div>
</div>'
>
  <div class="vp-demo-col" style="max-width:24rem;">
    <div class="b-toast" data-severity="primary">
      <div class="b-toast-title">Build Succeeded</div>
      <div class="b-toast-body">All 69 CSS entry points compiled cleanly.</div>
    </div>
    <div class="b-toast" data-severity="danger">
      <div class="b-toast-title">Validation Warning</div>
      <div class="b-toast-body">Check invalid form fields before submitting.</div>
    </div>
  </div>
</DemoBox>

<StackCode
  html='<div class="b-popover" popover>Popover content</div>'
  vue='<div :class="BESTIARY_CLASSES.popover" popover>Popover content</div>'
  react='<div className={BESTIARY_CLASSES.popover} popover="auto">Popover content</div>'
/>

## API & Tokens

| Component | Classes | Key Attributes | Component Tokens |
|---|---|---|---|
| **Dropdown** | `.b-menu`, `.b-menu-item`, `.b-menu-separator` | `popover`, `:popover-open`, `data-severity="danger"` | `--b-menu-bg`, `--b-menu-min-width`, `--b-menu-radius` |
| **Popover** | `.b-popover` | `popover`, `:popover-open`, `data-state="open"` | `--b-popover-bg`, `--b-popover-pad`, `--b-popover-shadow` |
| **Tooltip** | `.b-tooltip` | `popover="auto"`, `:popover-open`, `data-state="open"` | `--b-tooltip-bg`, `--b-tooltip-color` |
| **Toast** | `.b-toast-viewport`, `.b-toast`, `.b-toast-title`, `.b-toast-body` | `data-position`, `data-severity` | `--b-toast-bg`, `--b-toast-offset`, `--b-toast-radius` |
| **SpeedDial** | `.b-speed-dial`, `.b-speed-dial-trigger`, `.b-speed-dial-actions` | `data-direction="up\|down\|left\|right"`, `data-state="open"`, `data-raised` | `--b-speed-dial-gap` |
