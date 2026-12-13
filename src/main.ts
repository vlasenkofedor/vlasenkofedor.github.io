import 'bootstrap/dist/css/bootstrap.min.css'

import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import { detectLocaleFromPath } from './locale'

const initialLocale = detectLocaleFromPath(window.location.pathname)
const rootEl = document.getElementById('app')
const app = rootEl?.hasChildNodes()
  ? createSSRApp(App, { initialLocale })
  : createApp(App, { initialLocale })
app.mount('#app')
