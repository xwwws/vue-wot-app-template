import { defineConfig, presetUno } from "unocss";
import presetWeapp from "unocss-preset-weapp";

export default defineConfig({
  presets: [presetUno(), presetWeapp({})],
  rules: [
    // 可以添加自定义规则
  ],
  shortcuts: [{ btn: "text-white text-2xl bg-[#007AFF] rounded-full" }],
});
