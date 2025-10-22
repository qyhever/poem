/**
 * 构建所有租户的组件库
 */
import path from 'path';
import fs from 'fs';
import { execSync } from 'child_process';

import { fileURLToPath } from 'url'

// ESM 兼容的 __dirname/__filename
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// 获取租户列表
function getTenants() {
  const tenantsDir = path.resolve(__dirname, '../src/tenants');
  
  if (!fs.existsSync(tenantsDir)) {
    console.log('租户目录不存在，创建默认租户');
    fs.mkdirSync(tenantsDir, { recursive: true });
    
    // 创建默认租户
    const defaultTenantDir = path.join(tenantsDir, 'default');
    if (!fs.existsSync(defaultTenantDir)) {
      fs.mkdirSync(defaultTenantDir, { recursive: true });
      fs.writeFileSync(
        path.join(defaultTenantDir, 'index.js'),
        `// 默认租户组件入口\nimport { createPoemUI } from '../../index.js'\n\nexport default createPoemUI()\n`
      );
    }
  }
  
  try {
    return fs.readdirSync(tenantsDir)
      .filter(file => fs.statSync(path.join(tenantsDir, file)).isDirectory());
  } catch (err) {
    console.error('读取租户目录失败:', err);
    return ['default'];
  }
}

// 构建指定租户
function buildTenant(tenant) {
  console.log(`\n开始构建租户: ${tenant}`);
  try {
    // 通过 npm_config_tenant 环境变量传递租户名，避免 --tenant 被 Vite 误解析为未知参数
    execSync(`npm run build:tenant --tenant=${tenant}`, {
      stdio: 'inherit',
      env: { ...process.env, npm_config_tenant: tenant }
    });
    console.log(`租户 ${tenant} 构建成功`);
    return true;
  } catch (error) {
    console.error(`租户 ${tenant} 构建失败:`, error);
    return false;
  }
}

// 主函数
function main() {
  console.log('开始构建所有租户组件库');
  
  const tenants = getTenants();
  console.log(`发现租户: ${tenants.join(', ')}`);
  
  const results = tenants.map(tenant => ({
    tenant,
    success: buildTenant(tenant)
  }));
  
  console.log('\n构建结果汇总:');
  results.forEach(({ tenant, success }) => {
    console.log(`- ${tenant}: ${success ? '成功' : '失败'}`);
  });
  
  const failedCount = results.filter(r => !r.success).length;
  if (failedCount > 0) {
    console.error(`\n警告: ${failedCount}个租户构建失败`);
    process.exit(1);
  } else {
    console.log('\n所有租户构建成功!');
  }
}

main();