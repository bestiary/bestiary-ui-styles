# Text Inputs & Fields

Covers **`input`**, **`input-group`**, **`textarea`**, **`input-number`**, **`input-password`**, **`input-otp`**, **`float-label`**, and **`field`**.

<ThemeBar />

## Input Playground

<DemoBox
  title="Interactive Input"
  :variants="['outlined', 'filled']"
  :sizes="['xs', 'sm', 'md', 'lg', 'xl']"
  :toggles="['disabled', 'invalid', 'fluid', 'loading']"
  default-variant="outlined"
  code='<input class="b-input" data-variant="outlined" placeholder="Enter value..." />'
>
  <template #default="{ attrs }">
    <input class="b-input" v-bind="attrs" placeholder="Enter workspace name..." aria-label="Workspace name" />
  </template>
</DemoBox>

## Field (`:has()`), FloatLabel & Textarea

<DemoBox
  title="Field, FloatLabel & Auto-Grow Textarea"
  code='<div class="b-field">
  <label class="b-field-label" for="u">Email</label>
  <input id="u" class="b-input" aria-invalid="true" value="invalid" />
  <span class="b-field-error">Invalid email</span>
</div>
<div class="b-float-label">
  <input id="fl" class="b-input" placeholder=" " />
  <label for="fl">Floating Label</label>
</div>
<textarea class="b-textarea" placeholder="Auto-grow..."></textarea>'
>
  <div class="vp-demo-col">
    <div class="b-field">
      <label class="b-field-label" for="doc-err">Email (auto-styled via :has)</label>
      <input id="doc-err" class="b-input" aria-invalid="true" value="not-an-email" />
      <span class="b-field-error">Invalid email address</span>
    </div>
    <div class="b-float-label">
      <input id="doc-fl" class="b-input" placeholder=" " />
      <label for="doc-fl">Floating Label (:has)</label>
    </div>
    <textarea class="b-textarea" placeholder="Type multiple lines to auto-grow..." aria-label="Notes"></textarea>
  </div>
</DemoBox>

## InputNumber, InputPassword & InputOTP

<DemoBox
  title="Specialized Inputs"
  code='<div class="b-input-number" data-layout="horizontal">
  <button class="b-input-number-btn" type="button">−</button>
  <input type="number" value="42" />
  <button class="b-input-number-btn" type="button">+</button>
</div>
<div class="b-otp">
  <input class="b-otp-slot" value="4" maxlength="1" />
  <input class="b-otp-slot" value="8" maxlength="1" />
  <span class="b-otp-separator">-</span>
  <input class="b-otp-slot" value="1" maxlength="1" />
  <input class="b-otp-slot" value="5" maxlength="1" />
</div>'
>
  <div class="vp-demo-col">
    <div class="vp-demo-row">
      <div class="b-input-number" data-layout="horizontal">
        <button class="b-input-number-btn" type="button">−</button>
        <input type="number" value="42" aria-label="Quantity" />
        <button class="b-input-number-btn" type="button">+</button>
      </div>
      <div class="b-otp" data-size="sm">
        <input class="b-otp-slot" value="4" maxlength="1" aria-label="Digit 1" />
        <input class="b-otp-slot" value="8" maxlength="1" aria-label="Digit 2" />
        <span class="b-otp-separator">-</span>
        <input class="b-otp-slot" value="1" maxlength="1" aria-label="Digit 3" />
        <input class="b-otp-slot" value="5" maxlength="1" aria-label="Digit 4" />
      </div>
    </div>
    <div class="b-password">
      <div class="b-password-wrap">
        <input class="b-input" type="password" value="Bestiary#2026" aria-label="Password" />
        <button class="b-password-toggle" type="button">Show</button>
      </div>
      <div class="b-password-meter" data-strength="strong"></div>
    </div>
  </div>
</DemoBox>

<StackCode
  html='<div class="b-field"><label class="b-field-label" for="name">Name</label><input id="name" class="b-input" required /></div>'
  vue='<div :class="BESTIARY_CLASSES.field"><label :class="BESTIARY_CLASSES.fieldLabel">Name</label><input :class="BESTIARY_CLASSES.input" :aria-invalid="hasError" /></div>'
  react='<div className={BESTIARY_CLASSES.field}><label className={BESTIARY_CLASSES.fieldLabel}>Name</label><input className={BESTIARY_CLASSES.input} aria-invalid={hasError} /></div>'
/>

## API & Tokens

| Component | Classes | Key Attributes | Component Tokens |
|---|---|---|---|
| **Input** | `.b-input`, `.b-input-group`, `.b-input-addon` | `data-variant`, `data-size`, `data-fluid`, `aria-invalid`, `data-loading`, `:read-only` | `--b-input-bg`, `--b-input-border`, `--b-input-height`, `--b-input-radius` |
| **Textarea** | `.b-textarea` | `data-variant`, `data-size`, `data-fluid`, `aria-invalid` | `--b-textarea-bg`, `--b-textarea-min-height` |
| **Field** | `.b-field`, `.b-field-label`, `.b-field-hint`, `.b-field-error` | `:has([required])`, `:has([aria-invalid="true"])`, `:has(:disabled)` | `--b-field-gap`, `--b-field-label-color`, `--b-field-error-color` |
| **FloatLabel** | `.b-float-label` | `:has(input:focus)`, `:has(input:not(:placeholder-shown))` | `--b-float-label-color`, `--b-float-label-focus-color`, `--b-float-label-bg` |
| **InputNumber** | `.b-input-number`, `.b-input-number-btn`, `.b-input-number-actions` | `data-layout="horizontal\|stacked"`, `data-variant`, `data-size`, `data-fluid` | `--b-input-number-height`, `--b-input-number-btn-bg` |
| **InputPassword** | `.b-password`, `.b-password-wrap`, `.b-password-toggle`, `.b-password-meter` | `data-strength="weak\|fair\|good\|strong"`, `data-variant`, `data-size` | `--b-password-strength` |
| **InputOTP** | `.b-otp`, `.b-otp-slot`, `.b-otp-separator` | `data-size`, `data-variant`, `data-active`, `aria-invalid` | `--b-otp-slot-size`, `--b-otp-gap` |
