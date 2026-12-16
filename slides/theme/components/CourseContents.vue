<script setup lang="ts">
import { useNav } from '@slidev/client'
import { computed } from 'vue'

interface Entry {
  no: number
  title: string
  label?: string
}
const props = defineProps<{ entries?: Entry[], shortcut?: Entry }>()
const { slides } = useNav()
const sections = computed(() => {
  const entries: Entry[] = props.entries ?? slides.value
    .filter(slide => slide.meta.slide.frontmatter.class?.split(/\s+/).includes('course-section'))
    .map(slide => ({ no: slide.no, title: slide.meta.slide.title }))
  const ranges = entries.map((entry, index) => ({
    ...entry,
    last: entries[index + 1] ? entries[index + 1].no - 1 : slides.value.length,
  }))
  if (props.shortcut) ranges.push({ ...props.shortcut, last: props.shortcut.no })
  return ranges
})
</script>

<template>
  <nav aria-label="章节目录">
    <ol class="course-contents">
      <li v-for="(section, index) in sections" :key="section.no">
        <Link :to="section.no" @click="($event.currentTarget as HTMLAnchorElement).blur()">
          <span class="course-contents-number" aria-hidden="true">{{ section.label ?? String(index + 1).padStart(2, '0') }}</span>
          <span>{{ section.title }}</span>
          <span class="course-page-range">{{ section.no }}<template v-if="section.last !== section.no">–{{ section.last }}</template> 页</span>
          <svg class="page-map" :viewBox="'0 0 ' + slides.length + ' 1'" preserveAspectRatio="none" aria-hidden="true">
            <rect width="100%" height="1" fill="#e5e7eb" />
            <rect :x="section.no - 1" :width="section.last - section.no + 1" height="1" fill="var(--accent)" />
          </svg>
        </Link>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.course-slide .course-contents li { border-bottom: 0; }
.course-slide .course-contents a { row-gap: 12px; }
.page-map { grid-column: 2 / -1; width: 100%; height: 7px; }
</style>
