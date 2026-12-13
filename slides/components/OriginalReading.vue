<script setup lang="ts">
import { resolveAssetUrl } from '@slidev/client/layoutHelper.ts'
defineProps<{ src: string, alt: string }>()
// Positions are in the 706 × 500 arc42 canvas. Keep the publisher's field labels visible.
const labels = [
  { x: 36, y: 325, w: 128, text: '业务边界', color: '#2563eb', paper: '#eff6ff' },
  { x: 373, y: 325, w: 147, text: '组件与职责', color: '#9333ea', paper: '#faf5ff' },
  { x: 373, y: 177, w: 128, text: '核心决策', color: '#0e7490', paper: '#f0fdfa' },
  { x: 250, y: 408, w: 203, text: '风险与缺失信息', color: '#c2410c', paper: '#fff7ed' },
]
</script>

<template>
  <a class="projection" :href="resolveAssetUrl(src)" target="_blank" rel="noopener" :aria-label="'查看未加注原图 · ' + alt">
    <svg viewBox="0 0 706 500" role="img" :aria-label="alt" width="100%" height="100%">
      <image :href="resolveAssetUrl(src)" width="706" height="500" />
      <g v-for="label in labels" :key="label.text" :transform="`translate(${label.x} ${label.y})`">
        <rect :width="label.w" height="36" rx="6" :fill="label.paper" />
        <rect width="5" height="36" rx="2" :fill="label.color" />
        <text x="12" y="26" fill="#111827" font-weight="600" style="font-size:23px !important">{{ label.text }}</text>
      </g>
    </svg>
  </a>
</template>
