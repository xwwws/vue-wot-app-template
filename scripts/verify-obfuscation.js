// scripts/verify-obfuscation.js
const fs = require("fs");
const path = require("path");
const chalk = require("chalk"); // 可选：用于彩色输出

// 如果没有 chalk，可以使用简单的颜色函数
const colors = {
  green: (text) => `\x1b[32m${text}\x1b[0m`,
  red: (text) => `\x1b[31m${text}\x1b[0m`,
  yellow: (text) => `\x1b[33m${text}\x1b[0m`,
  blue: (text) => `\x1b[34m${text}\x1b[0m`,
};

console.log(colors.blue("🔍 开始验证混淆配置..."));

// 1. 检查 app-confusion.js 是否存在
const confusionPath = path.join(process.cwd(), "app-confusion.js");
if (!fs.existsSync(confusionPath)) {
  console.error(colors.red("❌ app-confusion.js 文件不存在"));
  console.log(colors.yellow("💡 提示：在项目根目录创建 app-confusion.js"));
  process.exit(1);
}
console.log(colors.green("✅ app-confusion.js 存在"));

// 检查配置文件语法
try {
  const confusionConfig = require(confusionPath);
  console.log(colors.green("✅ app-confusion.js 语法正确"));
} catch (error) {
  console.error(colors.red("❌ app-confusion.js 语法错误"));
  console.error(colors.yellow("错误信息:"), error.message);
  process.exit(1);
}

// 2. 检查 manifest.json 配置
const manifestPath = path.join(process.cwd(), "src/manifest.json");
if (!fs.existsSync(manifestPath)) {
  console.error(colors.red("❌ src/manifest.json 文件不存在"));
  process.exit(1);
}

try {
  const manifestContent = fs.readFileSync(manifestPath, "utf8");

  // 先检查JSON语法
  JSON.parse(manifestContent);
  console.log(colors.green("✅ manifest.json JSON语法正确"));

  const manifest = JSON.parse(manifestContent);

  // 检查基本字段
  if (!manifest.name) {
    console.error(colors.red("❌ manifest.json 缺少 name 字段"));
    process.exit(1);
  }

  if (!manifest.appid || !manifest.appid.startsWith("__UNI__")) {
    console.error(colors.red("❌ manifest.json 缺少或格式错误的 appid"));
    console.log(colors.yellow("💡 appid 应该以 __UNI__ 开头"));
    process.exit(1);
  }

  console.log(colors.green(`✅ App名称: ${manifest.name}`));
  console.log(colors.green(`✅ App ID: ${manifest.appid}`));

  // 检查混淆配置
  if (!manifest["app-plus"]) {
    console.error(colors.red("❌ manifest.json 缺少 app-plus 配置"));
    process.exit(1);
  }

  if (!manifest["app-plus"].confusion) {
    console.error(colors.red("❌ manifest.json 缺少混淆配置"));
    console.log(colors.yellow("💡 请在 app-plus 中添加 confusion 配置"));
    process.exit(1);
  }

  const confusionConfig = manifest["app-plus"].confusion;
  console.log(colors.green("✅ manifest.json 包含混淆配置"));

  // 检查混淆配置的必要字段
  if (typeof confusionConfig.source === "undefined") {
    console.error(colors.red("❌ 混淆配置缺少 source 字段"));
    process.exit(1);
  }

  console.log(colors.green(`✅ 源码混淆: ${confusionConfig.source ? "开启" : "关闭"}`));
  console.log(colors.green(`✅ 资源混淆: ${confusionConfig.resource ? "开启" : "关闭"}`));
} catch (error) {
  if (error instanceof SyntaxError) {
    console.error(colors.red("❌ manifest.json JSON语法错误"));
    console.error(colors.yellow("错误信息:"), error.message);

    // 尝试找到具体错误位置
    const lines = fs.readFileSync(manifestPath, "utf8").split("\n");
    const match = error.message.match(/position (\d+)/);
    if (match) {
      const position = parseInt(match[1]);
      let line = 1;
      let column = 1;
      let currentPos = 0;

      for (let i = 0; i < lines.length; i++) {
        currentPos += lines[i].length + 1;
        if (currentPos >= position) {
          line = i + 1;
          column = position - (currentPos - lines[i].length - 1);
          break;
        }
      }

      console.error(colors.yellow(`📍 错误位置: 第 ${line} 行, 第 ${column} 列`));

      // 显示错误行附近的内容
      const start = Math.max(0, line - 3);
      const end = Math.min(lines.length, line + 2);

      console.error(colors.yellow("📄 错误上下文:"));
      for (let i = start; i < end; i++) {
        const prefix = i + 1 === line ? "❌ " : "   ";
        console.error(`${prefix}${i + 1}: ${lines[i]}`);
      }
    }
  } else {
    console.error(colors.red("❌ 读取 manifest.json 失败"));
    console.error(colors.yellow("错误信息:"), error.message);
  }
  process.exit(1);
}

