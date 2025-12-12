import './assets/main.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import { createApp } from 'vue'
import store from './stores'

import App from './App.vue'

const app = createApp(App)
app.use(store);
app.mount('#app')
