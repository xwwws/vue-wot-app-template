<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from "vue";

// 定义组件属性
interface Option {
  label: string;
  value: any;
}

const props = withDefaults(
  defineProps<{
    modelValue: any;
    options: Option[];
    placeholder?: string;
    clearable?: boolean;
    filterable?: boolean;
    disabled?: boolean;
    size?: "large" | "default" | "small";
    name?: string;
    remote?: boolean;
    remoteMethod?: (query: string) => Promise<Option[]>;
  }>(),
  {
    placeholder: "     ",
    clearable: false,
    filterable: false,
    disabled: false,
    size: "default",
    name: "",
    remote: false,
    remoteMethod: () => Promise.resolve([]),
  },
);

// 定义事件
const emit = defineEmits<{
  "update:modelValue": [value: any];
  change: [option: Option | null];
  "visible-change": [visible: boolean];
}>();

// 组件状态
const isDropdownVisible = ref(false);
const inputValue = ref("");
const inputPlaceholder = ref("");
const filteredOptions = ref<Option[]>(props.options);
const dropdownPosition = ref("bottom");
const dropdownRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLElement | null>(null);
const selectRef = ref<HTMLElement | null>(null);
const loading = ref(false);

// 计算选中的选项
const selectedOption = computed(() => {
  return props.options.find((option) => option.value === props.modelValue);
});

// 计算是否可以清除
const canClear = computed(() => {
  return props.clearable && !props.disabled && selectedOption.value;
});

// 计算是否可以点击
const canClick = computed(() => {
  return !props.disabled;
});

// 过滤选项
const filterOptions = async () => {
  if (!props.filterable) {
    filteredOptions.value = props.options;
    return;
  }

  // 如果没有输入值，显示所有选项
  if (!inputValue.value) {
    filteredOptions.value = props.remote ? [] : props.options;
    return;
  }

  // 如果启用远程搜索
  if (props.remote) {
    try {
      loading.value = true;
      const results = await props.remoteMethod!(inputValue.value);
      filteredOptions.value = results;
    } catch (error) {
      console.error("远程搜索失败:", error);
      filteredOptions.value = [];
    } finally {
      loading.value = false;
    }
  } else {
    // 本地过滤
    const filterValue = inputValue.value.toLowerCase();
    filteredOptions.value = props.options.filter((option) =>
      option.label.toLowerCase().includes(filterValue),
    );
  }
};

// 监听输入变化
watch(
  () => props.modelValue,
  () => {
    inputPlaceholder.value =
      props.options.filter((option) => option.value === props.modelValue)[0]?.label || "";
  },
);
// 监听输入变化
watch(inputValue, () => {
  filterOptions();
});

// 监听选项变化
watch(
  () => props.options,
  (newOptions) => {
    // 只有在非远程搜索模式下才更新过滤后的选项
    if (!props.remote) {
      filteredOptions.value = newOptions;
      filterOptions();
    }
  },
  { deep: true },
);

// 监听远程属性变化
watch(
  () => [props.remote, props.remoteMethod],
  () => {
    filterOptions();
  },
  { deep: true },
);

// 切换下拉框显示状态
const toggleDropdown = () => {
  isDropdownVisible.value = !isDropdownVisible.value;
  emit("visible-change", isDropdownVisible.value);
};

// 关闭下拉框
const closeDropdown = () => {
  if (isDropdownVisible.value) {
    isDropdownVisible.value = false;
    emit("visible-change", false);
  }
};

// 延迟关闭下拉框
const delayCloseDropdown = () => {
  (globalThis as any).setTimeout(() => {
    closeDropdown();
  }, 200);
};

// 选择选项
const selectOption = (option: Option) => {
  inputPlaceholder.value = option.label;
  inputValue.value = "";
  emit("update:modelValue", option.value);
  emit("change", option);
  closeDropdown();
};

// 清除选择
const clearSelection = () => {
  if (!canClear.value) return;
  emit("update:modelValue", null);
  emit("change", null);
};

// 点击外部关闭下拉框
const handleClickOutside = () => {
  closeDropdown();
};

// 监听点击事件（处理外部点击关闭）
const initClickOutsideListener = () => {
  // 使用uni.$on监听全局点击事件，确保跨平台兼容性
  uni.$on("clickOutside", handleClickOutside);
};

// 移除点击事件监听
const removeClickOutsideListener = () => {
  uni.$off("clickOutside", handleClickOutside);
};

// 生命周期钩子
onMounted(() => {
  initClickOutsideListener();
});

onBeforeUnmount(() => {
  removeClickOutsideListener();
  closeDropdown();
});
</script>

