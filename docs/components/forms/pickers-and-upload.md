# Pickers & File Upload

Covers **`date-picker`** (`.b-calendar`, `.b-time-picker`), **`color-picker`** (`.b-color-picker`), and **`file-upload`** (`.b-upload`).

<ThemeBar />

## DatePicker & ColorPicker

<DemoBox
  title="Calendar, TimePicker & ColorPicker"
  code='<div class="b-calendar">
  <div class="b-calendar-header"><span>Dec 2026</span><span class="b-time-picker">14:30</span></div>
  <div class="b-calendar-grid">
    <button class="b-calendar-day" data-today>2</button>
    <button class="b-calendar-day" data-selected>3</button>
    <button class="b-calendar-day" data-in-range>4</button>
  </div>
</div>'
>
  <div class="vp-demo-row" style="align-items:flex-start;">
    <div class="b-calendar" data-size="sm">
      <div class="b-calendar-header"><span>Dec 2026</span><span class="b-time-picker">14:30</span></div>
      <div class="b-calendar-grid">
        <button class="b-calendar-day" data-outside>30</button>
        <button class="b-calendar-day">1</button>
        <button class="b-calendar-day" data-today>2</button>
        <button class="b-calendar-day" data-selected>3</button>
        <button class="b-calendar-day" data-in-range>4</button>
        <button class="b-calendar-day" data-in-range>5</button>
        <button class="b-calendar-day" data-selected>6</button>
      </div>
    </div>

    <div class="b-color-picker" data-size="sm">
      <div class="b-color-area"></div>
      <div class="b-color-hue"></div>
      <div class="b-color-alpha"></div>
      <div class="vp-demo-row">
        <span class="b-color-swatch" aria-selected="true" style="--b-color-value: oklch(54% 0.16 155);"></span>
        <span class="b-color-swatch" style="--b-color-value: oklch(62% 0.16 235);"></span>
        <span class="b-color-swatch" style="--b-color-value: oklch(58% 0.22 25);"></span>
      </div>
    </div>
  </div>
</DemoBox>

## FileUpload

<DemoBox
  title="FileUpload Dropzone"
  code='<div class="b-upload">
  <div class="b-upload-dropzone">Drop files here or click to browse</div>
  <ul class="b-upload-list">
    <li class="b-upload-item"><span>tokens.css</span><span class="b-badge" data-severity="success">2.4 KB</span></li>
  </ul>
</div>'
>
  <div class="b-upload">
    <div class="b-upload-dropzone">Drop files here or click to browse</div>
    <ul class="b-upload-list">
      <li class="b-upload-item"><span>tokens.css</span><span class="b-badge" data-severity="success">2.4 KB</span></li>
    </ul>
  </div>
</DemoBox>

<StackCode
  html='<div class="b-upload"><div class="b-upload-dropzone" data-dragging="true">Drop files</div></div>'
  vue='<div :class="BESTIARY_CLASSES.upload"><div :class="BESTIARY_CLASSES.uploadDropzone" :data-dragging="isDragging">Drop files</div></div>'
  react='<div className={BESTIARY_CLASSES.upload}><div className={BESTIARY_CLASSES.uploadDropzone} data-dragging={isDragging}>Drop files</div></div>'
/>

## API & Tokens

| Component | Classes | Key Attributes | Component Tokens |
|---|---|---|---|
| **DatePicker** | `.b-calendar`, `.b-calendar-grid`, `.b-calendar-day`, `.b-time-picker` | `data-selected`, `data-in-range`, `data-today`, `data-size`, `data-fluid` | `--b-calendar-day-size`, `--b-calendar-bg` |
| **ColorPicker** | `.b-color-picker`, `.b-color-area`, `.b-color-hue`, `.b-color-alpha`, `.b-color-swatch` | `data-size`, `aria-selected`, `aria-invalid`, `data-disabled` | `--b-color-picker-width`, `--b-color-value`, `--b-swatch-size` |
| **FileUpload** | `.b-upload`, `.b-upload-dropzone`, `.b-upload-list`, `.b-upload-item` | `data-dragging="true"`, `aria-invalid`, `data-disabled` | `--b-upload-gap`, `--b-upload-radius` |
