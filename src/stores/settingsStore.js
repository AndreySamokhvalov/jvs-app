// stores/settingsStore.js
import { defineStore } from 'pinia'

export const useSettingsStore = defineStore('settings', {
  state: () => ({
    theme: 'light', // По умолчанию светлая тема
    notifications: {
      enabled: true,
      sound: true,
      preview: true
    },
    user: {
      name: 'Алексей',
      phone: '+7 (999) 123-45-67',
      avatar: 'А',
      status: 'В сети'
    }
  }),
  
  actions: {
    initTheme() {
      // Загружаем тему из localStorage при инициализации
      const savedTheme = localStorage.getItem('theme')
      if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
        this.theme = savedTheme
      } else {
        this.theme = 'light'
        localStorage.setItem('theme', 'light')
      }
      this.applyTheme()
    },
    
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light'
      localStorage.setItem('theme', this.theme)
      this.applyTheme()
    },
    
    setTheme(theme) {
      if (theme === 'light' || theme === 'dark') {
        this.theme = theme
        localStorage.setItem('theme', theme)
        this.applyTheme()
      }
    },
    
    applyTheme() {
      // Применяем тему к body
      if (this.theme === 'dark') {
        document.body.classList.add('dark')
        document.body.classList.remove('light')
      } else {
        document.body.classList.add('light')
        document.body.classList.remove('dark')
      }
    },
    
    updateUser(data) {
      this.user = { ...this.user, ...data }
    },
    
    toggleNotification(key) {
      if (key in this.notifications) {
        this.notifications[key] = !this.notifications[key]
      }
    }
  }
})