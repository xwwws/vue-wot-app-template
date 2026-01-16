import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
dayjs.extend(utc); // 激活 utc 插件
dayjs.extend(timezone); // 激活 timezone 插件

/**
 * dayjs 判断时间当前时间是否是东八区时间 工作日10:00 - 18:00
 * @param time 时间字符串
 * @returns
 */
export function getIsWorkTime(time) {
  const currentTime = dayjs().tz("Asia/Shanghai");
  const workStartTime = currentTime.set("hour", 10).set("minute", 0).set("second", 0);
  const workEndTime = currentTime.set("hour", 18).set("minute", 0).set("second", 0);
  const timeToCheck = dayjs(time).tz("Asia/Shanghai");
  return timeToCheck.isAfter(workStartTime) && timeToCheck.isBefore(workEndTime);
}
/**
 * 获取当前时区
 * @returns {number} 当前时区的小时偏移量
 */
export function getCurrentTimeZone() {
  const utcOffset = dayjs().utcOffset();
  // 示例：Asia/Shanghai 时区偏移量为 480（480 分钟 = 8 小时，即 UTC+8）
  // 转换为小时级偏移量
  const utcOffsetHour = utcOffset / 60;
  return utcOffsetHour;
}

export const getPlatform = () => {
  return uni.getSystemInfoSync().platform;
};
export const getAppVersion = () => {
  return uni.getSystemInfoSync().appWgtVersion;
};
export const getDeviceId = () => {
  return uni.getSystemInfoSync().deviceId;
};
export const isIOS = () => {
  return getPlatform() === "ios";
};
export const isAndroid = () => {
  return getPlatform() === "android";
};
export const getUniPlatForm = () => {
  return uni.getSystemInfoSync().uniPlatform;
};
export const getLocale = () => {
  const locale = uni.getLocale();
  return locale === "zh-Hans" ? "zh-CN" : locale;
};
