# Badges, Chips & Avatars

Covers **`badge`**, **`chip`**, **`avatar`** (`.b-avatar`, `.b-avatar-wrap`, `.b-avatar-group`), and **`kbd`**.

<ThemeBar />

## Badge Playground

<DemoBox
  title="Interactive Badge"
  :variants="['soft', 'solid', 'outline']"
  :severities="['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'contrast']"
  :sizes="['xs', 'sm', 'md', 'lg']"
  default-variant="soft"
  code='<span class="b-badge" data-variant="soft" data-severity="primary">Emerald</span>'
>
  <template #default="{ attrs }">
    <div class="vp-demo-row">
      <span class="b-badge" v-bind="attrs">Status Badge</span>
      <span class="b-badge" data-dot data-severity="danger" aria-label="Alert"></span>
    </div>
  </template>
</DemoBox>

## Chip, Avatar & Kbd

<DemoBox
  title="Chip, Avatar & Kbd"
  code='<span class="b-chip">OKLCH <button class="b-chip-remove">×</button></span>
<span class="b-avatar-wrap">
  <span class="b-avatar">JD</span>
  <span class="b-badge" data-dot data-severity="success"></span>
</span>
<kbd class="b-kbd">⌘</kbd> <kbd class="b-kbd">K</kbd>'
>
  <div class="vp-demo-row">
    <span class="b-chip">OKLCH <button class="b-chip-remove" type="button" aria-label="Remove">×</button></span>
    <span class="b-chip" data-variant="solid" data-raised="true">Raised</span>
    <span class="b-avatar-wrap">
      <span class="b-avatar">JD</span>
      <span class="b-badge" data-dot data-severity="success" aria-label="Online"></span>
    </span>
    <div class="b-avatar-group">
      <span class="b-avatar" data-size="sm">A</span>
      <span class="b-avatar" data-size="sm">B</span>
      <span class="b-avatar" data-size="sm" data-shape="square">C</span>
    </div>
    <span><kbd class="b-kbd">⌘</kbd> <kbd class="b-kbd">K</kbd></span>
  </div>
</DemoBox>

<StackCode
  html='<span class="b-chip" data-variant="soft" data-severity="primary">Tag</span>'
  vue='<span :class="BESTIARY_CLASSES.chip" data-variant="soft">Tag</span>'
  react='<span className={BESTIARY_CLASSES.chip} data-variant="soft">Tag</span>'
/>

## API & Tokens

| Component | Classes | Key Attributes | Component Tokens |
|---|---|---|---|
| **Badge** | `.b-badge` | `data-variant`, `data-severity`, `data-size`, `data-dot` | `--b-badge-bg`, `--b-badge-color`, `--b-badge-radius` |
| **Chip** | `.b-chip`, `.b-chip-remove` | `data-variant`, `data-severity`, `data-size`, `data-raised`, `data-disabled` | `--b-chip-bg`, `--b-chip-color`, `--b-chip-radius` |
| **Avatar** | `.b-avatar`, `.b-avatar-wrap`, `.b-avatar-group` | `data-size`, `data-shape="circle\|square"` | `--b-avatar-size`, `--b-avatar-bg`, `--b-avatar-radius` |
| **Kbd** | `.b-kbd` | `data-size="sm\|md\|lg"` | `--b-kbd-bg`, `--b-kbd-border`, `--b-kbd-font-size` |
