import PoHead from './packages/po-head.vue'
import PoOverflowTooltip from './packages/po-overflow-tooltip.vue'

const components = [PoHead, PoOverflowTooltip]

/**
 * 创建 PoemUI 插件
 * @param {Object} options - 配置选项
 * @returns {Object} Vue 插件对象
 */
export function createPoemUI(options = {}) {
  return {
    install(app) {
      components.forEach(component => {
        console.log('注册组件', component.name)
        app.component(component.name, component)
      })
      
      // 应用自定义配置
      if (options.theme) {
        // 应用主题配置
        console.log('应用主题:', options.theme)
      }
    }
  }
}

export {
  PoHead,
  PoOverflowTooltip
}

// 默认导出
export default createPoemUI()