<template>
  <view ref="selectRef" class="app-select">
    <!-- 选择器触发器 -->
    <view
      ref="triggerRef"
      class="app-select-trigger"
      :class="{
        'is-disabled': disabled,
        'is-open': isDropdownVisible,
        'is-clearable': clearable,
        [`app-select--${size}`]: size,
      }"
      @click.stop="toggleDropdown"
    >
      <!-- 显示文本或输入框 -->
      <template v-if="filterable">
        <input
          v-model="inputValue"
          type="text"
          :placeholder="inputPlaceholder || placeholder"
          :disabled="disabled"
          class="app-select-input"
          @blur="delayCloseDropdown"
        />
      </template>
      <template v-else>
        <span v-if="!selectedOption" class="app-select__placeholder">
          &nbsp;{{ placeholder }}
        </span>
        <span v-else class="app-select__label">
          {{ selectedOption.label }}
        </span>
      </template>

      <!-- 清除按钮 -->
      <view v-if="canClear" class="app-select__clear" @click.stop="clearSelection">
        <wd-icon name="close" size="14" color="#999" />
      </view>

      <!-- 下拉箭头 -->
      <view v-if="!canClear" class="app-select__caret" :class="{ 'is-rotated': isDropdownVisible }">
        <wd-icon name="arrow-down" size="16" color="#999" />
      </view>
    </view>

    <!-- 下拉菜单 -->
    <view
      v-if="isDropdownVisible"
      ref="dropdownRef"
      class="app-select-dropdown"
      :class="{
        'app-select-dropdown--top': dropdownPosition === 'top',
        'app-select-dropdown--bottom': dropdownPosition === 'bottom',
      }"
    >
      <!-- 加载状态 -->
      <view v-if="loading" class="app-select-dropdown__loading">
        <wd-icon name="loading" size="20" color="#1989fa" />
        <span>加载中...</span>
      </view>
      <!-- 无结果状态 -->
      <view v-else-if="filteredOptions.length === 0" class="app-select-dropdown__empty">
        <span>暂无匹配结果</span>
      </view>
      <!-- 选项列表 -->
      <view v-else class="app-select-dropdown__wrap">
        <view
          v-for="option in filteredOptions"
          :key="option.value"
          class="app-select-option"
          :class="{
            'is-selected': option.value === modelValue,
          }"
          @click.stop="selectOption(option)"
        >
          {{ option.label }}
          <wd-icon v-if="option.value === modelValue" name="success" size="16" color="#1989fa" />
        </view>
      </view>
    </view>
  </view>
</template>

<style scoped lang="scss">
.app-select {
  position: relative;
  display: inline-block;
  width: 100%;
  max-width: 100%;
}

.app-select-trigger {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8rpx 16rpx;
  cursor: pointer;
  background-color: #fff;
  border: 1px solid #e6e6e6;
  border-radius: 8rpx;
  transition: all 0.3s;

  &:hover:not(.is-disabled) {
    border-color: #c0c4cc;
  }

  &.is-open {
    border-color: #1989fa;
    box-shadow: 0 0 0 2px rgba(25, 137, 250, 0.2);
  }

  &.is-disabled {
    cursor: not-allowed;
    background-color: #f5f7fa;
    opacity: 0.5;
  }

  &.is-clearable {
    padding-right: 32rpx;
  }
}

.app-select--large {
  padding: 12rpx 16rpx;
}

.app-select--small {
  padding: 4rpx 12rpx;
}

.app-select-input {
  flex: 1;
  width: 100%;
  font-size: 28rpx;
  color: #303133;
  outline: none;
  background: transparent;
  border: none;

  &::placeholder {
    color: #c0c4cc;
  }
}

.app-select__placeholder {
  font-size: 28rpx;
  color: #c0c4cc;
}

.app-select__label {
  font-size: 28rpx;
  color: #303133;
}

.app-select__clear {
  position: absolute;
  top: 50%;
  right: 16rpx;
  cursor: pointer;
  transform: translateY(-50%);

  &:hover {
    color: #606266;
  }
}

.app-select__caret {
  position: absolute;
  top: 50%;
  right: 16rpx;
  transform: translateY(-50%);
  transition: transform 0.3s;

  &.is-rotated {
    transform: translateY(-50%) rotate(180deg);
  }
}

/* 下拉菜单 */
.app-select-dropdown {
  position: absolute;
  z-index: 1000;
  min-width: 100%;
  margin-top: 4rpx;
  overflow: hidden;
  background-color: #fff;
  border-radius: 8rpx;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  transition: all 0.3s;

  &--top {
    margin-top: 0;
    margin-bottom: 4rpx;
  }
}

.app-select-dropdown__wrap {
  max-height: 300rpx;
  overflow-y: auto;
}

/* 加载状态 */
.app-select-dropdown__loading {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20rpx;
  font-size: 28rpx;
  color: #909399;

  span {
    margin-left: 8rpx;
  }
}

/* 无结果状态 */
.app-select-dropdown__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20rpx;
  font-size: 28rpx;
  color: #909399;
}

.app-select-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12rpx 16rpx;
  font-size: 28rpx;
  color: #303133;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f5f7fa;
  }

  &.is-selected {
    color: #1989fa;
    background-color: #ecf5ff;
  }
}
</style>
