import { createApp, createSSRApp } from 'vue'
import App from './App.vue'

import 'bootstrap/dist/css/bootstrap.min.css'
import '@/assets/css/style.css'

const rootEl = document.getElementById('app')
const app = rootEl?.hasChildNodes() ? createSSRApp(App) : createApp(App)
app.mount('#app')
