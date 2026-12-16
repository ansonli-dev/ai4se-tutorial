<script setup lang="ts">
import { resolveAssetUrl } from '@slidev/client/layoutHelper.ts'

// Pixel coordinates in the unmodified source, shown beside the complete figure.
defineProps<{ source: string, region: [number, number, number, number], alt: string }>()
</script>

<template>
  <svg class="projection-detail" role="img" :aria-label="'原图局部 · ' + alt"
    :viewBox="region.join(' ')" :width="region[2]" :height="region[3]">
    <image :href="resolveAssetUrl(source)" />
  </svg>
</template>

<style>
.slidev-layout.course-slide.folio:has(.projection-detail):not(.vertical,.process,.report) {
  grid-template-columns: 362px minmax(0, 1fr);
}
.course-slide .atlas .projection-detail {
  display: block;
  width: 100%;
  max-width: 380px;
  height: auto;
  margin: 14px 0 0;
  outline: 1px solid #cbd5e1;
  overflow: hidden;
}
.course-slide .atlas aside .projection-detail + p { margin-top: 22px; }
.course-slide .atlas aside .projection-detail + p b { color: #7e22ce; }
.course-slide .atlas .projection-detail + .projection-detail { margin-top: 6px; }
</style>
