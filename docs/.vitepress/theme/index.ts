import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import HomeDesk from './components/HomeDesk.vue'
import DocActionBar from './components/DocActionBar.vue'
import FlowDiagram from './components/FlowDiagram.vue'
import DownloadCard from './components/DownloadCard.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomeDesk', HomeDesk)
    app.component('DocActionBar', DocActionBar)
    app.component('FlowDiagram', FlowDiagram)
    app.component('DownloadCard', DownloadCard)
  },
} satisfies Theme
