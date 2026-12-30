import { ref } from "vue";

export type DocStack = "html" | "vite" | "vue" | "react" | "ssr";
export type PreviewTheme = "default" | "dark" | "high-contrast" | "compact";

export const DOC_STACKS: Array<{ id: DocStack; label: string }> = [
  { id: "html", label: "HTML / CDN" },
  { id: "vite", label: "Vite (JS/TS)" },
  { id: "vue", label: "Vue 3" },
  { id: "react", label: "React" },
  { id: "ssr", label: "SSR (PHP / Django / Go)" },
];

export const PREVIEW_THEMES: Array<{ id: PreviewTheme; label: string }> = [
  { id: "default", label: "Default" },
  { id: "dark", label: "Dark" },
  { id: "high-contrast", label: "High-Contrast" },
  { id: "compact", label: "Compact" },
];

const STACK_KEY = "bestiary-docs-stack";
const THEME_KEY = "bestiary-docs-preview-theme";

export const selectedStack = ref<DocStack>("html");
export const selectedTheme = ref<PreviewTheme>("default");

let initialized = false;

export function initDocState(vpIsDark?: boolean): void {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  const savedStack = window.localStorage.getItem(STACK_KEY) as DocStack | null;
  if (savedStack && DOC_STACKS.some((s) => s.id === savedStack)) {
    selectedStack.value = savedStack;
  }

  const savedTheme = window.localStorage.getItem(THEME_KEY) as PreviewTheme | null;
  if (savedTheme && PREVIEW_THEMES.some((t) => t.id === savedTheme)) {
    selectedTheme.value = savedTheme;
  } else if (vpIsDark) {
    selectedTheme.value = "dark";
  }
}

export function setDocStack(stack: DocStack): void {
  selectedStack.value = stack;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STACK_KEY, stack);
  }
}

export function setPreviewTheme(theme: PreviewTheme): void {
  selectedTheme.value = theme;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(THEME_KEY, theme);
  }
}

export function previewThemeAttrs(theme: PreviewTheme): Record<string, string> {
  if (theme === "dark") return { "data-theme": "dark" };
  if (theme === "high-contrast") return { "data-theme": "light", "data-contrast": "high" };
  if (theme === "compact") return { "data-theme": "light", "data-density": "compact" };
  return { "data-theme": "light" };
}

export function previewThemeAttrLabel(theme: PreviewTheme): string {
  if (theme === "dark") return 'data-theme="dark"';
  if (theme === "high-contrast") return 'data-theme="light" data-contrast="high"';
  if (theme === "compact") return 'data-theme="light" data-density="compact"';
  return 'data-theme="light"';
}
