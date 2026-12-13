<script setup>
import CourseSlide from '../components/CourseSlide.vue'
</script>

<template>
  <CourseSlide>
    <template #header><slot name="header" /></template>
    <div class="explain-layout" :class="{ 'with-figure': $slots.figure }">
      <section class="explain-content"><slot /></section>
      <slot name="figure" />
    </div>
  </CourseSlide>
</template>
