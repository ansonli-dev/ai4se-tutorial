<script setup lang="ts">
import { resolveAssetUrl } from '@slidev/client/layoutHelper.ts'

const figures = [
  { path: '/figures/openai-session-trimming.jpg', caption: '裁剪', alt: '移除上方括号内的旧消息，保留近期消息。' },
  { path: '/figures/openai-session-summarization.jpg', caption: '摘要', alt: '旧消息压缩为绿色摘要，放在近期消息之前。' },
]
</script>

<template>
  <div class="atlas reductions">
    <figure v-for="item in figures" :key="item.path">
      <ProjectionImage :src="item.path" :alt="item.alt" />
      <figcaption><b>{{ item.caption }}</b>{{ item.alt }}</figcaption>
    </figure>
    <div class="sources">
      原图 · <a href="https://developers.openai.com/cookbook/examples/agents_sdk/session_memory" target="_blank" rel="noopener">OpenAI Cookbook · Session Memory</a> · <a :href="resolveAssetUrl('/figures/OPENAI-MIT.txt')" target="_blank" rel="noopener">MIT</a>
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
