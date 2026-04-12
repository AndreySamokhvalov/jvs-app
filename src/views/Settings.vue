<!-- views/Settings.vue -->
<template>
  <div class="settings-view">
    <header class="settings-header">
      <button class="back-btn" @click="goBack">←</button>
      <h2>Настройки</h2>
    </header>
    
    <div class="settings-list">
      <div class="settings-section">
        <h3>Личный кабинет</h3>
        <div class="settings-item" @click="editProfile">
          <div class="avatar">{{ settingsStore.user.avatar }}</div>
          <div class="info">
            <div class="name">{{ settingsStore.user.name }}</div>
            <div class="phone">{{ settingsStore.user.phone }}</div>
          </div>
          <span class="arrow">→</span>
        </div>
      </div>
      
      <div class="settings-section">
        <h3>Оформление</h3>
        <div class="settings-item" @click="toggleTheme">
          <span class="icon">🌓</span>
          <span class="label">Темная тема</span>
          <label class="switch">
            <input type="checkbox" v-model="isDarkMode" @change="toggleTheme">
            <span class="slider"></span>
          </label>
        </div>
      </div>
      
      <div class="settings-section">
        <h3>Уведомления</h3>
        <div class="settings-item">
          <span class="icon">🔔</span>
          <span class="label">Включить уведомления</span>
          <label class="switch">
            <input type="checkbox" v-model="settingsStore.notifications.enabled">
            <span class="slider"></span>
          </label>
        </div>
        <div class="settings-item" v-if="settingsStore.notifications.enabled">
          <span class="icon">🔊</span>
          <span class="label">Звук уведомлений</span>
          <label class="switch">
            <input type="checkbox" v-model="settingsStore.notifications.sound">
            <span class="slider"></span>
          </label>
        </div>
        <div class="settings-item" v-if="settingsStore.notifications.enabled">
          <span class="icon">👁️</span>
          <span class="label">Показывать текст</span>
          <label class="switch">
            <input type="checkbox" v-model="settingsStore.notifications.preview">
            <span class="slider"></span>
          </label>
        </div>
      </div>
    </div>
    
    <BottomNav />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useSettingsStore } from '../stores/settingsStore'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()
const settingsStore = useSettingsStore()

const isDarkMode = computed({
  get: () => settingsStore.theme === 'dark',
  set: (val) => {}
})

const goBack = () => {
  router.back()
}

const toggleTheme = () => {
  settingsStore.toggleTheme()
}

const editProfile = () => {
  // In a real app, open profile edit modal
  alert('Редактирование профиля будет доступно в следующей версии')
}
</script>

<style lang="scss" scoped>
.settings-view {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: var(--bg-color);
}

.settings-header {
  display: flex;
  align-items: center;
  padding: 16px;
  background: var(--header-bg);
  border-bottom: 1px solid var(--border-color);
  
  .back-btn {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: var(--text-color);
    margin-right: 12px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    
    &:hover {
      background: var(--bg-secondary);
    }
  }
  
  h2 {
    font-size: 20px;
    font-weight: 600;
  }
}

.settings-list {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  
  .settings-section {
    margin-bottom: 24px;
    
    h3 {
      font-size: 13px;
      color: var(--text-secondary);
      margin-bottom: 8px;
      padding-left: 8px;
    }
    
    .settings-item {
      display: flex;
      align-items: center;
      padding: 12px;
      background: var(--bg-secondary);
      border-radius: 12px;
      margin-bottom: 8px;
      cursor: pointer;
      transition: background 0.2s;
      
      &:hover {
        background: var(--border-color);
      }
      
      .avatar {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        color: white;
        font-size: 20px;
        margin-right: 12px;
      }
      
      .info {
        flex: 1;
        
        .name {
          font-weight: 600;
          margin-bottom: 4px;
        }
        
        .phone {
          font-size: 13px;
          color: var(--text-secondary);
        }
      }
      
      .icon {
        font-size: 24px;
        margin-right: 12px;
      }
      
      .label {
        flex: 1;
      }
      
      .arrow {
        font-size: 20px;
        color: var(--text-secondary);
      }
      
      .switch {
        position: relative;
        display: inline-block;
        width: 50px;
        height: 24px;
        
        input {
          opacity: 0;
          width: 0;
          height: 0;
          
          &:checked + .slider {
            background-color: #0084ff;
          }
          
          &:checked + .slider:before {
            transform: translateX(26px);
          }
        }
        
        .slider {
          position: absolute;
          cursor: pointer;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: #ccc;
          transition: 0.3s;
          border-radius: 24px;
          
          &:before {
            position: absolute;
            content: "";
            height: 20px;
            width: 20px;
            left: 2px;
            bottom: 2px;
            background-color: white;
            transition: 0.3s;
            border-radius: 50%;
          }
        }
      }
    }
  }
}
</style>