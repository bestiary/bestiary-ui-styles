<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
import { DOC_STACKS, initDocState, selectedStack, type DocStack } from "../state";

const props = defineProps<{
  html?: string;
  vite?: string;
  vue?: string;
  react?: string;
  ssr?: string;
}>();

onMounted(() => initDocState());

const currentTab = computed<DocStack>(() => {
  if (props[selectedStack.value]) return selectedStack.value;
  return DOC_STACKS.find((s) => Boolean(props[s.id]))?.id ?? "html";
});

const currentLabel = computed(
  () => DOC_STACKS.find((s) => s.id === currentTab.value)?.label ?? "Code"
);

const currentCode = computed(() => props[currentTab.value] ?? "");
const copied = ref(false);

async function copy() {
  try {
    await navigator.clipboard?.writeText(currentCode.value);
  } catch {
    // ignore
  }
  copied.value = true;
  setTimeout(() => {
    copied.value = false;
  }, 1200);
}
</script>

<template>
  <div class="vp-demo-box">
    <div class="vp-demo-bar">
      <strong>{{ currentLabel }}</strong>
      <button type="button" class="vp-demo-tab" @click="copy">
        {{ copied ? "Copied!" : "Copy" }}
      </button>
    </div>
    <pre class="vp-demo-code"><code>{{ currentCode }}</code></pre>
  </div>
</template>
