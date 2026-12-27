# Tabs, Accordion & Stepper

Covers **`tabs`**, **`accordion`**, and **`stepper`**.

<ThemeBar />

## Tabs, Native Accordion & Stepper

<DemoBox
  title="Disclosure & Workflow Components"
  code='<div class="b-tabs" data-variant="pills">
  <div class="b-tab-list" role="tablist">
    <button class="b-tab" aria-selected="true">Overview</button>
    <button class="b-tab" aria-selected="false">Tokens</button>
  </div>
</div>
<div class="b-accordion">
  <details class="b-accordion-item" open>
    <summary class="b-accordion-trigger">Native details</summary>
    <div class="b-accordion-panel">Zero JS required.</div>
  </details>
</div>'
>
  <div class="vp-demo-col">
    <div class="b-tabs" data-variant="pills">
      <div class="b-tab-list" role="tablist">
        <button class="b-tab" role="tab" aria-selected="true">Overview</button>
        <button class="b-tab" role="tab" aria-selected="false">Tokens</button>
        <button class="b-tab" role="tab" aria-selected="false">Cascade</button>
      </div>
      <div class="b-tab-panel">Supports line, pills, and enclosed variants plus horizontal/vertical orientation.</div>
    </div>

    <div class="b-accordion">
      <details class="b-accordion-item" open>
        <summary class="b-accordion-trigger">Native &lt;details&gt; Accordion</summary>
        <div class="b-accordion-panel">Works with zero JavaScript or with data-state="open" and aria-expanded="true".</div>
      </details>
      <details class="b-accordion-item">
        <summary class="b-accordion-trigger">Accessible by default</summary>
        <div class="b-accordion-panel">Keyboard focus and semantic disclosure built into HTML.</div>
      </details>
    </div>

    <ol class="b-stepper" data-size="sm">
      <li class="b-step" data-status="complete"><span class="b-step-indicator">✓</span><span>Tokens</span><span class="b-step-connector"></span></li>
      <li class="b-step" data-status="active"><span class="b-step-indicator">2</span><span>Styles</span><span class="b-step-connector"></span></li>
      <li class="b-step" data-status="pending"><span class="b-step-indicator">3</span><span>Ship</span></li>
    </ol>
  </div>
</DemoBox>

<StackCode
  html='<div class="b-tabs" data-variant="line"><div class="b-tab-list" role="tablist"><button class="b-tab" aria-selected="true">Tab 1</button></div></div>'
  vue='<div :class="BESTIARY_CLASSES.tabs" data-variant="pills"><div :class="BESTIARY_CLASSES.tabList" role="tablist"><button :class="BESTIARY_CLASSES.tab" :aria-selected="active === 0">Tab 1</button></div></div>'
  react='<div className={BESTIARY_CLASSES.tabs} data-variant="pills"><div className={BESTIARY_CLASSES.tabList} role="tablist"><button className={BESTIARY_CLASSES.tab} aria-selected={active === 0}>Tab 1</button></div></div>'
/>

## API & Tokens

| Component | Classes | Key Attributes | Component Tokens |
|---|---|---|---|
| **Tabs** | `.b-tabs`, `.b-tab-list`, `.b-tab`, `.b-tab-panel` | `data-variant="line\|pills\|enclosed"`, `data-orientation`, `data-size`, `aria-selected` | `--b-tabs-accent`, `--b-tab-px`, `--b-tab-py` |
| **Accordion** | `.b-accordion`, `.b-accordion-item`, `.b-accordion-trigger`, `.b-accordion-panel` | `open`, `data-state="open"`, `aria-expanded` | `--b-accordion-bg`, `--b-accordion-radius` |
| **Stepper** | `.b-stepper`, `.b-step`, `.b-step-indicator`, `.b-step-connector` | `data-status="pending\|active\|complete\|error"`, `data-orientation`, `data-size` | `--b-step-size`, `--b-step-gap` |
