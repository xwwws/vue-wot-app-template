/**
 * 获取状态label
 * @param value
 * @param maps
 * @param debuggerFlag
 */
export const getMapsLabel = (value: any, maps: any[], debuggerFlag = false) => {
  if (debuggerFlag) {
  }
  if (!value) return "-";
  const result = maps.find((item) => item.value === value);
  if (result) {
    return result.label;
  } else {
    const err = new Error(`getMapsLabel failed, value: ${value}maps: `);
    console.warn(err);
    return value;
  }
};
