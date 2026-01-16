/**
 * 清理数字字符串
 * @param {string} value - 输入的字符串
 * @param {Object} options - 配置选项
 * @param {boolean} options.allowDecimal - 是否允许小数，默认false
 * @param {number} options.maxDecimalPlaces - 最大小数位数，默认2
 * @param {boolean} options.allowNegative - 是否允许负数，默认false
 * @param {boolean} options.trimLeadingZeros - 是否去除前导零，默认true
 * @param {boolean} options.keepEmptyAsEmpty - 清空时是否保留为空字符串（而不是0），默认true
 * @returns {string} 清理后的数字字符串
 */
export function cleanNumberString(value, options = {}) {
  // 默认配置
  const defaultOptions = {
    allowDecimal: false,
    maxDecimalPlaces: 2,
    allowNegative: false,
    trimLeadingZeros: true,
    keepEmptyAsEmpty: true, // 新增：清空时保持为空字符串
  };

  const config = { ...defaultOptions, ...options };

  // 非字符串类型处理
  if (typeof value !== "string") {
    value = String(value || "");
  }

  // 去除首尾空格
  let cleaned = value.trim();

  // 处理负数符号
  let isNegative = false;
  if (config.allowNegative && cleaned.startsWith("-")) {
    isNegative = true;
    cleaned = cleaned.substring(1);
  }

  // 如果清空后为空字符串，根据配置返回空字符串或"0"
  if (cleaned === "") {
    return config.keepEmptyAsEmpty ? "" : "0";
  }

  // 根据是否允许小数进行清理
  if (config.allowDecimal) {
    // 保留数字、小数点
    cleaned = cleaned.replace(/[^\d.]/g, "");

    // 如果清理后为空（全是非数字字符）
    if (cleaned === "") {
      return config.keepEmptyAsEmpty ? "" : "0";
    }

    // 只保留第一个小数点
    const parts = cleaned.split(".");
    if (parts.length > 1) {
      cleaned = parts[0] + "." + parts.slice(1).join("");
    }

    // 限制小数位数
    if (cleaned.includes(".")) {
      const [integerPart, decimalPart] = cleaned.split(".");
      if (decimalPart.length > config.maxDecimalPlaces) {
        cleaned = integerPart + "." + decimalPart.substring(0, config.maxDecimalPlaces);
      }
    }

    // 处理以小数点开头的情况
    if (cleaned.startsWith(".")) {
      cleaned = "0" + cleaned;
    }

    // 处理多个前导零
    if (cleaned.includes(".")) {
      const [integerPart, decimalPart] = cleaned.split(".");
      if (config.trimLeadingZeros && integerPart.length > 1) {
        const trimmedInteger = integerPart.replace(/^0+/, "");
        cleaned = (trimmedInteger || "0") + "." + decimalPart;
      }
    } else {
      // 整数部分去除前导零
      if (config.trimLeadingZeros) {
        cleaned = cleaned.replace(/^0+/, "");
        if (cleaned === "") {
          cleaned = "0";
        }
      }
    }
  } else {
    // 只保留数字
    cleaned = cleaned.replace(/[^\d]/g, "");

    // 如果清理后为空（全是非数字字符）
    if (cleaned === "") {
      return config.keepEmptyAsEmpty ? "" : "0";
    }

    // 去除前导零
    if (config.trimLeadingZeros) {
      cleaned = cleaned.replace(/^0+/, "");
      if (cleaned === "") {
        cleaned = "0";
      }
    }
  }

  // 重新添加负号（如果需要）
  if (isNegative && cleaned !== "0" && cleaned !== "") {
    cleaned = "-" + cleaned;
  }

  return cleaned;
}

/**
 * 将清理后的值设置到响应式对象中
 * @param {Object} reactiveObj - 响应式对象（如 ref 的 value）
 * @param {string} key - 对象的键
 * @param {string} value - 要设置的值
 * @param {Object} options - cleanNumberString 的配置选项
 */
export function setCleanedNumber(reactiveObj, key, value, options = {}) {
  if (!reactiveObj || typeof reactiveObj !== "object") {
    console.warn("setCleanedNumber: reactiveObj 必须是一个对象");
    return;
  }

  const cleanedValue = cleanNumberString(value, options);
  reactiveObj[key] = cleanedValue;

  return cleanedValue;
}
