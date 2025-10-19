/**
 * 开发环境配置脚本
 * 自动设置 npm link 并启动开发服务器
 */
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

// 项目路径
const rootPath = __dirname;
const poemUiPath = path.join(rootPath, 'poem-ui');
const poemWebPath = path.join(rootPath, 'poem-web');

// 检查项目路径是否存在
if (!fs.existsSync(poemUiPath)) {
  console.error('poem-ui 项目路径不存在:', poemUiPath);
  process.exit(1);
}

if (!fs.existsSync(poemWebPath)) {
  console.error('poem-web 项目路径不存在:', poemWebPath);
  process.exit(1);
}

/**
 * 执行命令并打印输出
 * @param {string} command - 要执行的命令
 * @param {string} cwd - 工作目录
 * @param {boolean} ignoreError - 是否忽略错误
 */
function runCommand(command, cwd, ignoreError = false) {
  try {
    console.log(`执行命令: ${command} (在 ${cwd})`);
    execSync(command, { 
      cwd, 
      stdio: 'inherit',
      shell: true
    });
    return true;
  } catch (error) {
    console.error(`命令执行失败: ${command}`);
    if (!ignoreError) {
      console.error(error.message);
    }
    return false;
  }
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

console.log('');
console.log('开发环境设置成功!');
console.log('');
console.log('使用说明:');
console.log('1. 在 poem-ui 目录运行 "npm run dev" 启动组件库开发服务器');
console.log('2. 在 poem-web 目录运行 "npm run dev" 启动应用开发服务器');
console.log('3. poem-web 将通过软链接使用 poem-ui 的最新代码');
console.log('');
console.log('生产环境构建:');
console.log('1. 在 poem-ui 目录运行 "npm run build:all" 构建所有租户的组件库');
console.log('2. 在 poem-web 目录运行 "npm run build" 构建应用');

console.log('npm link 设置完成!');
console.log('');
console.log('开发环境设置成功!');
console.log('');
console.log('使用说明:');
console.log('1. 在 poem-ui 目录运行 "npm run dev" 启动组件库开发服务器');
console.log('2. 在 poem-web 目录运行 "npm run dev" 启动应用开发服务器');
console.log('3. poem-web 将通过 npm link 使用 poem-ui 的最新代码');
console.log('');
console.log('生产环境构建:');
console.log('1. 在 poem-ui 目录运行 "npm run build:all" 构建所有租户的组件库');
console.log('2. 在 poem-web 目录运行 "npm run build" 构建应用');