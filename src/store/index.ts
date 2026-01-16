import type { App } from "vue";
import { createPinia, type PiniaPluginContext } from "pinia";
import { createPersistedState } from "pinia-plugin-persistedstate";
// 持久化配置
function createPersistUni() {
  return createPersistedState({
    storage: {
      getItem: uni.getStorageSync,
      setItem: uni.setStorageSync,
    },
  });
}
const pinia = createPinia();
pinia.use(createPersistUni());

// 全局注册 store
export function setupStore(app: App<Element>) {
  app.use(pinia);
}

export { pinia };
