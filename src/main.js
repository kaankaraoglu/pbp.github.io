import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/600.css'
import { createApp } from 'vue'
import './style.css'

// Each HTML page names its component in data-page.
const pages = import.meta.glob('./pages/*.vue', { eager: true })
const app = document.getElementById('app')
createApp(pages[`./pages/${app.dataset.page}.vue`].default).mount(app)
