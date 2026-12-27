# Buttons & Segmented

Covers **`button`** (`.b-btn`), **`button-group`** (`.b-btn-group`), and **`segmented`** (`.b-segmented`, `.b-segmented-item`).

<ThemeBar />

## Button Playground

<DemoBox
  title="Interactive Button"
  :variants="['solid', 'soft', 'outline', 'ghost', 'link']"
  :severities="['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'contrast']"
  :sizes="['xs', 'sm', 'md', 'lg', 'xl']"
  :toggles="['disabled', 'fluid', 'raised', 'loading']"
  code='<button class="b-btn" data-variant="solid" data-severity="primary" data-size="md">Action</button>'
>
  <template #default="{ attrs }">
    <div class="vp-demo-row">
      <button class="b-btn" v-bind="attrs">Action Button</button>
    </div>
  </template>
</DemoBox>

## Button Group & Segmented

<DemoBox
  title="ButtonGroup & Segmented"
  code='<div class="b-btn-group" data-size="sm">
  <button class="b-btn" data-variant="outline">Day</button>
  <button class="b-btn" data-variant="solid">Week</button>
  <button class="b-btn" data-variant="outline">Month</button>
</div>
<div class="b-segmented" role="group">
  <button class="b-segmented-item" aria-pressed="true">Grid</button>
  <button class="b-segmented-item" aria-pressed="false">List</button>
</div>'
>
  <div class="vp-demo-row">
    <div class="b-btn-group" data-size="sm">
      <button class="b-btn" data-variant="outline">Day</button>
      <button class="b-btn" data-variant="solid">Week</button>
      <button class="b-btn" data-variant="outline">Month</button>
    </div>
    <div class="b-segmented" role="group">
      <button class="b-segmented-item" aria-pressed="true">Grid</button>
      <button class="b-segmented-item" aria-pressed="false">List</button>
      <button class="b-segmented-item" aria-pressed="false">Board</button>
    </div>
  </div>
</DemoBox>

## Usage Examples

<StackCode
  html='<button class="b-btn" data-variant="solid" data-severity="primary" data-raised="true">Save</button>'
  vue='<button :class="BESTIARY_CLASSES.button" :data-variant="variant" :data-severity="severity" :data-loading="loading">Save</button>'
  react='<button className={BESTIARY_CLASSES.button} data-variant={variant} data-severity={severity} data-raised="true">Save</button>'
/>

## API & Tokens

| Component | Classes | Key Attributes | Component Tokens |
|---|---|---|---|
| **Button** | `.b-btn` | `data-variant`, `data-severity`, `data-size`, `data-fluid`, `data-raised`, `data-loading`, `data-icon-only`, `data-rounded="full"` | `--b-btn-bg`, `--b-btn-color`, `--b-btn-border`, `--b-btn-radius`, `--b-btn-height`, `--b-btn-px` |
| **ButtonGroup** | `.b-btn-group` | `data-orientation="horizontal\|vertical"`, `data-size`, `data-fluid` | inherits `--b-btn-*` |
| **Segmented** | `.b-segmented`, `.b-segmented-item` | `aria-pressed="true"`, `aria-checked="true"`, `data-size`, `data-fluid` | `--b-segmented-bg`, `--b-segmented-height`, `--b-segmented-radius` |
