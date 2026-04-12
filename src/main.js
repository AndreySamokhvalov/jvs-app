// main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import './styles/main.scss'

// Устанавливаем начальную тему до монтирования приложения
const savedTheme = localStorage.getItem('theme')
if (savedTheme === 'dark') {
  document.body.classList.add('dark')
  document.body.classList.remove('light')
} else {
  document.body.classList.add('light')
  document.body.classList.remove('dark')
  if (!savedTheme) {
    localStorage.setItem('theme', 'light')
  }
}

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.mount('#app')