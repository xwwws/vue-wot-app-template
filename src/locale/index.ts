//引入配置文件
import { createI18n } from "vue-i18n"; //引入vue-1i8n
import zhCN from "./zh";
import ruRU from "./ru";
import { getLocale } from "@/utils/utils";

//创建配置
const i18n = createI18n({
  locale: getLocale(),

  messages: {
    "zh-CN": zhCN,
    "ru-RU": ruRU,
  },
  legacy: false,
  globalInjection: true,
});
export default i18n;
