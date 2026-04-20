import {
  existsSync,
  readdirSync,
  readFileSync,
  writeFileSync,
  statSync,
} from "fs";
import path from "path";

/**
 * 替换 services/{packageName} 目录下所有文件中的导入语句
 * 1. 将 import { request } from "@umijs/max"; 替换为 import request from "@/utils/request";
 * 2. 删除文件开头的 // @ts-ignore 和 /* eslint-disable * / 注释行
 * 3. 仅删除文件开头的空行（保留内部空行）
 */
async function patchImportStatements() {
  try {
    // 读取 package.json 获取项目名称
    const packageJsonPath = path.resolve(process.cwd(), "package.json");
    if (!existsSync(packageJsonPath)) {
      console.error(`错误: 找不到 package.json 文件`);
      process.exit(1);
    }

    const packageJson = JSON.parse(readFileSync(packageJsonPath, "utf-8"));
    const packageName = packageJson.name;

    console.log(`找到项目名称: ${packageName}`);

    // 服务目录路径
    const serviceDirPath = path.resolve(
      process.cwd(),
      `src/services/${packageName}`
    );

    // 检查目录是否存在
    if (!existsSync(serviceDirPath)) {
      console.error(`错误: 目录 ${serviceDirPath} 不存在`);
      process.exit(1);
    }

    // 获取目录下所有文件
    const files = readdirSync(serviceDirPath).filter((file) => {
      try {
        const fullPath = path.join(serviceDirPath, file);
        return (
          statSync(fullPath).isFile() &&
          (file.endsWith(".ts") || file.endsWith(".tsx"))
        );
      } catch {
        return false;
      }
    });

    console.log(`找到 ${files.length} 个文件需要处理`);

    let modifiedCount = 0;

    // 处理每个文件
    for (const file of files) {
      const filePath = path.join(serviceDirPath, file);
      let content = readFileSync(filePath, "utf-8");
      let isModified = false;

      // 替换导入语句
      const oldImport = 'import { request } from "@umijs/max";';
      const newImport = 'import request from "@/utils/request";';

      if (content.includes(oldImport)) {
        content = content.replace(oldImport, newImport);
        isModified = true;
      }

      // 删除文件开头的 // @ts-ignore 注释（匹配各种格式）
      const tsIgnoreRegex = /^\s*\/\/\s*@ts-ignore\s*\n?/m;
      if (tsIgnoreRegex.test(content)) {
        content = content.replace(tsIgnoreRegex, "");
        isModified = true;
      }

      // 3. 删除文件开头的 /* eslint-disable */ 注释（匹配各种格式）
      const eslintDisableRegex = /^\s*\/\*\s*eslint-disable\s*\*\/\s*\n?/m;
      if (eslintDisableRegex.test(content)) {
        content = content.replace(eslintDisableRegex, "");
        isModified = true;
      }

      // 仅删除文件开头的空行（核心逻辑）
      // 正则说明：^ 匹配文件开头，\s*[\r\n]+ 匹配任意空白字符+换行，+ 匹配连续多行，只替换开头部分
      const leadingEmptyLinesRegex = /^(\s*[\r\n]+)+/;
      if (leadingEmptyLinesRegex.test(content)) {
        content = content.replace(leadingEmptyLinesRegex, "");
        isModified = true;
      }

      // 只有文件修改过才写入
      if (isModified) {
        writeFileSync(filePath, content, "utf-8");
        modifiedCount++;
        console.log(`已更新: ${file}`);
      }
    }

    console.log(`\n处理完成！共更新了 ${modifiedCount} 个文件`);
  } catch (error) {
    console.error("处理过程中发生错误:", error);
    if (error instanceof Error) {
      console.error("错误详情:", error.stack);
    }
    process.exit(1);
  }
}

// 执行函数
patchImportStatements();
