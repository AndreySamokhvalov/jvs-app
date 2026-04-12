<!-- views/Dialogs.vue -->
<template>
  <div class="dialogs-view">
    <header class="dialogs-header">
      <h2>Диалоги</h2>
    </header>
    
    <div class="dialogs-list">
      <!-- Только личные диалоги -->
      <div
        v-for="dialog in chatStore.dialogs"
        :key="dialog.id"
        class="dialog-item"
        @click="openChat(dialog)"
      >
        <div class="avatar">{{ dialog.avatar }}</div>
        <div class="dialog-info">
          <div class="dialog-name">{{ dialog.name }}</div>
          <div class="last-message">{{ dialog.lastMessage }}</div>
        </div>
        <div class="dialog-meta">
          <div class="time">{{ dialog.time }}</div>
          <div v-if="dialog.unread > 0" class="unread">{{ dialog.unread }}</div>
        </div>
      </div>
    </div>
    
    <BottomNav />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useChatStore } from '../stores/chatStore'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()
const chatStore = useChatStore()

const openChat = (dialog) => {
  chatStore.currentDialogId = dialog.id
  router.push(`/chat/${dialog.id}`)
}
</script>

<style lang="scss" scoped>
.dialogs-view {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: var(--bg-color);
}

.dialogs-header {
  padding: 20px 16px;
  background: var(--header-bg);
  border-bottom: 1px solid var(--border-color);
  
  h2 {
    font-size: 24px;
    font-weight: 700;
  }
}

.dialogs-list {
  flex: 1;
  overflow-y: auto;
  
  .dialog-item {
    display: flex;
    align-items: center;
    padding: 12px 16px;
    cursor: pointer;
    transition: background 0.2s;
    
    &:hover {
      background: var(--bg-secondary);
    }
    
    .avatar {
      width: 50px;
      height: 50px;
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
    
    .dialog-info {
      flex: 1;
      
      .dialog-name {
        font-weight: 600;
        margin-bottom: 4px;
      }
      
      .last-message {
        font-size: 13px;
        color: var(--text-secondary);
      }
    }
    
    .dialog-meta {
      text-align: right;
      
      .time {
        font-size: 11px;
        color: var(--text-secondary);
        margin-bottom: 4px;
      }
      
      .unread {
        background: #0084ff;
        color: white;
        border-radius: 12px;
        padding: 2px 6px;
        font-size: 11px;
        font-weight: 600;
      }
    }
  }
}
</style>