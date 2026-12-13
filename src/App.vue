<template>
  <main class="main-page text-center" ref="pageRef">
    <div class="main-page-inner mx-auto text-start bg-white shadow-lg position-relative">
      <div v-if="isExportVisible" class="action-buttons">
        <a
          class="action-btn flag-btn"
          :href="targetLocalePath"
          :title="data.ui.switchLanguageTitle"
          :aria-label="data.ui.switchLanguageAria"
          @click.exact.prevent="switchLocale"
        >
          <svg
            v-if="currentLocale === 'en'"
            class="flag-svg"
            viewBox="0 0 32 32"
            aria-hidden="true"
          >
            <rect width="32" height="16" y="0" fill="#0057B7" />
            <rect width="32" height="16" y="16" fill="#FFD700" />
          </svg>
          <svg
            v-else
            class="flag-svg"
            viewBox="0 0 32 32"
            aria-hidden="true"
          >
            <rect width="32" height="32" fill="#FFFFFF" />
            <rect width="32" height="2.46" y="0" fill="#B22234" />
            <rect width="32" height="2.46" y="4.92" fill="#B22234" />
            <rect width="32" height="2.46" y="9.85" fill="#B22234" />
            <rect width="32" height="2.46" y="14.77" fill="#B22234" />
            <rect width="32" height="2.46" y="19.69" fill="#B22234" />
            <rect width="32" height="2.46" y="24.62" fill="#B22234" />
            <rect width="32" height="2.46" y="29.54" fill="#B22234" />
            <rect width="15" height="17.23" x="0" y="0" fill="#3C3B6E" />
            <g fill="#FFFFFF">
              <circle cx="3" cy="3" r="0.9" />
              <circle cx="7.5" cy="3" r="0.9" />
              <circle cx="12" cy="3" r="0.9" />
              <circle cx="5.25" cy="6" r="0.9" />
              <circle cx="9.75" cy="6" r="0.9" />
              <circle cx="3" cy="9" r="0.9" />
              <circle cx="7.5" cy="9" r="0.9" />
              <circle cx="12" cy="9" r="0.9" />
              <circle cx="5.25" cy="12" r="0.9" />
              <circle cx="9.75" cy="12" r="0.9" />
              <circle cx="3" cy="15" r="0.9" />
              <circle cx="7.5" cy="15" r="0.9" />
              <circle cx="12" cy="15" r="0.9" />
            </g>
          </svg>
        </a>

        <button
          class="action-btn"
          :title="data.ui.exportPdfTitle"
          :aria-label="data.ui.exportPdfAria"
          @click="exportPdf"
        >
          <Icon name="file-arrow-down" size="22px" />
        </button>

        <button
          v-if="isShareAvailable"
          class="action-btn"
          :title="data.ui.shareTitle"
          :aria-label="data.ui.shareTitle"
          @click="shareResume"
        >
          <Icon name="share-nodes" size="22px" />
        </button>
      </div>

      <Intro
        :intro-info="data.introInfo"
        :contact-info="data.contactInfo"
        :social-media-info="data.socialMediaInfo"
      />

      <div class="p-5">
        <div class="row">
          <div class="col-12">
            <Availability
              :availability-info="data.availabilityInfo"
              :title="data.ui.availabilityTitle"
            />
          </div>
        </div>

        <div class="row">
          <div class="col-12">
            <Summary
              :summary-info="data.summaryInfo"
              :title="data.ui.summaryTitle"
            />
          </div>
        </div>

        <div class="row">
          <div class="col-12">
            <FeaturedProjects
              :projects="data.featuredProjects"
              :title="data.ui.featuredProjectsTitle"
              :open-prefix="data.ui.openProjectPrefix"
            />
          </div>
        </div>

        <div class="row">
          <div class="col-lg-8">
            <Experience
              :experience-info="data.experinceInfo"
              :title="data.ui.workExperienceTitle"
              :technologies-label="data.ui.technologiesUsed"
            />
          </div>
          <div class="col-lg-4">
            <Education
              :education-info="data.educationInfo"
              :title="data.ui.educationTitle"
            />
            <Skill
              :skill-info="data.skillInfo"
              :other-skill-info="data.otherSkillInfo"
              :pro-skill-info="data.proSkillInfo"
              :title="data.ui.skillsTitle"
              :technical-label="data.ui.skillsTechnical"
              :others-label="data.ui.skillsOthers"
              :professional-label="data.ui.skillsProfessional"
            />
            <Interest
              :interest-info="data.interestInfo"
              :title="data.ui.interestTitle"
            />
            <Example
              :examples="data.examples"
              :title="data.ui.examplesTitle"
            />
          </div>
        </div>

        <div class="row">
          <div class="col-lg-4">
            <Language
              :language-info="data.languageInfo"
              :title="data.ui.languageTitle"
            />
          </div>
          <div class="col-lg-8">
            <Volunteer
              :volunteer-info="data.volunteerInfo"
              :title="data.ui.volunteerTitle"
            />
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'

import Intro from '@/components/Intro.vue'
import Availability from '@/components/Availability.vue'
import Summary from '@/components/Summary.vue'
import FeaturedProjects from '@/components/FeaturedProjects.vue'
import Education from '@/components/Education.vue'
import Experience from '@/components/Experience.vue'
import Language from '@/components/Language.vue'
import Interest from '@/components/Interest.vue'
import Example from '@/components/Example.vue'
import Volunteer from '@/components/Volunteer.vue'
import Skill from '@/components/Skill.vue'
import Icon from '@/components/Icon.vue'

import type { Locale } from '@/types/resume'
import { detectLocaleFromPath, getLocalePath, getResumeData } from '@/locale'

const props = withDefaults(
  defineProps<{
    initialLocale?: Locale
  }>(),
  {
    initialLocale: 'en',
  },
)

