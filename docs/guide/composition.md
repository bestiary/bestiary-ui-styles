# Component Composition

Components in `@bestiary-ui/styles` are designed to compose seamlessly with shared radii, zero double borders, and clean focus elevation.

<ThemeBar />

## 1. InputGroup (Addon + Input + Select + Button)

<DemoBox
  title="InputGroup Composition"
  code='<div class="b-input-group">
  <span class="b-input-addon">$</span>
  <input class="b-input" placeholder="Amount" />
  <select class="b-select"><option>USD</option><option>EUR</option></select>
  <button class="b-btn">Pay</button>
</div>'
>
  <div class="b-input-group">
    <span class="b-input-addon">$</span>
    <input class="b-input" placeholder="Amount" aria-label="Amount" />
    <select class="b-select" aria-label="Currency"><option>USD</option><option>EUR</option></select>
    <button class="b-btn" type="button">Pay</button>
  </div>
</DemoBox>

## 2. ButtonGroup (Horizontal & Vertical)

<DemoBox
  title="ButtonGroup Composition"
  code='<div class="b-btn-group" data-size="sm">
  <button class="b-btn" data-variant="outline">One</button>
  <button class="b-btn" data-variant="outline">Two</button>
  <button class="b-btn" data-variant="outline">Three</button>
</div>'
>
  <div class="vp-demo-row">
    <div class="b-btn-group" data-size="sm">
      <button class="b-btn" data-variant="outline">One</button>
      <button class="b-btn" data-variant="outline">Two</button>
      <button class="b-btn" data-variant="outline">Three</button>
    </div>
    <div class="b-btn-group" data-orientation="vertical" data-size="xs">
      <button class="b-btn" data-variant="outline">Top</button>
      <button class="b-btn" data-variant="outline">Bottom</button>
    </div>
  </div>
</DemoBox>

## 3. Button with Icon, Badge & Spinner + 4. Avatar with Corner Badge

<DemoBox
  title="Rich Button & Avatar + Badge"
  code='<button class="b-btn" data-raised="true">
  <svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="6" /></svg>
  <span>Inbox</span>
  <span class="b-badge" data-variant="solid" data-severity="danger" data-size="xs">9</span>
</button>
<span class="b-avatar-wrap">
  <span class="b-avatar">JD</span>
  <span class="b-badge" data-dot data-severity="success"></span>
</span>'
>
  <div class="vp-demo-row">
    <button class="b-btn" data-raised="true">
      <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="8" cy="8" r="6" /></svg>
      <span>Inbox</span>
      <span class="b-badge" data-variant="solid" data-severity="danger" data-size="xs">9</span>
    </button>
    <button class="b-btn" data-variant="soft">
      <span class="b-spinner" aria-hidden="true"></span>
      <span>Syncing</span>
    </button>
    <span class="b-avatar-wrap">
      <span class="b-avatar">JD</span>
      <span class="b-badge" data-dot data-severity="success" aria-label="Online"></span>
    </span>
    <span class="b-avatar-wrap">
      <span class="b-avatar" data-shape="square">UI</span>
      <span class="b-badge" data-variant="solid" data-severity="danger" data-size="xs">3</span>
    </span>
  </div>
</DemoBox>

## 5. Card + Table + Checkbox + Badge + Chip + Pagination

<DemoBox
  title="Data Table Card"
  code='<div class="b-card">
  <div class="b-card-header"><strong>Packages</strong></div>
  <div class="b-table-wrap" style="border:0;border-radius:0;">
    <table class="b-table" data-hoverable data-size="sm">...</table>
  </div>
  <div class="b-card-footer">
    <span>Showing 1 of 55</span>
    <ul class="b-pagination" data-size="sm">...</ul>
  </div>
</div>'
>
  <div class="b-card">
    <div class="b-card-header"><strong>Components</strong></div>
    <div class="b-table-wrap" style="border:0;border-radius:0;">
      <table class="b-table" data-hoverable data-size="sm">
        <thead>
          <tr><th><input type="checkbox" class="b-checkbox" aria-label="All" /></th><th>Name</th><th>Status</th><th>Tag</th><th>Action</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><input type="checkbox" class="b-checkbox" checked aria-label="Button" /></td>
            <td>Button</td>
            <td><span class="b-badge" data-severity="success">Stable</span></td>
            <td><span class="b-chip" data-size="sm">Core</span></td>
            <td><button class="b-btn" data-variant="ghost" data-size="xs" data-icon-only aria-label="Edit">✎</button></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="b-card-footer">
      <span style="font-size:var(--b-text-xs);color:var(--b-text-muted);">Showing 1 of 55</span>
      <ul class="b-pagination" data-size="sm">
        <li><button class="b-pagination-item" aria-current="page">1</button></li>
        <li><button class="b-pagination-item">2</button></li>
      </ul>
    </div>
  </div>
</DemoBox>
