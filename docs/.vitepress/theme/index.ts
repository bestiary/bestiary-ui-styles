import { h } from "vue";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import "./custom.css";

import DemoBox from "./components/DemoBox.vue";
import FrameworkSwitcher from "./components/FrameworkSwitcher.vue";
import StackCode from "./components/StackCode.vue";
import ThemeBar from "./components/ThemeBar.vue";
import TokenPlayground from "./components/TokenPlayground.vue";

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      "nav-bar-content-after": () => h(FrameworkSwitcher),
    });
  },
  enhanceApp({ app }) {
    app.component("DemoBox", DemoBox);
    app.component("FrameworkSwitcher", FrameworkSwitcher);
    app.component("StackCode", StackCode);
    app.component("ThemeBar", ThemeBar);
    app.component("TokenPlayground", TokenPlayground);
  },
} satisfies Theme;
