# appSelect 组件文档

## 组件概述

appSelect 是一个基于 Vue 3 和 uni-app 开发的通用下拉选择组件，支持本地过滤和远程搜索功能，具有良好的跨平台兼容性和用户体验。

## 特性

- ✅ 支持双向数据绑定
- ✅ 本地过滤功能
- ✅ 远程搜索功能
- ✅ 清除选择
- ✅ 禁用状态
- ✅ 自定义占位符
- ✅ 多种尺寸选择
- ✅ 加载状态显示
- ✅ 无结果状态提示
- ✅ 跨平台兼容

## 基本用法

### 引入组件

```vue
<template>
  <app-select v-model="selectedValue" :options="options" placeholder="请选择" />
</template>

<script setup>
import { ref } from "vue";
import appSelect from "@/components/appSelect/index.vue";

const selectedValue = ref("");
const options = ref([
  { label: "选项1", value: "option1" },
  { label: "选项2", value: "option2" },
  { label: "选项3", value: "option3" },
]);
</script>
```

## 属性

| 属性名       | 类型                                 | 默认值                    | 说明                                |
| ------------ | ------------------------------------ | ------------------------- | ----------------------------------- |
| modelValue   | any                                  | -                         | 绑定值                              |
| options      | Option[]                             | []                        | 选项列表                            |
| placeholder  | string                               | "请选择"                  | 占位符文本                          |
| clearable    | boolean                              | false                     | 是否可清除                          |
| filterable   | boolean                              | false                     | 是否可搜索过滤                      |
| disabled     | boolean                              | false                     | 是否禁用                            |
| size         | string                               | "default"                 | 尺寸，可选值：large、default、small |
| name         | string                               | ""                        | 原生 input 标签的 name 属性         |
| remote       | boolean                              | false                     | 是否启用远程搜索                    |
| remoteMethod | (query: string) => Promise<Option[]> | () => Promise.resolve([]) | 远程搜索方法                        |

### Option 类型

```typescript
interface Option {
  label: string; // 显示文本
  value: any; // 对应值
}
```

## 事件

| 事件名            | 说明                          | 回调参数              |
| ----------------- | ----------------------------- | --------------------- |
| update:modelValue | 绑定值变化时触发              | 变化后的值            |
| change            | 选中项变化时触发              | 选中的选项对象或 null |
| visible-change    | 下拉框显示/隐藏状态变化时触发 | 显示状态 (boolean)    |

## 远程搜索

### 基本用法

```vue
<template>
  <app-select
    v-model="selectedValue"
    :options="[]"
    :remote="true"
    :remote-method="handleRemoteSearch"
    filterable
    placeholder="请输入关键词搜索"
  />
</template>

<script setup>
import { ref } from "vue";

const selectedValue = ref("");

// 远程搜索方法
const handleRemoteSearch = async (query) => {
  // 模拟 API 请求
  return new Promise((resolve) => {
    setTimeout(() => {
      // 模拟搜索结果
      const results = [
        { label: `搜索结果1: ${query}`, value: `result1_${query}` },
        { label: `搜索结果2: ${query}`, value: `result2_${query}` },
        { label: `搜索结果3: ${query}`, value: `result3_${query}` },
      ];
      resolve(results);
    }, 800);
  });
};
</script>
```

### 注意事项

1. 启用远程搜索时，建议将 `options` 设置为空数组
2. 远程搜索方法必须返回一个 Promise
3. 搜索过程中会显示加载状态
4. 无结果时会显示"暂无匹配结果"提示

## 高级用法

### 可搜索且可清除

```vue
<app-select v-model="value" :options="options" filterable clearable placeholder="请选择或搜索" />
```

### 不同尺寸

```vue
<!-- 大尺寸 -->
<app-select v-model="value" :options="options" size="large" />

<!-- 默认尺寸 -->
<app-select v-model="value" :options="options" size="default" />

<!-- 小尺寸 -->
<app-select v-model="value" :options="options" size="small" />
```

### 禁用状态

```vue
<app-select v-model="value" :options="options" disabled />
```

## 样式说明

组件使用 scoped CSS 确保样式隔离，主要类名包括：

- `.app-select`: 组件根容器
- `.app-select-trigger`: 选择器触发器
- `.app-select-input`: 搜索输入框
- `.app-select-dropdown`: 下拉菜单
- `.app-select-option`: 选项
- `.app-select-dropdown__loading`: 加载状态
- `.app-select-dropdown__empty`: 无结果状态

## 跨平台兼容性

组件基于 uni-app 开发，支持以下平台：

- H5
- 微信小程序
- 支付宝小程序
- 百度小程序
- 头条小程序
- QQ小程序
- App Plus

## 常见问题

### 远程搜索不生效

请检查：

1. 是否已设置 `remote: true`
2. `remoteMethod` 是否正确返回 Promise
3. 搜索结果是否符合 Option 类型

### 样式不符合预期

可以通过覆盖组件的 CSS 类来自定义样式，但建议谨慎修改以保持跨平台兼容性。

### 点击外部无法关闭下拉框

组件依赖全局的 `clickOutside` 事件，请确保在 App.vue 中正确实现了该事件：

```vue
// App.vue
<script setup>
const handleGlobalClick = () => {
  uni.$emit("clickOutside");
};

onMounted(() => {
  document.addEventListener("click", handleGlobalClick);
});

onUnmounted(() => {
  document.removeEventListener("click", handleGlobalClick);
});
</script>
```

## 更新日志

### v1.0.0

- 初始版本发布
- 支持基本选择功能
- 支持本地过滤
- 支持远程搜索

## 贡献

欢迎提交 Issue 和 Pull Request 来改进组件功能。

## 许可证

MIT License