// 3. 检查 app-confusion.js 中的必要配置
try {
  const confusionConfig = require(confusionPath);

  // 检查必要的保留关键字
  const requiredKeywords = ["uni", "getApp", "wx", "Vue", "require", "exports", "module"];
  const missingKeywords = requiredKeywords.filter(
    (keyword) => !confusionConfig.reserve || !confusionConfig.reserve.includes(keyword),
  );

  if (missingKeywords.length > 0) {
    console.error(
      colors.red(`❌ app-confusion.js 缺少必要的保留关键字: ${missingKeywords.join(", ")}`),
    );
    process.exit(1);
  }
  console.log(colors.green("✅ 所有必要关键字都已保留"));

  // 检查排除规则
  const requiredExcludes = ["node_modules/**", "**/*.vue", "**/main.js"];
  const missingExcludes = requiredExcludes.filter(
    (exclude) => !confusionConfig.exclude || !confusionConfig.exclude.includes(exclude),
  );

  if (missingExcludes.length > 0) {
    console.error(
      colors.red(`❌ app-confusion.js 缺少必要的排除规则: ${missingExcludes.join(", ")}`),
    );
    process.exit(1);
  }
  console.log(colors.green("✅ 所有必要的排除规则都已设置"));

  // 检查其他重要配置
  if (confusionConfig.level === undefined) {
    console.warn(colors.yellow("⚠️  app-confusion.js 缺少 level 配置，将使用默认值"));
  } else {
    console.log(colors.green(`✅ 混淆级别: ${confusionConfig.level}`));
  }

  if (confusionConfig.compress === undefined) {
    console.warn(colors.yellow("⚠️  app-confusion.js 缺少 compress 配置，将使用默认值"));
  } else {
    console.log(colors.green(`✅ 代码压缩: ${confusionConfig.compress ? "开启" : "关闭"}`));
  }
} catch (error) {
  console.error(colors.red("❌ 读取 app-confusion.js 配置失败"));
  console.error(colors.yellow("错误信息:"), error.message);
  process.exit(1);
}

// 4. 检查项目结构
console.log(colors.blue("\n📁 检查项目结构..."));

const requiredDirs = ["src", "src/pages"];
requiredDirs.forEach((dir) => {
  const dirPath = path.join(process.cwd(), dir);
  if (fs.existsSync(dirPath)) {
    console.log(colors.green(`✅ 目录存在: ${dir}`));
  } else {
    console.error(colors.red(`❌ 目录不存在: ${dir}`));
    process.exit(1);
  }
});

// 5. 检查必要文件
const requiredFiles = ["src/App.vue", "src/pages.json", "package.json"];

// 检查入口文件（支持 .js 或 .ts）
const entryFiles = ["src/main.js", "src/main.ts"];
let hasEntryFile = false;
let entryFilePath = "";

for (const file of entryFiles) {
  const filePath = path.join(process.cwd(), file);
  if (fs.existsSync(filePath)) {
    hasEntryFile = true;
    entryFilePath = filePath;
    console.log(colors.green(`✅ 入口文件存在: ${file}`));
    break;
  }
}

if (!hasEntryFile) {
  console.error(colors.red("❌ 找不到入口文件"));
  console.error(colors.yellow("💡 需要创建 src/main.js 或 src/main.ts"));
  console.error(colors.yellow("💡 运行: npm run create:entry 自动创建"));

  // 询问是否创建
  const readline = require("readline");
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question("是否自动创建 TypeScript 入口文件 (src/main.ts)? (y/n): ", (answer) => {
    if (answer.toLowerCase() === "y") {
      const mainTsPath = path.join(process.cwd(), "src/main.ts");
      const mainTsContent = `import { createSSRApp } from 'vue'
import App from './App.vue'

export function createApp() {
  const app = createSSRApp(App)
  return { app }
}

export default createApp
`;
      fs.writeFileSync(mainTsPath, mainTsContent, "utf8");
      console.log(colors.green("✅ 已创建 src/main.ts"));
    }
    rl.close();
    if (answer.toLowerCase() !== "y") {
      process.exit(1);
    }
  });
} else {
  // 检查入口文件内容
  try {
    const entryContent = fs.readFileSync(entryFilePath, "utf8");
    if (!entryContent.includes("createSSRApp") && !entryContent.includes("createApp")) {
      console.warn(colors.yellow("⚠️  入口文件可能缺少必要的 Vue 应用创建代码"));
    }
  } catch (error) {
    console.warn(colors.yellow(`⚠️  无法读取入口文件: ${error.message}`));
  }
}

// 6. 检查 package.json 中的 UniApp 依赖
try {
  const packageJsonPath = path.join(process.cwd(), "package.json");
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));

  const requiredDeps = ["@dcloudio/uni-app", "@dcloudio/vite-plugin-uni"];
  const missingDeps = requiredDeps.filter(
    (dep) => !packageJson.dependencies?.[dep] && !packageJson.devDependencies?.[dep],
  );

  if (missingDeps.length > 0) {
    console.error(colors.red(`❌ 缺少必要的 UniApp 依赖: ${missingDeps.join(", ")}`));
    console.log(
      colors.yellow("💡 请运行: npm install @dcloudio/uni-app @dcloudio/vite-plugin-uni"),
    );
    process.exit(1);
  }
  console.log(colors.green("✅ 所有必要的 UniApp 依赖都已安装"));
} catch (error) {
  console.error(colors.red("❌ 读取 package.json 失败"));
  process.exit(1);
}

console.log(colors.blue("\n🎉 所有检查通过！"));
console.log(colors.green("✨ 混淆配置验证完成，可以开始云打包"));
console.log(colors.yellow("\n💡 下一步: 在 HBuilderX 中选择 发行 → 原生App-云打包"));
console.log(colors.yellow('💡 确保勾选 "代码保护（代码混淆）" 选项'));
