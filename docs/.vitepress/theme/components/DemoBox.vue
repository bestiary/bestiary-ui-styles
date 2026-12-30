<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import { previewThemeAttrs, selectedTheme } from "../state";

const props = withDefaults(
  defineProps<{
    title?: string;
    code?: string;
    variants?: string[];
    severities?: string[];
    sizes?: string[];
    toggles?: Array<"disabled" | "invalid" | "fluid" | "raised" | "loading">;
    defaultVariant?: string;
    defaultSeverity?: string;
    defaultSize?: string;
  }>(),
  {
    title: "Live Preview",
    code: "",
    defaultVariant: "solid",
    defaultSeverity: "primary",
    defaultSize: "md",
  }
);

const activeTab = ref<"preview" | "code">("preview");
const copied = ref(false);

const state = reactive({
  variant: props.defaultVariant,
  severity: props.defaultSeverity,
  size: props.defaultSize,
  disabled: false,
  invalid: false,
  fluid: false,
  raised: false,
  loading: false,
});

const hasControls = computed(
  () =>
    Boolean(props.variants?.length) ||
    Boolean(props.severities?.length) ||
    Boolean(props.sizes?.length) ||
    Boolean(props.toggles?.length)
);

const slotAttrs = computed(() => {
  const attrs: Record<string, string | boolean | undefined> = {};
  if (props.variants?.length) attrs["data-variant"] = state.variant;
  if (props.severities?.length) attrs["data-severity"] = state.severity;
  if (props.sizes?.length) attrs["data-size"] = state.size;
  if (state.disabled) {
    attrs["data-disabled"] = "true";
    attrs["aria-disabled"] = "true";
    attrs.disabled = true;
  }
  if (state.invalid) attrs["aria-invalid"] = "true";
  if (state.fluid) attrs["data-fluid"] = "true";
  if (state.raised) attrs["data-raised"] = "true";
  if (state.loading) attrs["data-loading"] = "true";
  return attrs;
});

const displayCode = computed(() => {
  if (!props.code) return "";
  if (!hasControls.value) return props.code;
  const attrParts: string[] = [];
  if (props.variants?.length) attrParts.push(`data-variant="${state.variant}"`);
  if (props.severities?.length) attrParts.push(`data-severity="${state.severity}"`);
  if (props.sizes?.length) attrParts.push(`data-size="${state.size}"`);
  if (state.disabled) attrParts.push(`data-disabled="true" aria-disabled="true"`);
  if (state.invalid) attrParts.push(`aria-invalid="true"`);
  if (state.fluid) attrParts.push(`data-fluid="true"`);
  if (state.raised) attrParts.push(`data-raised="true"`);
  if (state.loading) attrParts.push(`data-loading="true"`);
  return props.code.replace(
    /(\bclass="[^"]+")([^>]*)(>)/,
    `$1 ${attrParts.join(" ")}$3`
  );
});

async function copyCode() {
  if (!displayCode.value) return;
  try {
    await navigator.clipboard?.writeText(displayCode.value);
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
      <strong>{{ title }}</strong>
      <div class="vp-demo-tabs">
        <button
          type="button"
          class="vp-demo-tab"
          :data-active="activeTab === 'preview'"
          @click="activeTab = 'preview'"
        >
          Preview
        </button>
        <button
          v-if="code"
          type="button"
          class="vp-demo-tab"
          :data-active="activeTab === 'code'"
          @click="activeTab = 'code'"
        >
          Code
        </button>
        <button v-if="code" type="button" class="vp-demo-tab" @click="copyCode">
          {{ copied ? "Copied!" : "Copy" }}
        </button>
      </div>
    </div>

    <div v-if="hasControls && activeTab === 'preview'" class="vp-demo-controls">
      <label v-if="variants?.length">
        Variant
        <select v-model="state.variant">
          <option v-for="v in variants" :key="v" :value="v">{{ v }}</option>
        </select>
      </label>
      <label v-if="severities?.length">
        Severity
        <select v-model="state.severity">
          <option v-for="s in severities" :key="s" :value="s">{{ s }}</option>
        </select>
      </label>
      <label v-if="sizes?.length">
        Size
        <select v-model="state.size">
          <option v-for="sz in sizes" :key="sz" :value="sz">{{ sz }}</option>
        </select>
      </label>
      <label v-for="t in toggles ?? []" :key="t">
        <input v-model="state[t]" type="checkbox" />
        {{ t }}
      </label>
    </div>

    <div
      v-show="activeTab === 'preview'"
      class="vp-bestiary-stage"
      v-bind="previewThemeAttrs(selectedTheme)"
    >
      <slot :attrs="slotAttrs" :state="state" />
    </div>

    <pre v-if="code && activeTab === 'code'" class="vp-demo-code"><code>{{ displayCode }}</code></pre>
  </div>
</template>
