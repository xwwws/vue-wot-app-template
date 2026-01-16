# ChooseAppFile 组件文档

## 1. 组件概述

ChooseAppFile 是一个基于 uni-app 框架开发的跨平台文件选择组件，支持在 H5 和 App 平台选择本地文件并返回文件信息。

## 2. 功能特性

- ✅ 跨平台支持（H5、App）
- ✅ 简单易用的按钮交互
- ✅ 自动处理不同平台的文件路径差异
- ✅ Base64 转本地路径功能（App 平台）
- ✅ 支持通过事件回调获取文件信息

## 3. 组件结构

### 3.1 模板结构

```vue
<template>
  <view class="main">
    <button class="selectBtn" size="default" type="primary" @click="renderJS.createFileInputDom">
      选择文件
    </button>
  </view>
</template>
```

### 3.2 逻辑结构

- 主逻辑层：处理文件信息的接收和转换
- RenderJS 层：负责创建 DOM 元素和处理文件选择

## 4. 使用方法

### 4.1 基本使用

```vue
<template>
  <ChooseAppFile @fileChange="handleFileChange" />
</template>

<script>
export default {
  methods: {
    handleFileChange(fileInfo) {
      console.log("选择的文件:", fileInfo);
      // fileInfo = {
      //   fileName: '文件名',
      //   filePath: '文件路径'
      // }
    },
  },
};
</script>
```

### 4.2 完整引入示例

```vue
<template>
  <view>
    <ChooseAppFile @fileChange="onFileChange" />
    <view v-if="selectedFile">
      <text>文件名：{{ selectedFile.fileName }}</text>
      <text>文件路径：{{ selectedFile.filePath }}</text>
    </view>
  </view>
</template>

<script>
import ChooseAppFile from "@/components/ChooseAppFile/index.vue";

export default {
  components: {
    ChooseAppFile,
  },
  data() {
    return {
      selectedFile: null,
    };
  },
  methods: {
    onFileChange(fileInfo) {
      this.selectedFile = fileInfo;
      console.log("获取到文件信息:", fileInfo);
      // 可以在这里进行文件上传等操作
    },
  },
};
</script>
```

## 5. API 说明

### 5.1 组件属性

无特殊属性

### 5.2 事件

| 事件名       | 说明               | 参数                                     |
| ------------ | ------------------ | ---------------------------------------- |
| `fileChange` | 文件选择完成后触发 | `{ fileName: string, filePath: string }` |

### 5.3 组件方法（内部使用）

#### `receiveRenderFile(result)`

- 接收 RenderJS 层传递的文件信息
- 根据不同平台处理文件路径

#### `base64toPath(base64, attachName)`

- 将 Base64 字符串转换为本地文件路径
- **App 平台专用**

#### `getSymbolAfterString(val, symbolStr)`

- 辅助方法：获取字符串中指定符号后的内容
- 用于处理 Base64 字符串前缀

## 6. 平台差异处理

### 6.1 H5 平台

- 使用原生 `input[type=file]` 元素
- 直接返回文件路径和名称

### 6.2 App 平台

- 使用 RenderJS 创建文件选择 DOM
- 将选择的文件转换为 Base64
- 通过 `base64toPath` 方法转换为本地文件路径
- 保存到应用私有目录 `_doc/chooseAppFile/`

## 7. 注意事项

1. **App 平台权限**：
   - 需要在 `manifest.json` 中配置文件读写权限
   - Android 平台需要 `android.permission.READ_EXTERNAL_STORAGE`
   - iOS 平台需要在 `info.plist` 中配置 `NSPhotoLibraryUsageDescription`

2. **文件存储路径**：
   - App 平台文件默认存储在 `_doc/chooseAppFile/` 目录
   - 可以根据需要修改 `base64toPath` 方法中的路径

3. **文件大小限制**：
   - 由于使用了 Base64 转换，过大的文件可能导致内存问题
   - 建议在使用时限制文件大小

4. **RenderJS 限制**：
   - RenderJS 层不能直接操作 uni-app 的 API
   - 通过 `ownerVm.callMethod` 与主逻辑层通信

## 8. 与 uniUtils.ts 的关系

该组件可以与 `src/utils/uniUtils.ts` 中的文件选择功能配合使用：

- `uniUtils.ts` 提供了更通用的 `selectFiles` 函数
- ChooseAppFile 组件封装了更具体的 UI 交互
- 两者可以根据项目需求选择使用

## 9. 版本信息

- 作者：unknown
- 创建日期：unknown
- 版本：1.0.0

## 10. 更新日志

暂无
