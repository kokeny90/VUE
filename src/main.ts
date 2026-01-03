import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community'
// Register all community features
ModuleRegistry.registerModules([AllCommunityModule])

createApp(App).mount('#app')
