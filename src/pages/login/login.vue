<script setup lang="ts">
import { ref, onMounted, defineOptions, nextTick } from "vue";
import Index from "@/components/ChooseAppFile/index.vue";
import ChooseAppFile from "@/components/ChooseAppFile/index.vue";
import { login } from "@/api/login";
import { uploadFile } from "@/utils/request/uploadFile";

defineOptions({ name: "login" });

const props = withDefaults(defineProps<{}>(), {});

const handleClick = async () => {
  const res = await login({ a: 123 });
  console.log(res);
};
const readFile = async (file) => {
  console.log("文件内容", file);
  const res = await uploadFile({
    url: "/common/newUploadSingleFile",
    filePath: file.filePath,
    name: file.name,
    formData: { a: 123 },
  });
  console.log("上传文件结果", res);
};
</script>

<template>
  <view class="top h-md">asdfasdf</view>
  <view class="flex mb-4">
    <ChooseAppFile @fileChange="readFile">
      <wd-button>选择文件</wd-button>
    </ChooseAppFile>
  </view>
  <view class="flex mb-4">
    <wd-button @click="handleClick">登录</wd-button>
  </view>
</template>

<style scoped lang="scss">
.top {
}

.login {
}
</style>
