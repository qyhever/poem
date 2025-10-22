import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import fs from 'fs'

/**
 * 获取租户列表
 * 从 src/tenants 目录下获取所有租户文件夹
 */
function getTenants() {
  const tenantsDir = path.resolve(__dirname, 'src/tenants')
  
  // 如果租户目录不存在，创建它
  if (!fs.existsSync(tenantsDir)) {
    fs.mkdirSync(tenantsDir, { recursive: true })
    // 创建默认租户示例
    const defaultTenantDir = path.join(tenantsDir, 'default')
    if (!fs.existsSync(defaultTenantDir)) {
      fs.mkdirSync(defaultTenantDir, { recursive: true })
      // 创建默认租户的入口文件
      fs.writeFileSync(
        path.join(defaultTenantDir, 'index.js'),
        `// 默认租户组件入口\nimport { createPoemUI } from '../../index.js'\n\nexport default createPoemUI()\n`
      )
    }
  }
  
  try {
    return fs.readdirSync(tenantsDir)
      .filter(file => fs.statSync(path.join(tenantsDir, file)).isDirectory())
  } catch (err) {
    console.error('读取租户目录失败:', err)
    return ['default']
  }
}

// 获取所有租户
const tenants = getTenants()
console.log('构建租户:', tenants)

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // 获取当前构建的租户，默认为 default
  const tenant = process.env.npm_config_tenant || 'default'
  
  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      },
    },
    // 开发服务器配置
    server: {
      // 允许外部访问
      host: '0.0.0.0',
      port: 5173,
      // 配置 CORS，允许跨域请求
      cors: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
      }
    },
    build: {
      // 根据不同租户构建到不同目录
      outDir: `dist/${tenant}`,
      lib: {
        entry: mode === 'tenant' 
          ? fileURLToPath(new URL(`./src/tenants/${tenant}/index.js`, import.meta.url))
          : fileURLToPath(new URL('./src/index.js', import.meta.url)),
        name: 'PoemUI',
        fileName: format => `poem-ui.${format}.js`,
        cssFileName: 'poem-ui'
      },
      rollupOptions: {
        // 确保外部化处理那些你不想打包进库的依赖
        external: ['vue', 'tdesign-vue-next'],
        output: {
          // 在 UMD 构建模式下为这些外部化的依赖提供一个全局变量
          globals: {
            vue: 'Vue',
            'tdesign-vue-next': 'TDesign'
          },
          // 使用命名导出模式，解决同时使用命名导出和默认导出的警告
          exports: "named"
        }
      }
    }
  }
})
