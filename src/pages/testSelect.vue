<script setup lang="ts">
import { ref, onMounted } from "vue";
import AppSelect from "@/components/AppSelect/index.vue";

// 测试选项数据
const options = ref([
  { label: "选项一", value: 1 },
  { label: "选项二", value: 2 },
  { label: "选项三", value: 3 },
  { label: "选项四", value: 4 },
  { label: "选项五", value: 5 },
  { label: "选项六", value: 6 },
  { label: "选项七", value: 7 },
  { label: "选项八", value: 8 },
]);

// 绑定的值
const selectedValue = ref(null);

onMounted(() => {
  console.log("组件挂载完成 testSelect");
});
</script>

<template>
  <view class="test-page">
    <view class="container">
      <h1>下拉选择框组件测试</h1>

      <h2>基础使用</h2>
      <AppSelect v-model="selectedValue" :options="options" class="mb-6" />

      <h2>可清除</h2>
      <AppSelect v-model="selectedValue" :options="options" clearable class="mb-6" />

      <h2>可搜索</h2>
      <AppSelect v-model="selectedValue" :options="options" filterable class="mb-6" />

      <h2>禁用状态</h2>
      <AppSelect v-model="selectedValue" :options="options" placeholder="请选择" disabled />

      <h2>UnoCSS 动态颜色测试</h2>
      <div class="w-20 h-20 bg-[#ff0000] m-4">红色背景测试</div>
      <div class="w-20 h-20 bg-[#00ff00] m-4">绿色背景测试</div>
      <div class="w-20 h-20 bg-[#0000ff] m-4">蓝色背景测试</div>
    </view>
  </view>
</template>

<style scoped lang="scss">
.test-page {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.container {
  max-width: 300rpx;
  min-height: 100vh;
  padding: 16rpx;
  margin: 0 auto;
  background-color: #fff;
}

h1 {
  margin-bottom: 16rpx;
  font-size: 32rpx;
  font-weight: bold;
}

h2 {
  margin-bottom: 8rpx;
  font-size: 28rpx;
  font-weight: 500;
}

.mb-6 {
  margin-bottom: 24rpx;
}

.text-lg.text-blue-500 {
  font-size: 30rpx;
  color: #1989fa;
}
</style>
