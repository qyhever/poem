// 同步 packages 目录下的文件到 tenants 下的对应目录（传参）
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

// ESM 兼容的 __dirname/__filename
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// 项目路径
const rootPath = path.join(__dirname, '..');
const packagesPath = path.join(rootPath, 'src/packages');
const tenantsPath = path.join(rootPath, 'src/tenants');

// 支持从 npm 参数读取租户名，例如：npm run sync -- --tenant=default
function getTenantFromNpmArgs() {
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith('--tenant=')) {
      return arg.split('=')[1];
    }
    if (arg === '--tenant' && argv[i + 1]) {
      return argv[i + 1];
    }
  }
  // 兼容 "npm run sync -- default" 的旧用法
  if (argv[0] && !argv[0].startsWith('--')) return argv[0];
  return null;
}

// 优先从 npm 的环境变量读取（当使用 "npm run sync -- --tenant=xxx" 时会注入）
const tenantName = process.env.npm_config_tenant || getTenantFromNpmArgs();

if (!tenantName) {
  console.error('请通过 npm 参数提供租户名，例如：npm run sync -- --tenant=default');
  process.exit(1);
}

const tenantRoot = path.join(tenantsPath, tenantName);

// 确保目标租户目录存在
fs.mkdirSync(tenantRoot, { recursive: true });

// 目标租户的 packages 根目录
const tenantPackagesRoot = path.join(tenantRoot, 'packages');
fs.mkdirSync(tenantPackagesRoot, { recursive: true });

// 同步 packages 下的所有文件和子目录到 tenants/<tenantName>/packages/
const entries = fs.readdirSync(packagesPath, { withFileTypes: true });
if (entries.length === 0) {
  console.warn(`packages 目录为空: ${packagesPath}`);
}

for (const entry of entries) {
  const src = path.join(packagesPath, entry.name);
  const dest = path.join(tenantPackagesRoot, entry.name);

  // 跳过无效项
  if (entry.name === '.DS_Store') continue;

  // 复制文件或目录
  fs.cpSync(src, dest, { recursive: true });
  console.log(`同步: ${src} -> ${dest}`);
}

console.log(`已将 packages 的所有内容同步到 tenants/${tenantName}/packages ✓`);

// 同步 src/index.js 到 src/tenants/<tenantName>/index.js
const srcIndex = path.join(rootPath, 'src/index.js');
const tenantIndex = path.join(tenantRoot, 'index.js');

if (fs.existsSync(srcIndex)) {
  fs.cpSync(srcIndex, tenantIndex, { recursive: true });
  console.log(`同步: ${srcIndex} -> ${tenantIndex}`);
} else {
  console.warn(`警告: ${srcIndex} 不存在，跳过同步`);
}

