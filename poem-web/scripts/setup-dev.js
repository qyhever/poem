/**
 * 开发环境配置脚本
 * 自动设置 软链接 并启动开发服务器
 */
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

// ESM 兼容的 __dirname/__filename
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// 项目路径
const poemUiPath = path.join(__dirname, '../../poem-ui');
const poemWebPath = path.join(__dirname, '..');

// 检查项目路径是否存在
if (!fs.existsSync(poemUiPath)) {
  console.error('poem-ui 项目路径不存在:', poemUiPath);
  process.exit(1);
}

if (!fs.existsSync(poemWebPath)) {
  console.error('poem-web 项目路径不存在:', poemWebPath);
  process.exit(1);
}

// 使用更直接的方式创建软链接
console.log('使用文件系统方法创建软链接...');

// 获取 node_modules 路径
const webNodeModulesPath = path.join(poemWebPath, 'node_modules');
const poemUiLinkPath = path.join(webNodeModulesPath, 'poem-ui');

// 确保 node_modules 目录存在
if (!fs.existsSync(webNodeModulesPath)) {
  fs.mkdirSync(webNodeModulesPath, { recursive: true });
}

// 删除已存在的链接或目录
if (fs.existsSync(poemUiLinkPath)) {
  console.log(`删除已存在的链接: ${poemUiLinkPath}`);
  try {
    fs.rmSync(poemUiLinkPath, { recursive: true, force: true });
  } catch (error) {
    console.error(`无法删除已存在的链接: ${error.message}`);
  }
}

// 创建软链接
try {
  console.log(`创建从 ${poemUiPath} 到 ${poemUiLinkPath} 的软链接`);
  fs.symlinkSync(poemUiPath, poemUiLinkPath, 'junction');
  console.log('软链接创建成功 ✓');
} catch (error) {
  console.error(`创建软链接失败: ${error.message}`);
  console.error('请尝试以管理员权限运行此脚本');
  process.exit(1);
}

// 将 poem-ui 项目中的 public/imgs 目录复制到 poem-web 项目中的 public/imgs 目录
try {
  const srcImgs = path.join(poemUiPath, 'public/imgs');
  const destImgs = path.join(poemWebPath, 'public/imgs');

  // 确保源目录存在
  if (!fs.existsSync(srcImgs)) {
    console.log(`源目录不存在，跳过复制: ${srcImgs}`);
  } else {
    // 确保目标目录存在
    fs.mkdirSync(destImgs, { recursive: true });
    console.log(`将 ${srcImgs} 复制到 ${destImgs}`);
    fs.cpSync(srcImgs, destImgs, { recursive: true });
    console.log('复制成功 ✓');
  }
} catch (error) {
  console.error(`复制文件失败: ${error.message}`);
  console.error('请检查目标目录是否有写入权限');
  process.exit(1);
}