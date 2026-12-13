<script setup lang="ts">
import { resolveAssetUrl } from '@slidev/client/layoutHelper.ts'
import { computed } from 'vue'

// Coordinates use the source image's aspect ratio. Only the projection has
// these labels. Following the link always opens the original file.
type Caption = [x: number, y: number, width: number, height: number, size: number, text: string]
const labels = {
  mcp: { w: 825, h: 399, captions: [
    [12, 362, 169, 24, 15, '本地服务端'],
    [231, 362, 169, 24, 15, '本地服务端'],
    [479, 362, 187, 24, 15, '远程服务端'],
  ] },
  inbox: { w: 1020, h: 910.5, captions: [
    [258, 303, 428, 41, 24, '事件与会话的关系'],
    [258, 355, 428, 46, 24, '未关联会话的变更通知'],
    [258, 434, 428, 44, 24, '相同事件重复送达'],
    [258, 515, 428, 44, 24, '会话关联的后台工作结束'],
    [258, 576, 428, 44, 24, '收到会话回复'],
  ] },
  query: { w: 1200, h: 463, captions: [
    [52, 201, 125, 39, 16, '用户问题'],
    [1050, 201, 125, 39, 16, '生成结果'],
  ] },
  transform: { w: 931, h: 359, captions: [[217, 63, 75, 56, 15, '资料转换']] },
  evaluation: { w: 896, h: 504, captions: [[113, 162, 260, 18, 13, '待评测任务与成功条件']] },
  harness: { w: 1174, h: 656, captions: [
    [662, 250, 456, 72, 28, '编码工具开发者提供运行支持'],
    [662, 322, 456, 72, 27, '管理系统指令、代码检索与调度'],
    [214, 580, 254, 32, 23, '模型与运行支持'],
  ] },
  jain: { w: 1283, h: 1274, captions: [[160, 509, 268, 38, 22, '辅助材料与检查反馈']] },
  toggle: { w: 743, h: 475, captions: [
    [8, 298, 216, 43, 18, '路由器按需读取'],
    [8, 341, 212, 43, 18, '当前请求的上下文'],
  ] },
} satisfies Record<string, { w: number, h: number, captions: Caption[] }>

const props = defineProps<{ src: string, alt: string, annotation?: 'summary' | 'memory' | keyof typeof labels }>()
const overlay = computed(() => {
  const key = props.annotation
  return key && key !== 'summary' && key !== 'memory' ? labels[key] : undefined
})
</script>

<template>
  <a class="projection" :href="resolveAssetUrl(src)" :aria-label="'查看完整图 · ' + alt" target="_blank" rel="noopener">
    <svg v-if="annotation === 'summary'" viewBox="0 0 500 635" width="100%" height="100%" role="img" :aria-label="alt">
      <image :href="resolveAssetUrl(src)" width="500" height="635" />
      <rect x="348" y="82" width="121" height="31" rx="5" fill="#eff6ff" stroke="#2563eb" />
      <text x="408" y="104" text-anchor="middle" fill="#111827" font-weight="600" style="font-size:19px !important">摘要请求</text>
    </svg>
    <svg v-else-if="annotation === 'memory'" viewBox="0 0 3840 1754" width="100%" height="100%" role="img" :aria-label="alt">
      <image :href="resolveAssetUrl(src)" width="3840" height="1754" />
      <rect x="1150" y="731" width="1090" height="80" rx="10" fill="#eff6ff" />
      <text x="1170" y="793" fill="#111827" font-weight="550" style="font-size:66px !important">由事件记录和笔记整理</text>
    </svg>
    <svg v-else-if="overlay" :viewBox="'0 0 ' + overlay.w + ' ' + overlay.h" width="100%" height="100%" role="img" :aria-label="alt">
      <image :href="resolveAssetUrl(src)" :width="overlay.w" :height="overlay.h" />
      <g v-for="([x, y, w, h, size, label], index) in overlay.captions" :key="index">
        <rect :x="x" :y="y" :width="w" :height="h" rx="3" fill="#eff6ff" />
        <text :x="x + w / 2" :y="y + h / 2 + size * 0.34" text-anchor="middle" fill="#111827" font-weight="550" :style="{fontSize: size + 'px !important'}">{{ label }}</text>
      </g>
    </svg>
    <img v-else :src="resolveAssetUrl(src)" :alt="alt">
  </a>
</template>
