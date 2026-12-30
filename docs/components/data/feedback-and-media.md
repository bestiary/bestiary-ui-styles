# Feedback & Media

Covers **`alert`**, **`progress`**, **`meter`**, **`spinner`**, **`skeleton`**, **`empty`** & **`result`**, **`timeline`**, **`carousel`**, and **`image`**.

<ThemeBar />

## Alert Playground

<DemoBox
  title="Interactive Alert"
  :variants="['soft', 'solid', 'outline']"
  :severities="['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'contrast']"
  default-variant="soft"
  code='<div class="b-alert" data-variant="soft" data-severity="primary">
  <div class="b-alert-title">Zero-Runtime CSS</div>
  <div class="b-alert-body">Variants compute natively via OKLCH color-mix().</div>
</div>'
>
  <template #default="{ attrs }">
    <div class="b-alert" v-bind="attrs">
      <div class="b-alert-title">Zero-Runtime CSS</div>
      <div class="b-alert-body">All variants and states compute natively via OKLCH color-mix().</div>
    </div>
  </template>
</DemoBox>

## Progress, Meter, Spinner & Skeleton

<DemoBox
  title="Loading & Capacity Indicators"
  code='<div class="b-progress"><div class="b-progress-bar" style="--b-progress-value: 72%;"></div></div>
<div class="b-meter"><div class="b-meter-track"><div class="b-meter-segment" style="--b-meter-value: 50%;"></div></div></div>
<span class="b-spinner"></span>
<span class="b-skeleton" data-shape="text"></span>'
>
  <div class="vp-demo-col">
    <div class="b-progress"><div class="b-progress-bar" style="--b-progress-value: 72%;"></div></div>
    <div class="b-progress" data-indeterminate data-size="sm"><div class="b-progress-bar"></div></div>
    <div class="b-meter">
      <div class="b-meter-track">
        <div class="b-meter-segment" data-severity="primary" style="--b-meter-value: 45%;"></div>
        <div class="b-meter-segment" data-severity="info" style="--b-meter-value: 30%;"></div>
        <div class="b-meter-segment" data-severity="warning" style="--b-meter-value: 15%;"></div>
      </div>
      <ul class="b-meter-legend"><li>Core 45%</li><li>Media 30%</li><li>Overlays 15%</li></ul>
    </div>
    <div class="vp-demo-row">
      <span class="b-spinner" data-size="sm"></span>
      <span class="b-spinner"></span>
      <span class="b-skeleton" data-shape="circle"></span>
      <span class="b-skeleton" data-shape="text" style="width:10rem;"></span>
    </div>
  </div>
</DemoBox>

## Timeline, Empty/Result, Carousel & Image

<DemoBox
  title="Timeline, Result, Carousel & Image"
  code='<ol class="b-timeline">
  <li class="b-timeline-item" data-severity="success"><span class="b-timeline-marker"></span><span class="b-timeline-connector"></span><div><strong>Tokens</strong></div></li>
  <li class="b-timeline-item" data-severity="primary"><span class="b-timeline-marker"></span><div><strong>Release 1.0</strong></div></li>
</ol>'
>
  <div class="vp-demo-col">
    <ol class="b-timeline">
      <li class="b-timeline-item" data-severity="success"><span class="b-timeline-marker"></span><span class="b-timeline-connector"></span><div><strong>Tokens</strong> · Emerald OKLCH</div></li>
      <li class="b-timeline-item" data-severity="primary"><span class="b-timeline-marker"></span><div><strong>Release 1.0</strong> · 55 Components</div></li>
    </ol>
    <div class="b-result" data-severity="primary" style="padding:1rem;">
      <div class="b-result-icon">✓</div>
      <div class="b-result-title">Ready to Ship</div>
    </div>
    <div class="b-carousel">
      <div class="b-carousel-track">
        <div class="b-carousel-slide" style="padding:1rem;background:var(--b-bg-muted);text-align:center;">Slide 1 · Scroll Snap</div>
        <div class="b-carousel-slide" style="padding:1rem;background:var(--b-bg-muted);text-align:center;">Slide 2 · Native CSS</div>
      </div>
      <div class="b-carousel-nav"><div class="b-carousel-dots"><button aria-current="true" aria-label="1"></button><button aria-label="2"></button></div></div>
    </div>
    <div class="b-image" style="width:100%;height:4.5rem;display:grid;place-items:center;color:var(--b-text-muted);font-size:var(--b-text-sm);">.b-image media container</div>
  </div>
</DemoBox>

<StackCode
  html='<div class="b-alert" data-variant="soft" data-severity="success"><div class="b-alert-title">Saved</div></div>'
  vue='<div :class="BESTIARY_CLASSES.alert" data-variant="soft" :data-severity="severity"><div :class="BESTIARY_CLASSES.alertTitle">Saved</div></div>'
  react='<div className={BESTIARY_CLASSES.alert} data-variant="soft" data-severity={severity}><div className={BESTIARY_CLASSES.alertTitle}>Saved</div></div>'
/>

## API & Tokens

| Component | Classes | Key Attributes | Component Tokens |
|---|---|---|---|
| **Alert** | `.b-alert`, `.b-alert-title`, `.b-alert-body` | `data-variant`, `data-severity` | `--b-alert-bg`, `--b-alert-border`, `--b-alert-pad` |
| **Progress** | `.b-progress`, `.b-progress-bar` | `data-severity`, `data-size`, `data-indeterminate` | `--b-progress-height`, `--b-progress-value` |
| **Meter** | `.b-meter`, `.b-meter-track`, `.b-meter-segment`, `.b-meter-legend` | `data-severity` | `--b-meter-height`, `--b-meter-value` |
| **Spinner** | `.b-spinner` | `data-size`, `data-severity` | `--b-spinner-size`, `--b-spinner-thickness` |
| **Skeleton** | `.b-skeleton` | `data-shape="text\|rect\|circle"` | `--b-skeleton-bg`, `--b-skeleton-highlight` |
| **Empty / Result** | `.b-empty`, `.b-result`, `.b-result-icon`, `.b-result-title`, `.b-result-actions` | `data-severity` | `--b-empty-pad`, `--b-empty-gap` |
| **Timeline** | `.b-timeline`, `.b-timeline-item`, `.b-timeline-marker`, `.b-timeline-connector` | `data-orientation`, `data-severity` | `--b-timeline-marker-size`, `--b-timeline-line-color` |
| **Carousel / Image** | `.b-carousel`, `.b-carousel-track`, `.b-carousel-slide`, `.b-image`, `.b-image-preview`, `.b-image-toolbar` | `aria-current`, `open` | `--b-carousel-radius`, `--b-image-radius` |
