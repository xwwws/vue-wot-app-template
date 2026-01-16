<script setup lang="ts">
import { onLaunch, onShow, onHide } from "@dcloudio/uni-app";
import { ref, onMounted, onUnmounted } from "vue";
import { getToken } from "@/utils/storage";

import { Locale } from "wot-design-uni";
// 引入英文语言包
import zhCN from "wot-design-uni/locale/lang/zh-CN";
import enUS from "wot-design-uni/locale/lang/en-US";
import ruRU from "wot-design-uni/locale/lang/ru-RU";

const language = ref(uni.getStorageSync("locale") || "zh-CN");
const languageInit = () => {
  switch (language.value) {
    case "ru-RU":
      Locale.use("ru-RU", ruRU);
      break;
    default:
      Locale.use("zh-CN", zhCN);
  }
};

Locale.use("");

const isLogin = () => {
  navigateToHome();
};

const navigateToHome = () => {
  uni.reLaunch({
    url: "/pages/login/login",
    success: () => {
      closeSplashscreen();
    },
  });
};

const closeSplashscreen = () => {
  // #ifdef APP-PLUS
  plus.navigator.closeSplashscreen();
  // #endif
};

onLaunch(() => {
  languageInit();
  isLogin();
});

onMounted(() => {
  // 在页面上添加点击事件监听
});

onUnmounted(() => {
  // 移除点击事件监听
});

onShow(() => {});
onHide(() => {});
</script>
<style>
page {
  background-color: #f6f6f6;
}

/* #ifndef APP-PLUS-NVUE || APP-NVUE */
/* #endif */
</style>
