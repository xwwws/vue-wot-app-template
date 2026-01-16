<template>
  <web-view :src="url" />
</template>

<script lang="ts" setup>
import { onLoad } from "@dcloudio/uni-app";
import { ref } from "vue";

const urls = [
  "http://www.appNickName.cn/yinsi/platform-privacy.html",
  "http://www.appNickName.cn/yinsi/platform-service.html",
  "https://www.appNickName.cn/yinsi/personal-collection-list.html",
  "https://www.appNickName.cn/yinsi/personal-shared-list.html",
];
const url = ref("");
onLoad((options: any) => {
  if (options.type == "agreement") {
    url.value = urls[options.idx];
  }
});
</script>

<style></style>
