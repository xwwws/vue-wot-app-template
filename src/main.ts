import { createSSRApp } from "vue";
import App from "./App.vue";
import "@/utils/request/request";
import "uno.css";
import "@/static/style/var.scss";
import "@/static/style/base.scss";
import "@/static/style/flexStyle.scss";
import "@/static/style/layoutStyle.scss";

import { setupStore } from "@/store";
import * as Pinia from "pinia";

import VueI18n from "@/locale";

export function createApp() {
  // 先设置 z-paging 配置
  const app = createSSRApp(App);
  app.use(VueI18n);
  setupStore(app);
  return {
    app,
    Pinia,
  };
}
