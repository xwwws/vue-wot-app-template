const TOKEN_KEY = "app-token";

// 设置 token
export function setToken(token: string) {
  uni.setStorageSync(TOKEN_KEY, token);
}

// 获取 token
export function getToken(): string {
  return uni.getStorageSync(TOKEN_KEY) || "";
}

// 清除 token
export function clearToken() {
  uni.removeStorageSync(TOKEN_KEY);
}

// 清除所有缓存
export function clearAllCaches() {
  uni.clearStorageSync();
  uni.setStorageSync("app_installed", "1");
  uni.setStorageSync("privacy_agreed", true);
}

// 清除所有缓存信息
export function clearAll() {
  clearToken();
}
