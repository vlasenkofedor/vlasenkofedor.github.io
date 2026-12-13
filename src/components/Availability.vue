<template>
  <section class="mb-5">
    <h3 class="section-title">{{ title }}</h3>
    <div class="availability-card">
      <dl class="availability-list">
        <div
          v-for="(item, index) in availabilityInfo"
          :key="item.label"
          class="availability-row"
        >
          <dt class="availability-label">{{ item.label }}</dt>
          <dd class="availability-value">
            <span v-if="index === 0" class="availability-status-dot" aria-hidden="true" />
            <span>{{ item.value }}</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { AvailabilityItem } from '@/types/resume'

withDefaults(
  defineProps<{
    availabilityInfo: AvailabilityItem[]
    title?: string
  }>(),
  { title: 'Availability' },
)
</script>
