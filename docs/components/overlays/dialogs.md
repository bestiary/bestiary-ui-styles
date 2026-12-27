<script setup lang="ts">
import { ref } from "vue";
const modalRef = ref<HTMLDialogElement | null>(null);
const drawerRef = ref<HTMLDialogElement | null>(null);
</script>

# Modal, Drawer & Command

Covers **`modal`**, **`drawer`**, and **`command`** palette.

<ThemeBar />

## Native `<dialog>` Modal & Drawer

<DemoBox
  title="Live <dialog> Modal & Slide-over Drawer"
  code='<dialog class="b-modal" id="my-modal">
  <div class="b-modal-header"><span>Modal Title</span></div>
  <div class="b-modal-body">Content with ::backdrop and @starting-style.</div>
  <div class="b-modal-footer"><button class="b-btn">Confirm</button></div>
</dialog>'
>
  <div class="vp-demo-row">
    <button class="b-btn" type="button" @click="modalRef?.showModal()">Open Modal</button>
    <button class="b-btn" data-variant="outline" type="button" @click="drawerRef?.showModal()">Open Drawer</button>
  </div>

  <dialog ref="modalRef" class="b-modal">
    <div class="b-modal-header">
      <span>Native &lt;dialog&gt; Modal</span>
      <button class="b-btn" data-variant="ghost" data-size="xs" type="button" @click="modalRef?.close()">✕</button>
    </div>
    <div class="b-modal-body">Styled with <code>::backdrop</code> blur and <code>@starting-style</code> entry transitions.</div>
    <div class="b-modal-footer">
      <button class="b-btn" data-variant="outline" type="button" @click="modalRef?.close()">Cancel</button>
      <button class="b-btn" type="button" @click="modalRef?.close()">Confirm</button>
    </div>
  </dialog>

  <dialog ref="drawerRef" class="b-drawer" data-side="right">
    <div class="b-drawer-header">
      <span>Slide-over Drawer</span>
      <button class="b-btn" data-variant="ghost" data-size="xs" type="button" @click="drawerRef?.close()">✕</button>
    </div>
    <div class="b-drawer-body">Supports <code>data-side="left|right|top|bottom"</code> and <code>data-size="sm|md|lg"</code>.</div>
    <div class="b-drawer-footer">
      <button class="b-btn" data-variant="outline" type="button" @click="drawerRef?.close()">Close</button>
    </div>
  </dialog>
</DemoBox>

## Command Palette

<DemoBox
  title="Command Palette"
  code='<div class="b-command">
  <input class="b-command-input" placeholder="Search commands..." />
  <div class="b-command-list">
    <div class="b-command-group" data-label="Themes">
      <button class="b-command-item" data-highlighted>Toggle Dark Mode <span class="b-command-shortcut">⌘D</span></button>
    </div>
  </div>
</div>'
>
  <div class="b-command">
    <input class="b-command-input" placeholder="Type a command..." aria-label="Search commands" />
    <div class="b-command-list">
      <div class="b-command-group" data-label="Themes">
        <button class="b-command-item" data-highlighted>Toggle Dark Mode <span class="b-command-shortcut">⌘D</span></button>
        <button class="b-command-item">Switch to Compact <span class="b-command-shortcut">⌘C</span></button>
      </div>
    </div>
  </div>
</DemoBox>

<StackCode
  html='<dialog class="b-modal"><div class="b-modal-header">Title</div><div class="b-modal-body">Body</div></dialog>'
  vue='<dialog ref="dialogRef" :class="BESTIARY_CLASSES.modal" data-size="md"><div :class="BESTIARY_CLASSES.modalBody"><slot /></div></dialog>'
  react='<dialog ref={dialogRef} className={BESTIARY_CLASSES.modal} data-size="md"><div className={BESTIARY_CLASSES.modalBody}>{children}</div></dialog>'
/>

## API & Tokens

| Component | Classes | Key Attributes | Component Tokens |
|---|---|---|---|
| **Modal** | `.b-modal`, `.b-modal-header`, `.b-modal-body`, `.b-modal-footer` | `open`, `data-state="open"`, `data-size="sm\|md\|lg\|xl\|full"` | `--b-modal-bg`, `--b-modal-width`, `--b-modal-radius` |
| **Drawer** | `.b-drawer`, `.b-drawer-header`, `.b-drawer-body`, `.b-drawer-footer` | `open`, `data-side="left\|right\|top\|bottom"`, `data-size` | `--b-drawer-bg`, `--b-drawer-size` |
| **Command** | `.b-command`, `.b-command-input`, `.b-command-list`, `.b-command-group`, `.b-command-item`, `.b-command-shortcut` | `data-label`, `data-highlighted` | `--b-command-bg`, `--b-command-radius` |
