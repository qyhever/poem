// 将 poem-ui 项目中的 dist/<tenantName> 目录下的所有内容复制到 poem-web 项目中的 public 目录
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

// ESM 兼容的 __dirname/__filename
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// 项目路径
const poemUiPath = path.join(__dirname, '../../poem-ui');
const poemWebPath = path.join(__dirname, '..');

// 解析租户名：支持 npm 参数、环境变量和位置参数
function getTenantFromNpmArgs() {
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith('--tenant=')) return arg.split('=')[1];
    if (arg === '--tenant' && argv[i + 1]) return argv[i + 1];
  }
  // 兼容位置参数：npm run sync -- default
  if (argv[0] && !argv[0].startsWith('--')) return argv[0];
  return null;
}

const tenantName = process.env.npm_config_tenant || process.env.TENANT || getTenantFromNpmArgs();

if (!tenantName) {
  console.error('请提供租户名，例如：npm run sync -- --tenant=default 或 TENANT=default npm run sync');
  process.exit(1);
}

// 源与目标目录
const srcDir = path.join(poemUiPath, 'dist', tenantName);
const destDir = path.join(poemWebPath, 'public');

if (!fs.existsSync(srcDir)) {
  console.error(`源目录不存在: ${srcDir}`);
  process.exit(1);
}

// 确保目标目录存在
fs.mkdirSync(destDir, { recursive: true });

// 复制源目录下的所有内容到目标目录（扁平拷贝，不创建 tenant 子目录）
const entries = fs.readdirSync(srcDir, { withFileTypes: true });
if (entries.length === 0) {
  console.warn(`源目录为空: ${srcDir}`);
}

for (const entry of entries) {
  if (entry.name === '.DS_Store') continue;
  const src = path.join(srcDir, entry.name);
  const dest = path.join(destDir, entry.name);
  try {
    fs.cpSync(src, dest, { recursive: true });
    console.log(`复制: ${src} -> ${dest}`);
  } catch (err) {
    console.error(`复制失败: ${src} -> ${dest}`, err);
  }
}

console.log(`已将 ${srcDir} 的所有内容复制到 ${destDir} ✓`);


