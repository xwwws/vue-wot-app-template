// app-confusion.js
module.exports = {
  // 基本配置
  description: "UniApp 代码混淆配置 - 应用ID: __UNI__F6E9FE3",
  resource: false, // 资源混淆（设置为false，避免图片等资源问题）
  source: true, // 源码混淆

  // 混淆强度：1-3（1最弱，3最强）
  level: 2,

  // 压缩配置
  compress: true, // 压缩代码
  compact: true, // 紧凑输出

  // 保留的标识符（关键：必须包含UniApp运行所需的所有关键字）
  reserve: [
    // ========== UniApp 全局 API ==========
    "uni",
    "UniApp",
    "getApp",
    "getCurrentPages",
    "requirePlugin",

    // ========== 小程序平台对象 ==========
    "wx",
    "tt",
    "my",
    "swan",
    "qy",
    "jd",
    "ks",
    "qq",
    "xiaomi",

    // ========== Vue 3 核心 API ==========
    "Vue",
    "createApp",
    "ref",
    "reactive",
    "computed",
    "watch",
    "watchEffect",
    "onMounted",
    "onUnmounted",
    "onUpdated",
    "onBeforeMount",
    "onBeforeUnmount",
    "onBeforeUpdate",
    "onActivated",
    "onDeactivated",
    "defineProps",
    "defineEmits",
    "defineExpose",
    "withDefaults",
    "useSlots",
    "useAttrs",
    "useCssModule",
    "useCssVars",

    // ========== 模块系统 ==========
    "require",
    "exports",
    "module",
    "define",
    "import",
    "export",
    "__require",
    "__webpack_require__",
    "__webpack_exports__",
    "requirejs",
    "define.amd",
    "module.exports",

    // ========== 全局对象 ==========
    "global",
    "globalThis",
    "window",
    "self",
    "document",
    "navigator",
    "location",
    "history",
    "localStorage",
    "sessionStorage",

    // ========== JavaScript 内置对象 ==========
    "console",
    "JSON",
    "Promise",
    "Math",
    "Date",
    "RegExp",
    "Error",
    "Object",
    "Array",
    "String",
    "Number",
    "Boolean",
    "Function",
    "Symbol",
    "Map",
    "Set",
    "WeakMap",
    "WeakSet",
    "Proxy",
    "Reflect",

    // ========== 异步 API ==========
    "setTimeout",
    "clearTimeout",
    "setInterval",
    "clearInterval",
    "setImmediate",
    "clearImmediate",
    "requestAnimationFrame",
    "cancelAnimationFrame",
    "Promise",
    "async",
    "await",

    // ========== 5+ Runtime API ==========
    "plus",
    "plusReady",
    "plus.runtime",
    "plus.webview",
    "plus.navigator",
    "plus.audio",
    "plus.camera",
    "plus.gallery",
    "plus.maps",
    "plus.messaging",
    "plus.orientation",
    "plus.proximity",
    "plus.push",
    "plus.share",
    "plus.storage",
    "plus.zip",
    "plus.barcode",
    "plus.accelerometer",
    "plus.contacts",
    "plus.device",
    "plus.downloader",
    "plus.fingerprint",

    // ========== UniApp 页面生命周期 ==========
    "onLoad",
    "onShow",
    "onHide",
    "onUnload",
    "onReady",
    "onPullDownRefresh",
    "onReachBottom",
    "onPageScroll",
    "onTabItemTap",
    "onShareAppMessage",
    "onShareTimeline",
    "onAddToFavorites",
    "onNavigationBarButtonTap",
    "onBackPress",
    "onThemeChange",
    "onResize",

    // ========== 组件生命周期 ==========
    "created",
    "mounted",
    "updated",
    "beforeDestroy",
    "destroyed",
    "onLaunch",
    "onError",
    "onPageNotFound",
    "onUnhandledRejection",

    // ========== 网络相关 ==========
    "XMLHttpRequest",
    "fetch",
    "WebSocket",
    "FormData",
    "Blob",
    "File",

    // ========== 你的应用特定关键字（根据实际情况添加）==========
    "api",
    "request",
    "http",
    "utils",
    "helper",
    "common",
    "store",
    "vuex",
    "pinia",
    "router",
    "route",
    "user",
    "member",
    "order",
    "product",
    "cart",
    "config",
    "constant",
    "enum",
    "type",
  ],

  // 排除文件/目录（关键：不要混淆这些文件）
  exclude: [
    // 目录排除
    "node_modules/**",
    "unpackage/**",
    "dist/**",
    ".hbuilderx/**",
    ".git/**",
    ".vscode/**",
    ".idea/**",

    // 配置文件
    // "**/manifest.json",
    // "**/pages.json",
    "**/package.json",
    "**/vue.config.js",
    "**/vite.config.js",
    "**/*.config.js",
    "**/*.config.ts",

    // 入口文件
    "**/main.js",
    "**/main.ts",
    "**/App.vue",
    "**/app.js",
    "**/app.ts",

    // 视图文件
    "**/*.vue",
    "**/pages/**/*.vue",
    "**/components/**/*.vue",

    // 样式文件
    "**/*.css",
    "**/*.scss",
    "**/*.sass",
    "**/*.less",
    "**/*.stylus",
    "**/*.styl",

    // 资源文件
    "**/*.png",
    "**/*.jpg",
    "**/*.jpeg",
    "**/*.gif",
    "**/*.svg",
    "**/*.ico",
    "**/*.mp3",
    "**/*.mp4",
    "**/*.wav",
    "**/*.ttf",
    "**/*.woff",
    "**/*.woff2",

    // 数据文件
    "**/*.json",
    "**/*.xml",
    "**/*.yml",
    "**/*.yaml",

    // UniApp SDK文件
    "**/uni-*.js",
    "**/@dcloudio/**",
    "**/uni_modules/**",
  ],

  // 调试模式
  debug: false,

  // 高级配置（谨慎使用）
  advanced: {
    // 控制流平坦化（设为false，避免性能问题）
    controlFlowFlattening: false,

    // 字符串加密
    stringArray: true,
    stringArrayEncoding: ["none"], // 使用 'none' 或 'base64'，避免rc4在某些平台问题

    // 标识符生成器
    identifierNamesGenerator: "mangled", // 使用 mangled 而不是 hexadecimal

    // 重命名
    renameGlobals: false, // App端必须设为false

    // 自保护
    selfDefending: true,

    // 调试保护
    debugProtection: false,

    // 死代码注入
    deadCodeInjection: false,
  },
};
