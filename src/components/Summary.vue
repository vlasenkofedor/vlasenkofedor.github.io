<template>
  <section class="mb-5">
    <h3 class="section-title">{{ title }}</h3>
    <p class="mb-0">{{ summaryInfo }}</p>
  </section>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    summaryInfo: string
    title?: string
  }>(),
  { title: 'Summary' },
)
</script>
