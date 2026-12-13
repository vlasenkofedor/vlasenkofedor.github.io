<template>
  <section class="mb-5 featured-projects-section">
    <h3 class="section-title">{{ title }}</h3>
    <div class="featured-projects-grid">
      <article
        v-for="project in projects"
        :key="project.name"
        class="project-card shadow"
      >
        <a
          class="project-banner-link"
          :href="project.primaryLink"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`${openPrefix} ${project.name}`"
        >
          <img
            class="project-banner-img"
            :src="`/${project.banner}`"
            :alt="project.bannerAlt"
            width="960"
            height="540"
            loading="eager"
            decoding="async"
          />
        </a>

        <div class="project-card-body">
          <div class="project-card-header">
            <div class="project-title-row">
              <h4 class="project-title">
                <a
                  class="project-title-link"
                  :href="project.primaryLink"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ project.name }}
                </a>
              </h4>
              <span class="project-badge">{{ project.badge }}</span>
            </div>
            <p class="project-subtitle">{{ project.subtitle }}</p>
          </div>

          <div class="project-links">
            <a
              class="project-link-pill project-link-primary"
              :href="project.primaryLink"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon
                :name="project.primaryLinkIcon || 'arrow-up-right'"
                size="14px"
                class="project-link-icon"
              />
              <span>{{ project.primaryLinkLabel }}</span>
            </a>

            <a
              v-for="sec in project.secondaryLinks || []"
              :key="sec.url"
              class="project-link-pill"
              :href="sec.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon
                :name="sec.icon || 'arrow-up-right'"
                size="14px"
                class="project-link-icon"
              />
              <span>{{ sec.label }}</span>
            </a>
          </div>

          <p class="project-summary">{{ project.summary }}</p>

          <ul v-if="project.metrics.length > 0" class="project-metrics">
            <li
              v-for="(metric, mIdx) in project.metrics"
              :key="mIdx"
              class="project-metric-chip"
            >
              {{ metric }}
            </li>
          </ul>

          <ul v-if="project.highlights.length > 0" class="project-highlights">
            <li v-for="(item, hIdx) in project.highlights" :key="hIdx">
              {{ item }}
            </li>
          </ul>

          <p v-if="project.scopeNote" class="project-scope">
            {{ project.scopeNote }}
          </p>

          <div v-if="project.techs.length > 0" class="project-techs">
            <ul class="tech-list">
              <li
                v-for="(tech, tIdx) in project.techs"
                :key="tIdx"
                class="tech-list-item"
              >
                <span class="badge bg-secondary badge-pill p-2">{{ tech }}</span>
              </li>
            </ul>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup lang="ts">
import Icon from '@/components/Icon.vue'
import type { FeaturedProjectItem } from '@/types/resume'

withDefaults(
  defineProps<{
    projects: FeaturedProjectItem[]
    title?: string
    openPrefix?: string
  }>(),
  {
    title: 'Featured End-to-End Projects',
    openPrefix: 'Open',
  },
)
</script>
