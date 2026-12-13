<script setup>
import CourseSlide from '../components/CourseSlide.vue'
</script>

<template>
  <CourseSlide>
    <template #header><slot name="header" /></template>
    <div class="full-figure-layout">
      <slot />
      <aside v-if="$slots.details" class="figure-details"><slot name="details" /></aside>
    </div>
  </CourseSlide>
</template>
