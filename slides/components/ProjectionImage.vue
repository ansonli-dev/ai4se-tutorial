<script setup lang="ts">
import { resolveAssetUrl } from '@slidev/client/layoutHelper.ts'

defineProps<{ src: string, alt: string, labels?: string[], labelSide?: 'right' | 'bottom' }>()
</script>

<template>
  <a class="projection" :class="{ guided: labels, 'key-right': labelSide === 'right' }"
    :href="resolveAssetUrl(src)" :aria-label="'查看完整图 · ' + alt" target="_blank" rel="noopener">
    <img :src="resolveAssetUrl(src)" :alt="alt">
    <span v-if="labels" class="projection-key">
      <span v-for="label in labels" :key="label">{{ label }}</span>
    </span>
  </a>
</template>
