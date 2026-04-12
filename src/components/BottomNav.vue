<!-- components/BottomNav.vue -->
<template>
  <nav class="bottom-nav">
    <router-link to="/dialogs" class="nav-item" :class="{ active: isDialogsActive }">
      <span class="icon">💬</span>
      <span class="label">Диалоги</span>
    </router-link>
    
    <router-link to="/chat/common" class="nav-item" :class="{ active: isCommonActive }">
      <span class="icon">👥</span>
      <span class="label">Общий</span>
    </router-link>
    
    <router-link to="/settings" class="nav-item" :class="{ active: isSettingsActive }">
      <span class="icon">⚙️</span>
      <span class="label">Настройки</span>
    </router-link>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isDialogsActive = computed(() => {
  return route.path === '/dialogs'
})

const isCommonActive = computed(() => {
  return route.path === '/chat/common'
})

const isSettingsActive = computed(() => {
  return route.path === '/settings'
})
</script>

<style lang="scss" scoped>
.bottom-nav {
  background: var(--header-bg);
  border-top: 1px solid var(--border-color);
  display: flex;
  padding: 8px 16px 12px;
  gap: 8px;
  
  .nav-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    text-decoration: none;
    color: var(--text-secondary);
    padding: 8px;
    border-radius: 12px;
    transition: all 0.2s ease;
    cursor: pointer;
    
    // При наведении меняется стиль
    &:hover {
      background: var(--bg-secondary);
      transform: translateY(-2px);
    }
    
    // Активная кнопка
    &.active {
      color: #0084ff;
      background: rgba(0, 132, 255, 0.15);
      
      &:hover {
        background: rgba(0, 132, 255, 0.25);
      }
    }
    
    .icon {
      font-size: 24px;
    }
    
    .label {
      font-size: 11px;
      font-weight: 500;
    }
  }
}
</style>