/**
 * 页面跳转工具函数
 * 封装 uniapp 导航相关 API，提供更便捷的参数传递方式
 */

/**
 * 保留当前页面，跳转到应用内的某个页面
 * @param url 页面路径
 * @param params 传递的参数对象
 * @param options 其他配置项
 * @returns Promise<any>
 */
// export const navigateTo = (url: string, params?: Record<string, any>, options?: UniApp.NavigateToOptions): Promise<any> => {
//   return new Promise((resolve, reject) => {
//     // 构建带参数的 URL
//     const fullUrl = buildUrlWithParams(url, params);
//
//     uni.navigateTo({
//       url: fullUrl,
//       ...options,
//       success: (res) => resolve(res),
//       fail: (err) => reject(err),
//     });
//   });
// };

let isNavigating = false;
let lastNavigateTime = 0;
const DEFAULT_DEBOUNCE_TIME = 500; // 默认防抖时间500ms

/**
 * 带全局防抖的路由跳转
 */
export const navigateTo = (
  url: string,
  params?: Record<string, any>,
  options?: UniApp.NavigateToOptions,
): Promise<any> => {
  return new Promise((resolve, reject) => {
    const now = Date.now();

    // 防抖检查
    if (isNavigating || now - lastNavigateTime < DEFAULT_DEBOUNCE_TIME) {
      // console.warn('路由跳转防抖：操作过于频繁');
      reject(new Error("操作过于频繁，请稍后再试"));
      return;
    }

    isNavigating = true;
    lastNavigateTime = now;

    // 构建URL
    const fullUrl = buildUrlWithParams(url, params);

    uni.navigateTo({
      url: fullUrl,
      ...options,
      success: (res) => {
        isNavigating = false;
        resolve(res);
      },
      fail: (err) => {
        isNavigating = false;
        reject(err);
      },
      complete: () => {
        // 防抖时间结束后重置状态
        setTimeout(() => {
          isNavigating = false;
        }, DEFAULT_DEBOUNCE_TIME);
      },
    });
  });
};

/**
 * 关闭当前页面，跳转到应用内的某个页面
 * @param url 页面路径
 * @param params 传递的参数对象
 * @param options 其他配置项
 * @returns Promise<any>
 */
export const redirectTo = (
  url: string,
  params?: Record<string, any>,
  options?: UniApp.RedirectToOptions,
): Promise<any> => {
  return new Promise((resolve, reject) => {
    const fullUrl = buildUrlWithParams(url, params);

    uni.redirectTo({
      url: fullUrl,
      ...options,
      success: (res) => resolve(res),
      fail: (err) => reject(err),
    });
  });
};

/**
 * 关闭所有页面，打开到应用内的某个页面
 * @param url 页面路径
 * @param params 传递的参数对象
 * @param options 其他配置项
 * @returns Promise<any>
 */
export const reLaunch = (
  url: string,
  params?: Record<string, any>,
  options?: UniApp.ReLaunchOptions,
): Promise<any> => {
  return new Promise((resolve, reject) => {
    const fullUrl = buildUrlWithParams(url, params);

    uni.reLaunch({
      url: fullUrl,
      ...options,
      success: (res) => resolve(res),
      fail: (err) => reject(err),
    });
  });
};

/**
 * 跳转到 tabBar 页面，并关闭其他所有非 tabBar 页面
 * @param url 页面路径
 * @param options 其他配置项
 * @returns Promise<any>
 */
export const switchTab = (url: string, options?: UniApp.SwitchTabOptions): Promise<any> => {
  return new Promise((resolve, reject) => {
    // switchTab 不支持带参数跳转，所以直接使用 url
    uni.switchTab({
      url,
      ...options,
      success: (res) => resolve(res),
      fail: (err) => reject(err),
    });
  });
};

/**
 * 关闭当前页面，返回上一页面或多级页面
 * @param delta 返回的页面数
 * @param options 其他配置项
 * @returns Promise<any>
 */
export const navigateBack = (
  delta: number = 1,
  options?: UniApp.NavigateBackOptions,
): Promise<any> => {
  return new Promise((resolve, reject) => {
    uni.navigateBack({
      delta,
      ...options,
      success: (res) => resolve(res),
      fail: (err) => reject(err),
    });
  });
};

