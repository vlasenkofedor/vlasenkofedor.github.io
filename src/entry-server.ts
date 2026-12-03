import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import resumeData from '@/data'

/**
 * Renders the root Vue application to an HTML string for static pre-rendering.
 */
export async function render(): Promise<string> {
  const app = createSSRApp(App)
  return renderToString(app)
}

export { resumeData }
