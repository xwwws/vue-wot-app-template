import { type ConfigEnv, defineConfig, loadEnv, type UserConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";
import AutoImport from "unplugin-auto-import/vite";
import rollupObfuscator from "rollup-plugin-obfuscator"; // 强混淆

export default defineConfig(async ({ mode }: ConfigEnv): Promise<UserConfig> => {
  const UnoCss = await import("@unocss/vite").then((i) => i.default);
  const env = loadEnv(mode, process.cwd());
  const isProduction = mode === "production";
  // ✅ 修复：兼容两种可能的平台值
  const platform = process.env.UNI_PLATFORM || "";
  const isApp = platform === "app" || platform === "app-plus";

  // 调试信息
  console.log("\n=== 混淆插件状态 ===");
  console.log("构建模式:", mode);
  console.log("NODE_ENV:", process.env.NODE_ENV);
  console.log("UNI_PLATFORM:", platform);
  console.log("isApp:", isApp);
  console.log("isProduction:", isProduction);

  return {
    plugins: [
      uni(),
      UnoCss(),
      AutoImport({
        imports: ["vue", "uni-app"],
        dts: "src/types/auto-imports.d.ts",
        eslintrc: {
          enabled: true,
        },
      }),
      // 添加预处理插件，确保代码兼容混淆
      {
        name: "preprocess-for-obfuscation",
        transform(code, id) {
          if (!id.includes("node_modules") && (id.endsWith(".js") || id.endsWith(".ts"))) {
            // 保护 uni 全局调用
            let processed = code;
            processed = processed.replace(/uni\.(\w+)\(/g, 'uni["$1"](');
            // 保护 getApp() 调用
            processed = processed.replace(/getApp\(\)/g, "window.getApp()");
            // 保护 Vue 相关调用
            processed = processed.replace(/Vue\.(\w+)\(/g, 'Vue["$1"](');
            return processed;
          }
          return code;
        },
      },
    ],
    server: {
      host: "0.0.0.0",
      port: +env.VITE_APP_PORT,
      open: true,
      // 代理配置只在 H5（浏览器）开发时生效。 其他平台（如小程序、App）在开发时不使用 Vite 的开发服务器，它们直接运行在各自的环境中。
      proxy: {
        [env.VITE_APP_BASE_API]: {
          changeOrigin: true,
          target: env.VITE_APP_API_URL,
          rewrite: (path) => {
            return path.replace(new RegExp("^" + env.VITE_APP_BASE_API), "");
          },
        },
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: "modern",
          // api:'modern-compiler'
          // additionalData: `@use "@/static/style/common.scss" as *;`,
          // additionalData: `@import "@/static/style/common.scss";`,
        },
        pug: {
          // 可选：Pug 编译选项（如格式化输出）
          pretty: process.env.NODE_ENV === "development", // 开发环境格式化 HTML
        },
      },
    },
    build: {
      // ⚠️ 关键：输出格式必须兼容 UniApp
      target: "es6",
      minify: isProduction ? "terser" : false,
      terserOptions: isProduction
        ? {
            compress: {
              drop_console: false, // 混淆时暂时保留 console
              drop_debugger: false,
              pure_funcs: [], // 清空，让 UniApp 的混淆器处理
            },
            mangle: false, // 关闭 Vite 的混淆，让 UniApp 处理
            format: {
              comments: false,
              beautify: false,
            },
          }
        : {},

      rollupOptions: {
        output: {
          // ⚠️ 关键：确保格式正确
          format: "es",
          exports: "auto",
          // 防止特殊字符
          sanitizeFileName: (name) => {
            return name.replace(/[^\w\-\u4e00-\u9fa5]/g, "_");
          },
        },
      },

      // 其他构建配置
      sourcemap: false,
      cssCodeSplit: false,
      reportCompressedSize: false,
    },
    define: {
      "process.env.NODE_ENV": JSON.stringify(mode),
      "process.env.UNI_PLATFORM": JSON.stringify(platform),
      __VUE_OPTIONS_API__: JSON.stringify(true),
      __VUE_PROD_DEVTOOLS__: JSON.stringify(false),
      __UNI_PLATFORM__: JSON.stringify(platform),
      __UNI_APP_ID__: JSON.stringify("__UNI__F6E9FE3"),
      __VUE_I18N_FULL_INSTALL__: JSON.stringify(true),
      __VUE_I18N_LEGACY_API__: JSON.stringify(false),
      __INTLIFY_PROD_DEVTOOLS__: JSON.stringify(false),
    },
    resolve: {
      alias: {
        // 'vue-i18n': 'vue-i18n/dist/vue-i18n.cjs.js',
        "@": "/src",
        "pug-plain-loader": require.resolve("pug-plain-loader"),
      },
      extensions: [".mjs", ".js", ".ts", ".jsx", ".tsx", ".json", ".vue"],
    },
    optimizeDeps: {
      exclude:
        process.env.UNI_PLATFORM === "h5" && process.env.NODE_ENV === "development"
          ? ["wot-design-uni"]
          : [],
    },
  };
});
