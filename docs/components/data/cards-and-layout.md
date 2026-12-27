# Cards & Layout

Covers **`card`**, **`divider`**, **`scroll-area`**, **`splitter`**, and **`toolbar`**.

<ThemeBar />

## Card Playground

<DemoBox
  title="Interactive Card"
  :variants="['elevated', 'outlined', 'filled']"
  :sizes="['xs', 'sm', 'md', 'lg', 'xl']"
  :toggles="['raised', 'loading', 'fluid']"
  default-variant="elevated"
  code='<div class="b-card" data-variant="elevated">
  <div class="b-card-header"><strong>Card Title</strong><span class="b-badge">v1.0</span></div>
  <div class="b-card-body">Surface content built on OKLCH tokens.</div>
  <div class="b-card-footer"><button class="b-btn" data-size="xs">Save</button></div>
</div>'
>
  <template #default="{ attrs }">
    <div class="b-card" v-bind="attrs">
      <div class="b-card-header"><strong>Card Title</strong><span class="b-badge" data-variant="soft">v1.0</span></div>
      <div class="b-card-body">Surface content built on 2-level OKLCH tokens.</div>
      <div class="b-card-footer"><button class="b-btn" data-size="xs" data-variant="outline">Cancel</button><button class="b-btn" data-size="xs">Save</button></div>
    </div>
  </template>
</DemoBox>

## Divider, Toolbar, Splitter & ScrollArea

<DemoBox
  title="Layout Primitives"
  code='<div class="b-toolbar">
  <div class="b-toolbar-group"><button class="b-btn" data-size="xs" data-variant="ghost">Bold</button></div>
  <hr class="b-toolbar-separator" />
  <div class="b-toolbar-group"><button class="b-btn" data-size="xs">Publish</button></div>
</div>
<div class="b-divider">Section</div>
<div class="b-splitter">
  <div class="b-splitter-pane b-scroll-area">Pane A</div>
  <div class="b-splitter-handle"></div>
  <div class="b-splitter-pane">Pane B</div>
</div>'
>
  <div class="vp-demo-col">
    <div class="b-toolbar" data-size="sm">
      <div class="b-toolbar-group"><button class="b-btn" data-size="xs" data-variant="ghost">Bold</button><button class="b-btn" data-size="xs" data-variant="ghost">Italic</button></div>
      <hr class="b-toolbar-separator" />
      <div class="b-toolbar-group"><button class="b-btn" data-size="xs">Publish</button></div>
    </div>
    <div class="b-divider">Splitter &amp; ScrollArea</div>
    <div class="b-splitter" style="min-height:6rem;">
      <div class="b-splitter-pane b-scroll-area" style="max-height:6rem;"><strong>Pane A</strong><br/>Line 1<br/>Line 2<br/>Line 3<br/>Line 4</div>
      <div class="b-splitter-handle" role="separator" tabindex="0"></div>
      <div class="b-splitter-pane"><strong>Pane B</strong></div>
    </div>
  </div>
</DemoBox>

<StackCode
  html='<div class="b-card" data-variant="outlined" data-raised="true"><div class="b-card-body">Content</div></div>'
  vue='<div :class="BESTIARY_CLASSES.card" data-variant="outlined"><div :class="BESTIARY_CLASSES.cardBody">Content</div></div>'
  react='<div className={BESTIARY_CLASSES.card} data-variant="outlined"><div className={BESTIARY_CLASSES.cardBody}>Content</div></div>'
/>

## API & Tokens

| Component | Classes | Key Attributes | Component Tokens |
|---|---|---|---|
| **Card** | `.b-card`, `.b-card-header`, `.b-card-body`, `.b-card-footer` | `data-variant`, `data-size`, `data-raised`, `data-loading`, `data-interactive`, `data-fluid` | `--b-card-bg`, `--b-card-pad-x`, `--b-card-radius`, `--b-card-shadow` |
| **Divider** | `.b-divider` | `data-orientation="horizontal\|vertical"` | `--b-divider-color`, `--b-divider-thickness` |
| **Toolbar** | `.b-toolbar`, `.b-toolbar-group`, `.b-toolbar-separator` | `data-size` | `--b-toolbar-bg`, `--b-toolbar-pad` |
| **Splitter** | `.b-splitter`, `.b-splitter-pane`, `.b-splitter-handle` | `data-orientation`, `data-state="active"` | `--b-splitter-handle-size` |
| **ScrollArea** | `.b-scroll-area` | — | `--b-scrollbar-thumb`, `--b-scrollbar-size` |
