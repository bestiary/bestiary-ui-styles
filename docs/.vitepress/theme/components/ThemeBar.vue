<script setup lang="ts">
import { onMounted, watch } from "vue";
import { useData } from "vitepress";
import {
  initDocState,
  PREVIEW_THEMES,
  previewThemeAttrLabel,
  selectedTheme,
  setPreviewTheme,
} from "../state";

const { isDark } = useData();

onMounted(() => initDocState(isDark.value));

watch(isDark, (dark) => {
  if (selectedTheme.value === "default" && dark) {
    setPreviewTheme("dark");
  } else if (selectedTheme.value === "dark" && !dark) {
    setPreviewTheme("default");
  }
});
</script>

<template>
  <div class="vp-theme-bar">
    <span><strong>Preview Theme</strong> (<code>{{ previewThemeAttrLabel(selectedTheme) }}</code>)</span>
    <div class="vp-demo-tabs" role="group" aria-label="Preview theme switcher">
      <button
        v-for="t in PREVIEW_THEMES"
        :key="t.id"
        type="button"
        class="vp-demo-tab"
        :data-active="selectedTheme === t.id"
        @click="setPreviewTheme(t.id)"
      >
        {{ t.label }}
      </button>
    </div>
  </div>
</template>
