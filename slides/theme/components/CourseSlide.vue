<template>
  <div class="slidev-layout course-slide">
    <header class="course-header">
      <slot name="header" />
    </header>
    <main class="course-body">
      <slot />
    </main>
    <footer class="course-footer">
      <span>{{ $slidev.configs.title }}</span>
      <span><SlideCurrentNo /> / <SlidesTotal /></span>
    </footer>
  </div>
</template>
