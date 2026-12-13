<script setup lang="ts">
import { resolveAssetUrl } from '@slidev/client/layoutHelper.ts'
const figures = [
  { path: '/figures/openai-session-trimming.jpg', caption: '裁剪', alt: '早期消息退出输入，近期消息按原顺序保留。' },
  { path: '/figures/openai-session-summarization.jpg', caption: '摘要', alt: '早期消息合成摘要，放在近期消息之前。' },
]
</script>

<template>
  <div class="atlas reductions">
    <figure v-for="item in figures" :key="item.path">
      <ProjectionImage :src="item.path" :alt="item.alt" :annotation="item.caption === '摘要' ? 'summary' : undefined" />
      <figcaption><b>{{ item.caption }}</b>{{ item.alt }}</figcaption>
    </figure>
    <div class="sources">
      右图以“摘要请求”标注原消息 · <a href="https://developers.openai.com/cookbook/examples/agents_sdk/session_memory" target="_blank" rel="noopener">OpenAI Cookbook · Session Memory</a> · <a :href="resolveAssetUrl('/figures/OPENAI-MIT.txt')" target="_blank" rel="noopener">MIT</a>
    </div>
  </div>
</template>

<style scoped>
.course-slide .atlas.reductions { grid-template-columns:1fr 1fr; grid-template-rows:minmax(0,1fr) auto; gap:18px 36px; }
.reductions .sources { grid-column:1/-1; text-align:center; }
.reductions figcaption { font-size:23px; text-align:center; color:#111827; }
.reductions b { color:#2563eb; margin-right:10px; }
.reductions figure + figure b { color:#9333ea; }
</style>
