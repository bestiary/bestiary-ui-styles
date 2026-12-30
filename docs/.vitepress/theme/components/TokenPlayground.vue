<script setup lang="ts">
import { computed, ref } from "vue";
import { previewThemeAttrs, selectedTheme } from "../state";

const primary = ref("oklch(50% 0.15 155)");
const spaceUnit = ref(0.25);
const radiusMd = ref(0.5);

const stageStyle = computed(() => ({
  "--b-color-primary": primary.value,
  "--b-ring-color": primary.value,
  "--b-space-unit": `${spaceUnit.value}rem`,
  "--b-radius-md": `${radiusMd.value}rem`,
}));

function reset() {
  primary.value = "oklch(50% 0.15 155)";
  spaceUnit.value = 0.25;
  radiusMd.value = 0.5;
}
</script>

<template>
  <div class="vp-demo-box">
    <div class="vp-demo-bar">
      <strong>Interactive Token Playground</strong>
      <button type="button" class="vp-demo-tab" @click="reset">Reset</button>
    </div>

    <div class="vp-demo-controls">
      <label>
        Primary
        <button type="button" class="vp-demo-tab" @click="primary = 'oklch(50% 0.15 164)'">Emerald</button>
        <button type="button" class="vp-demo-tab" @click="primary = 'oklch(55% 0.22 260)'">Indigo</button>
        <button type="button" class="vp-demo-tab" @click="primary = 'oklch(58% 0.21 25)'">Crimson</button>
        <button type="button" class="vp-demo-tab" @click="primary = 'oklch(62% 0.17 55)'">Amber</button>
      </label>
      <label>
        <code>--b-space-unit</code>: {{ spaceUnit }}rem
        <input v-model.number="spaceUnit" type="range" min="0.16" max="0.34" step="0.01" />
      </label>
      <label>
        <code>--b-radius-md</code>: {{ radiusMd }}rem
        <input v-model.number="radiusMd" type="range" min="0" max="1.25" step="0.05" />
      </label>
    </div>

    <div class="vp-bestiary-stage" v-bind="previewThemeAttrs(selectedTheme)" :style="stageStyle">
      <div class="vp-demo-col">
        <div class="vp-demo-row">
          <button class="b-btn" data-variant="solid">Solid</button>
          <button class="b-btn" data-variant="soft">Soft</button>
          <button class="b-btn" data-variant="outline">Outline</button>
          <span class="b-badge" data-variant="soft">Badge</span>
          <input type="checkbox" class="b-checkbox" checked aria-label="Demo checkbox" />
          <input type="checkbox" role="switch" class="b-switch" checked aria-label="Demo switch" />
        </div>
        <div class="b-card">
          <div class="b-card-header"><strong>Live Token Preview</strong><span class="b-chip">OKLCH</span></div>
          <div class="b-card-body">
            <input class="b-input" placeholder="Radius, padding & focus ring update live..." />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
