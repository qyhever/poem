import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import TDesign from 'tdesign-vue-next'
import * as Vue from 'vue'

import App from './App.vue'
import router from './router'

// 引入组件库的少量全局样式变量
import 'tdesign-vue-next/es/style/index.css'
import { loadScript, loadStyle } from './utils/index.js'

// 将 Vue 和 TDesign 暴露为全局变量，供 UMD 模块使用
window.Vue = Vue
window.TDesign = TDesign

const app = createApp(App)

// 先创建 Vue 应用实例，确保 Vue 已加载
app.use(createPinia())
app.use(router)
app.use(TDesign)

/**
 * 获取当前租户
 * 可以从配置、URL参数或其他来源获取
 */
function getCurrentTenant() {
  // 这里可以根据实际需求从不同来源获取租户信息
  // 例如：从 URL 参数、localStorage、配置文件等
  
  // 示例：从 URL 参数获取
  const urlParams = new URLSearchParams(window.location.search);
  const tenant = urlParams.get('tenant');
  
  // 如果 URL 中没有指定租户，则使用默认租户
  return tenant || 'default';
}

/**
 * 加载 PoemUI 组件库
 * 开发环境：直接使用 npm link 方式引入
 * 生产环境：动态加载对应租户的 UMD 文件
 */
const loadPoemUI = async () => {
  const isBuild = import.meta.env.PROD;
  const mode = import.meta.env.MODE;
  console.log('import.meta.env: ', import.meta.env);
  const tenant = getCurrentTenant();
  
  if (isBuild || mode === 'umd') {
    // 动态加载对应租户的 UMD 文件
    try {
      // 加载 CSS
      await loadStyle(`/poem-ui.css`);
      
      // 加载 JS
      await loadScript(`/poem-ui.umd.js`);
      
      if (window.PoemUI) {
        console.log(`加载 PoemUI (${tenant}) 成功`, window.PoemUI);
        
        // 检查 PoemUI 的格式并正确使用
        if (typeof window.PoemUI === 'function') {
          app.use(window.PoemUI);
        } else if (window.PoemUI.install && typeof window.PoemUI.install === 'function') {
          app.use(window.PoemUI);
        } else if (window.PoemUI.default && typeof window.PoemUI.default === 'function') {
          app.use(window.PoemUI.default);
        } else if (window.PoemUI.default && typeof window.PoemUI.default.install === 'function') {
          app.use(window.PoemUI.default);
        } else if (typeof window.PoemUI.createPoemUI === 'function') {
          // UMD 可能以命名导出暴露 createPoemUI
          app.use(window.PoemUI.createPoemUI());
        } else if (window.PoemUI.default && typeof window.PoemUI.default.createPoemUI === 'function') {
          app.use(window.PoemUI.default.createPoemUI());
        } else {
          console.error('PoemUI 格式不正确，无法作为插件使用');
        }
      } else {
        console.error(`加载 PoemUI (${tenant}) 失败`);
      }
    } catch (error) {
      console.error(`加载 PoemUI (${tenant}) 时发生错误:`, error);
    }
  } else {
    // 使用 软链接 方式引入 poem-ui
    try {
      // 动态导入 poem-ui
      const PoemUI = await import('poem-ui');
      console.log('import 加载 PoemUI 成功', PoemUI);
      
      // 使用默认导出
      if (PoemUI.default) {
        app.use(PoemUI.default);
      } else {
        console.error('PoemUI 格式不正确，无法作为插件使用');
      }
    } catch (error) {
      console.error('import 加载 PoemUI 失败:', error);
    }
  }
};

(async () => {
  // 执行加载
  await loadPoemUI();
  app.mount('#app')
})()

