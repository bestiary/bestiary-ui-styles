# Menus, Breadcrumb & Pagination

Covers **`nav-menu`** (`.b-menubar`, `.b-sidebar-nav`, `.b-nav-item`), **`breadcrumb`**, and **`pagination`**.

<ThemeBar />

## Menubar, Breadcrumb & Pagination

<DemoBox
  title="Navigation Primitives"
  code='<ul class="b-menubar">
  <li><a class="b-nav-item" href="#" aria-current="page">Overview</a></li>
  <li><a class="b-nav-item" href="#">Tokens</a></li>
</ul>
<ol class="b-breadcrumb">
  <li class="b-breadcrumb-item"><a href="#">Bestiary</a></li>
  <li class="b-breadcrumb-item" aria-current="page">Styles</li>
</ol>
<ul class="b-pagination">
  <li><button class="b-pagination-item" aria-current="page">1</button></li>
  <li><button class="b-pagination-item">2</button></li>
</ul>'
>
  <div class="vp-demo-col">
    <ul class="b-menubar">
      <li><a class="b-nav-item" href="#menus-breadcrumb-pagination" aria-current="page">Overview</a></li>
      <li><a class="b-nav-item" href="#menus-breadcrumb-pagination">Tokens</a></li>
      <li><a class="b-nav-item" href="#menus-breadcrumb-pagination">Themes</a></li>
    </ul>
    <ol class="b-breadcrumb">
      <li class="b-breadcrumb-item"><a href="#menus-breadcrumb-pagination">Bestiary</a></li>
      <li class="b-breadcrumb-item"><a href="#menus-breadcrumb-pagination">Navigation</a></li>
      <li class="b-breadcrumb-item" aria-current="page">Breadcrumb</li>
    </ol>
    <ul class="b-pagination" data-size="sm">
      <li><button class="b-pagination-item" disabled>Prev</button></li>
      <li><button class="b-pagination-item" aria-current="page">1</button></li>
      <li><button class="b-pagination-item">2</button></li>
      <li><button class="b-pagination-item">3</button></li>
      <li><button class="b-pagination-item">Next</button></li>
    </ul>
  </div>
</DemoBox>

<StackCode
  html='<ul class="b-pagination"><li><button class="b-pagination-item" aria-current="page">1</button></li></ul>'
  vue='<ul :class="BESTIARY_CLASSES.pagination"><li v-for="p in pages" :key="p"><button :class="BESTIARY_CLASSES.paginationItem" :aria-current="p === page ? &quot;page&quot; : undefined">{{ p }}</button></li></ul>'
  react='<ul className={BESTIARY_CLASSES.pagination}><li><button className={BESTIARY_CLASSES.paginationItem} aria-current="page">1</button></li></ul>'
/>

## API & Tokens

| Component | Classes | Key Attributes | Component Tokens |
|---|---|---|---|
| **NavMenu** | `.b-menubar`, `.b-sidebar-nav`, `.b-nav-group`, `.b-nav-item` | `aria-current="page"`, `data-state="active"` | `--b-menubar-bg`, `--b-nav-item-px`, `--b-nav-item-radius` |
| **Breadcrumb** | `.b-breadcrumb`, `.b-breadcrumb-item` | `aria-current="page"` | `--b-breadcrumb-gap`, `--b-breadcrumb-current-color` |
| **Pagination** | `.b-pagination`, `.b-pagination-item` | `data-size="sm\|md\|lg"`, `aria-current="page"`, `disabled` | `--b-pagination-item-size`, `--b-pagination-radius` |