/**
 * 构建带参数的 URL
 * @param url 基础 URL
 * @param params 参数对象
 * @returns 构建后的完整 URL
 */
const buildUrlWithParams = (url: string, params?: Record<string, any>): string => {
  if (!params || Object.keys(params).length === 0) {
    return url;
  }

  // 判断 URL 是否已经包含查询参数
  const hasQuery = url.includes("?");
  let fullUrl = url;

  // 遍历参数对象，添加到 URL
  Object.keys(params).forEach((key, index) => {
    // 处理参数值
    let value = params[key];
    // 如果是对象或数组，进行 JSON 序列化
    if (typeof value === "object" && value !== null) {
      value = JSON.stringify(value);
    }

    // 添加参数分隔符
    const separator = hasQuery && index === 0 ? "&" : index === 0 ? "?" : "&";
    fullUrl += `${separator}${encodeURIComponent(key)}=${encodeURIComponent(value as string)}`;
  });

  return fullUrl;
};

/**
 * 获取页面传递的参数
 * @returns 页面参数对象
 */
export const getPageParams = (): Record<string, any> => {
  // 获取当前页面栈
  const pages = getCurrentPages();
  if (pages.length === 0) {
    return {};
  }

  // 获取当前页面并使用类型断言访问 options
  const currentPage = pages[pages.length - 1] as any;
  const options = currentPage.options || {};

  // 处理 JSON 序列化的参数
  const params: Record<string, any> = {};
  Object.keys(options).forEach((key) => {
    const value = options[key];
    // 尝试解析 JSON 字符串
    if (
      typeof value === "string" &&
      ((value.startsWith("{") && value.endsWith("}")) ||
        (value.startsWith("[") && value.endsWith("]")))
    ) {
      try {
        params[key] = JSON.parse(value);
      } catch {
        // 如果解析失败，保留原始字符串
        params[key] = value;
      }
    } else {
      params[key] = value;
    }
  });

  return params;
};

/**
 * 核心解码逻辑：支持解析查询参数字符串 或 直接处理参数对象（解码其中的URL编码值）
 * @param input 纯查询参数字符串（如 "name=张三&age=20"）或参数对象
 * @returns 解析/处理后的参数对象
 */
export const parseQueryString = (input: string | Record<string, any>): Record<string, any> => {
  // 场景1：输入是对象 → 解码对象中的URL编码值 + 尝试JSON解析
  if (typeof input === "object" && input !== null) {
    const processedObj: Record<string, any> = {};
    Object.entries(input).forEach(([key, value]) => {
      // 跳过空值（可选，根据业务调整）
      if (value === undefined || value === null) {
        processedObj[key] = value;
        return;
      }
      // 统一转为字符串处理（处理数字/布尔等原始类型）
      const valueStr = String(value);
      let decodedValue: any;

      try {
        // 第一步：URL解码
        decodedValue = decodeURIComponent(valueStr);
      } catch (e) {
        // 若解码失败（如非URL编码字符串），使用原始值
        decodedValue = valueStr;
      }

      try {
        // 第二步：尝试JSON解析（还原对象/数组）
        processedObj[key] = JSON.parse(decodedValue);
      } catch (e) {
        // 解析失败 → 使用URL解码后的值
        processedObj[key] = decodedValue;
      }
    });
    return processedObj;
  }

  // 场景2：输入是字符串 → 按原有逻辑解析查询参数
  const queryStr = input as string;
  if (!queryStr || queryStr.trim() === "") return {};

  const params: Record<string, any> = {};
  const paramPairs = queryStr.split("&");

  paramPairs.forEach((pair) => {
    if (!pair) return;
    const [keyPart, ...valueParts] = pair.split("=");
    const key = decodeURIComponent(keyPart);
    const valueStr = valueParts.join("=");
    let decodedValue: any;

    try {
      decodedValue = decodeURIComponent(valueStr);
    } catch (e) {
      decodedValue = valueStr;
    }

    try {
      params[key] = JSON.parse(decodedValue);
    } catch (e) {
      params[key] = decodedValue;
    }
  });

  return params;
};

/**
 * 页面跳转工具类，提供便捷的导航方法
 */
export const pageHelper = {
  navigateTo,
  redirectTo,
  reLaunch,
  switchTab,
  navigateBack,
  getPageParams,
  parseQueryString,
};
