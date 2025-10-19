<template>
  <t-tooltip
    placement="top"
    :disabled="!enableFlag"
  >
    <template #content>
      <div style="max-width: 366px;word-break: break-word;">
        {{ content }}
      </div>
    </template>
    <div
      class="content-con"
      @mouseenter="handleTooltipIn($event)"
    >
      <span ref="contentTextRef" class="content-text">{{ content }}</span>
    </div>
  </t-tooltip>
</template>

<script setup>
import { ref } from 'vue'

defineOptions({
  name: 'PoOverflowTooltip'
})

defineProps({
  content: {
    type: [String, Number],
    default: ''
  }
})

const enableFlag = ref(true)
const contentTextRef = ref()
const handleTooltipIn = (event) => {
  const boxEl = event.target
  const contentEl = contentTextRef.value
  if (!boxEl || !contentEl) {
    return
  }
  // 未处理 boxEl padding
  enableFlag.value = boxEl.clientWidth <= contentEl.offsetWidth
}
</script>

<style scoped>
.content-con {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>