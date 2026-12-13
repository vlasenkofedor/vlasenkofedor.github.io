import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import resumeData from '@/data'
import resumeDataUa from '@/data.ua'
import type { Locale } from '@/types/resume'

/**
 * Renders the root Vue application to an HTML string for static pre-rendering.
 */
export async function render(locale: Locale = 'en'): Promise<string> {
  const app = createSSRApp(App, { initialLocale: locale })
  return renderToString(app)
}

export { resumeData, resumeDataUa }
