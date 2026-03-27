import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router/router'

//import './assets/main.css'
import vuetify from "./plugins/vuetify";
import '@fortawesome/fontawesome-free/js/all'

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.use(vuetify)
app.use(router)

app.mount('#app')
