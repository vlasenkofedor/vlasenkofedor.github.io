<template>
  <section class="mb-5">
    <h3 class="section-title">Skills</h3>
    <div class="skills-wrapper">
      <div class="mb-3">
        <b>Technical</b>
        <ul class="right-list mt-1">
          <li
            v-for="(skill, index) in skillInfo"
            :key="index"
            class="right-list-item skill-row d-flex justify-content-between align-items-center mb-2"
          >
            <span class="skill-name">{{ skill.name }}</span>
            <span class="skill-level">{{ skill.level }}</span>
          </li>
        </ul>
      </div>

      <div class="mb-3">
        <b>Others</b>
        <ul class="tech-list mt-2">
          <li
            v-for="(skill, index) in otherSkillInfo"
            :key="index"
            class="tech-list-item"
          >
            <span class="badge bg-secondary">{{ skill }}</span>
          </li>
        </ul>
      </div>

      <div>
        <b>Professional</b>
        <ul class="tech-list mt-2">
          <li
            v-for="(skill, index) in proSkillInfo"
            :key="index"
            class="tech-list-item"
          >
            <span class="badge bg-secondary">{{ skill }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { SkillItem } from '@/types/resume'

defineProps<{
  skillInfo: SkillItem[]
  otherSkillInfo: string[]
  proSkillInfo: string[]
}>()
</script>
