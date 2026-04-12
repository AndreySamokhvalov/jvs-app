<!-- App.vue -->
<template>
  <div :class="['app', theme]">
    <div class="app-container">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useSettingsStore } from './stores/settingsStore'

const settingsStore = useSettingsStore()
const theme = computed(() => settingsStore.theme)

onMounted(() => {
  // Инициализируем тему при загрузке приложения
  settingsStore.initTheme()
})
</script>

<style lang="scss">
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  overflow: hidden;
}

body.light {
  --bg-color: #ffffff;
  --bg-secondary: #f0f2f5;
  --chat-bg: #efeae2;
  --message-bg-out: #e4e6eb;
  --message-bg-in: #0084ff;
  --text-color: #050505;
  --text-secondary: #65676b;
  --border-color: #e4e6eb;
  --header-bg: #ffffff;
  --input-bg: #f0f2f5;
}

body.dark {
  --bg-color: #0a0a0a;
  --bg-secondary: #1c1c1e;
  --chat-bg: #0f0f0f;
  --message-bg-out: #1c1c1e;
  --message-bg-in: #2b5278;
  --text-color: #ffffff;
  --text-secondary: #8e8e93;
  --border-color: #2c2c2e;
  --header-bg: #1c1c1e;
  --input-bg: #1c1c1e;
}

.app {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg-color);
  color: var(--text-color);
}

.app-container {
  max-width: 1440px;
  width: 100%;
  margin: 0 auto;
  height: 100vh;
  background: var(--bg-color);
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
}

@media (max-width: 768px) {
  .app-container {
    max-width: 100%;
    box-shadow: none;
  }
}
</style>