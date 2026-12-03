import 'bootstrap/dist/css/bootstrap.min.css'

import { createApp, createSSRApp } from 'vue'
import App from './App.vue'

const rootEl = document.getElementById('app')
const app = rootEl?.hasChildNodes() ? createSSRApp(App) : createApp(App)
app.mount('#app')
