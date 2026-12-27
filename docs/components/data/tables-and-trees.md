# Tables, Trees & Stats

Covers **`table`**, **`tree`**, **`transfer`**, and **`statistic`** (`.b-stat`, `.b-descriptions`).

<ThemeBar />

## Table & Statistic

<DemoBox
  title="Data Table, Statistic & Descriptions"
  code='<div class="b-table-wrap">
  <table class="b-table" data-striped data-hoverable>
    <thead><tr><th>Package</th><th>Layer</th><th>Status</th></tr></thead>
    <tbody><tr><td>@bestiary-ui/styles</td><td>bestiary.components</td><td><span class="b-badge" data-severity="success">1.0</span></td></tr></tbody>
  </table>
</div>'
>
  <div class="vp-demo-col">
    <div class="vp-demo-row" style="gap:2rem;">
      <div class="b-stat"><span class="b-stat-label">Components</span><span class="b-stat-value">55</span><span class="b-stat-trend">+26 in v1.0</span></div>
      <dl class="b-descriptions" style="flex:1;"><div class="b-descriptions-item"><dt>Engine</dt><dd>LightningCSS</dd></div><div class="b-descriptions-item"><dt>Color Space</dt><dd>OKLCH</dd></div></dl>
    </div>
    <div class="b-table-wrap">
      <table class="b-table" data-striped data-hoverable data-size="sm">
        <thead><tr><th>Package</th><th>Layer</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td>@bestiary-ui/styles</td><td>bestiary.components</td><td><span class="b-badge" data-severity="success">1.0.0</span></td></tr>
          <tr><td>@bestiary-ui/styles-utils</td><td>bestiary.utilities</td><td><span class="b-badge" data-severity="info">Synced</span></td></tr>
        </tbody>
      </table>
    </div>
  </div>
</DemoBox>

## Tree & Transfer

<DemoBox
  title="Tree & Dual-List Transfer"
  code='<ul class="b-tree" role="tree">
  <li class="b-tree-item" aria-expanded="true">
    <div class="b-tree-row"><button class="b-tree-toggle">▸</button><span>src/</span></div>
    <ul class="b-tree-children"><li class="b-tree-item"><div class="b-tree-row" aria-selected="true">tokens.css</div></li></ul>
  </li>
</ul>'
>
  <div class="vp-demo-col">
    <ul class="b-tree" role="tree">
      <li class="b-tree-item" aria-expanded="true">
        <div class="b-tree-row"><button class="b-tree-toggle" type="button">▸</button><span>src/</span></div>
        <ul class="b-tree-children">
          <li class="b-tree-item"><div class="b-tree-row" aria-selected="true">tokens.css</div></li>
          <li class="b-tree-item"><div class="b-tree-row">components/</div></li>
        </ul>
      </li>
    </ul>
    <div class="b-transfer">
      <ul class="b-transfer-list" style="min-height:6rem;"><li class="b-option">Button</li><li class="b-option" aria-selected="true">Modal</li></ul>
      <div class="b-transfer-actions"><button class="b-btn" data-size="xs" data-variant="outline">→</button><button class="b-btn" data-size="xs" data-variant="outline">←</button></div>
      <ul class="b-transfer-list" style="min-height:6rem;"><li class="b-option">Stepper</li></ul>
    </div>
  </div>
</DemoBox>

<StackCode
  html='<div class="b-table-wrap"><table class="b-table" data-striped data-hoverable>...</table></div>'
  vue='<div :class="BESTIARY_CLASSES.tableWrap"><table :class="BESTIARY_CLASSES.table" data-striped data-hoverable>...</table></div>'
  react='<div className={BESTIARY_CLASSES.tableWrap}><table className={BESTIARY_CLASSES.table} data-striped data-hoverable>...</table></div>'
/>

## API & Tokens

| Component | Classes | Key Attributes | Component Tokens |
|---|---|---|---|
| **Table** | `.b-table-wrap`, `.b-table` | `data-striped`, `data-hoverable`, `data-bordered`, `data-size` | `--b-table-cell-px`, `--b-table-header-bg`, `--b-table-hover-bg` |
| **Tree** | `.b-tree`, `.b-tree-item`, `.b-tree-row`, `.b-tree-toggle`, `.b-tree-children` | `aria-expanded`, `aria-selected`, `data-disabled` | `--b-tree-indent`, `--b-tree-radius` |
| **Transfer** | `.b-transfer`, `.b-transfer-list`, `.b-transfer-actions` | `data-disabled` | `--b-transfer-gap` |
| **Statistic** | `.b-stat`, `.b-stat-label`, `.b-stat-value`, `.b-stat-trend`, `.b-descriptions`, `.b-descriptions-item` | `data-severity` | `--b-stat-gap`, `--b-descriptions-gap` |