const currentLocale = ref<Locale>(props.initialLocale)
const data = computed(() => getResumeData(currentLocale.value))
const targetLocale = computed<Locale>(() => (currentLocale.value === 'en' ? 'ua' : 'en'))
const targetLocalePath = computed(() => getLocalePath(targetLocale.value))

const pageRef = ref<HTMLElement | null>(null)
const isExporting = ref(false)
const isShareAvailable = ref(false)

const isExportVisible = computed(() => !isExporting.value)

function syncDocumentMeta(locale: Locale): void {
  if (typeof document === 'undefined') return
  const resume = getResumeData(locale)
  document.documentElement.lang = locale === 'ua' ? 'uk' : 'en'
  document.title = resume.ui.pageTitle
}

function switchLocale(): void {
  const next = targetLocale.value
  const nextPath = getLocalePath(next)
  currentLocale.value = next
  syncDocumentMeta(next)
  if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
    window.history.pushState({ locale: next }, '', nextPath)
  }
}

function handlePopState(): void {
  if (typeof window === 'undefined') return
  const next = detectLocaleFromPath(window.location.pathname)
  currentLocale.value = next
  syncDocumentMeta(next)
}

// Check Web Share API support and sync browser navigation state after mount (SSR-safe)
onMounted(() => {
  const detected = detectLocaleFromPath(window.location.pathname)
  if (detected !== currentLocale.value) {
    currentLocale.value = detected
  }
  syncDocumentMeta(currentLocale.value)
  window.addEventListener('popstate', handlePopState)

  isShareAvailable.value =
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ url: window.location.href })
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('popstate', handlePopState)
  }
})

async function shareResume(): Promise<void> {
  const shareUrl = new URL(getLocalePath(currentLocale.value), window.location.origin).href
  try {
    await navigator.share({
      title: data.value.ui.pageTitle,
      text: data.value.ui.shareText,
      url: shareUrl,
    })
  } catch (error) {
    // User cancelled share or share failed — not an error worth logging
    if (error instanceof Error && error.name !== 'AbortError') {
      console.error('Share failed:', error)
    }
  }
}

// A4 dimensions in millimeters
const A4_WIDTH_MM = 210
const HTML2CANVAS_SCALE = 2

async function exportPdf(): Promise<void> {
  const el = pageRef.value?.querySelector<HTMLElement>('.main-page-inner')
  if (!el) return

  isExporting.value = true
  await nextTick()

  try {
    const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
      import('html2canvas'),
      import('jspdf'),
    ])

    // Ensure all images (including WebP project banners) are fully loaded and decoded before capture
    const images = Array.from(el.querySelectorAll<HTMLImageElement>('img'))
    await Promise.all(
      images.map((img) => {
        if (img.complete && img.naturalWidth > 0) {
          return typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve()
        }
        return new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true })
          img.addEventListener('error', () => resolve(), { once: true })
        })
      }),
    )

    const elRect = el.getBoundingClientRect()

    // Capture the full resume as a high-res canvas
    const canvas = await html2canvas(el, {
      scale: HTML2CANVAS_SCALE,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      ignoreElements: (element: Element) => element.classList.contains('action-buttons'),
    })

    const imgData = canvas.toDataURL('image/jpeg', 0.88)

    // Convert pixel dimensions to PDF millimeters
    const pxToMM = A4_WIDTH_MM / canvas.width
    const totalHeightMM = canvas.height * pxToMM

    // Create a single continuous PDF page matching the full content height
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: [A4_WIDTH_MM, totalHeightMM],
      compress: true,
    })

    pdf.addImage(imgData, 'JPEG', 0, 0, A4_WIDTH_MM, totalHeightMM, undefined, 'FAST')

    // Add interactive clickable links
    const domPxToMM = A4_WIDTH_MM / elRect.width
    const linkElements = Array.from(el.querySelectorAll<HTMLAnchorElement>('a[href]'))

    for (const a of linkElements) {
      const href = a.href
      if (!href || href.startsWith('javascript:')) continue

      const clientRects = Array.from(a.getClientRects())
      for (const r of clientRects) {
        if (r.width === 0 || r.height === 0) continue
        pdf.link(
          (r.left - elRect.left) * domPxToMM,
          (r.top - elRect.top) * domPxToMM,
          r.width * domPxToMM,
          r.height * domPxToMM,
          { url: href },
        )
      }
    }

    pdf.save(data.value.ui.pdfFilename)
  } catch (error) {
    console.error('PDF export failed:', error)
  } finally {
    isExporting.value = false
  }
}

</script>

<style>
/* Theme: Apple Premium  ← change to style.css to revert */
@import './assets/css/style-apple.css';

.action-buttons {
  position: absolute;
  right: 24px;
  top: 24px;
  display: flex;
  flex-direction: row;
  gap: 10px;
  align-items: center;
  z-index: 10;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--color-bg, #f5f5f7);
  border: 1px solid var(--color-border, #d2d2d7);
  color: #111111;
  font-size: 20px;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  text-decoration: none;
}

.action-btn:hover {
  background: #ffffff;
  color: var(--color-accent, #0071e3);
  border-color: var(--color-accent, #0071e3);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.action-btn:active {
  transform: scale(0.95);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.flag-btn {
  padding: 0;
  overflow: hidden;
  border-width: 1.5px;
}

.flag-svg {
  width: 100%;
  height: 100%;
  display: block;
}

/* ─── Mobile specific: vertical stack in top right corner ─── */
@media (max-width: 768px) {
  .action-buttons {
    top: 16px;
    right: 16px;
    flex-direction: column;
    gap: 8px;
  }

  .action-btn {
    width: 36px;
    height: 36px;
    font-size: 15px;
  }
}
</style>
