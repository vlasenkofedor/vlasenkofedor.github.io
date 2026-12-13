import type { Locale, ResumeData } from '@/types/resume'
import resumeDataEn from '@/data'
import resumeDataUa from '@/data.ua'

const RESUME_BY_LOCALE: Record<Locale, ResumeData> = {
  en: resumeDataEn,
  ua: resumeDataUa,
}

export function detectLocaleFromPath(pathname: string): Locale {
  const normalized = pathname.toLowerCase()
  return normalized === '/ua' || normalized.startsWith('/ua/') ? 'ua' : 'en'
}

export function getLocalePath(locale: Locale): string {
  return locale === 'ua' ? '/ua' : '/'
}

export function getResumeData(locale: Locale): ResumeData {
  return RESUME_BY_LOCALE[locale]
}
