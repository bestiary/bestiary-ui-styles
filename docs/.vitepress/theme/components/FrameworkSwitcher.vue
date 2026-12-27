<script setup lang="ts">
import { onMounted } from "vue";
import { DOC_STACKS, initDocState, selectedStack, setDocStack, type DocStack } from "../state";

onMounted(() => initDocState());

function onChange(event: Event) {
  const val = (event.target as HTMLSelectElement).value as DocStack;
  setDocStack(val);
}
</script>

<template>
  <div class="vp-fw-switcher" title="Global Stack Switcher">
    <select aria-label="Select stack" :value="selectedStack" @change="onChange">
      <option v-for="s in DOC_STACKS" :key="s.id" :value="s.id">{{ s.label }}</option>
    </select>
  </div>
</template>
