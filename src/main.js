import './assets/main.css'
import { setColor } from './colorManager.js'
import { setLanguage } from './LanguageManager'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const myApp = createApp(App)

setColor()
setLanguage()

myApp.use(router)

myApp.mount('#app')

export { myApp }
