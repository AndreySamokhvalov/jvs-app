<!-- views/MainChat.vue -->
<template>
  <div class="main-chat" v-if="!isLoading">
    <!-- Header -->
    <header class="chat-header">
      <button class="back-btn" @click="goBack">
        ←
      </button>
      <div class="chat-info">
        <div class="avatar">{{ currentChatAvatar }}</div>
        <div class="info">
          <h3>{{ chatTitle }}</h3>
          <span class="status">{{ chatStatus }}</span>
        </div>
      </div>
      <button class="menu-btn">
        ⋮
      </button>
    </header>

    <!-- Messages Area -->
    <ChatArea :messages="currentMessages" />

    <!-- Input Bar -->
    <InputBar 
      v-model:input-text="chatStore.inputText"
      @send="handleSend"
      @obi-command="handleObiCommand"
    />

    <!-- OBI Modal -->
    <OBIModal 
      v-if="chatStore.isModalOpen"
      @close="chatStore.closeObiModal"
      @add="handleAddMedia"
    />
  </div>
  <div v-else class="loading">
    Загрузка...
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useChatStore } from '../stores/chatStore'
import { useSettingsStore } from '../stores/settingsStore'
import ChatArea from '../components/ChatArea.vue'
import InputBar from '../components/InputBar.vue'
import OBIModal from '../components/OBIModal.vue'

const router = useRouter()
const route = useRoute()
const chatStore = useChatStore()
const settingsStore = useSettingsStore()
const isLoading = ref(true)

const currentDialogId = computed(() => route.params.id)

const currentMessages = computed(() => {
  if (currentDialogId.value === 'common') {
    return chatStore.commonMessages
  }
  return chatStore.currentChat.messages || []
})

const chatTitle = computed(() => {
  if (currentDialogId.value === 'common') {
    return 'Общий чат'
  }
  return chatStore.currentChat.name || 'Собеседник'
})

const currentChatAvatar = computed(() => {
  if (currentDialogId.value === 'common') {
    return '👥'
  }
  return chatStore.currentChat.avatar || chatStore.currentChat.name?.charAt(0) || '?'
})

const chatStatus = computed(() => {
  if (currentDialogId.value === 'common') {
    return `${chatStore.currentChat.members || 5} участников`
  }
  return chatStore.currentChat.status || 'был(а) недавно'
})

const loadDialog = async (dialogId) => {
  isLoading.value = true
  
  if (dialogId === 'common') {
    chatStore.currentChat = {
      id: 'common',
      name: 'Общий чат',
      avatar: '👥',
      isGroup: true,
      status: '5 участников',
      members: 5,
      messages: chatStore.commonMessages || []
    }
  } else {
    const dialog = chatStore.dialogs.find(d => d.id === dialogId)
    if (dialog) {
      chatStore.currentChat = {
        id: dialog.id,
        name: dialog.name,
        avatar: dialog.avatar,
        isGroup: false,
        status: dialog.status || 'онлайн',
        members: null,
        messages: chatStore.currentChat.messages || []
      }
    }
  }
  
  isLoading.value = false
}

// Следим за изменением ID диалога
watch(currentDialogId, (newId) => {
  if (newId) {
    loadDialog(newId)
  }
}, { immediate: true })

const goBack = () => {
  router.push('/dialogs')
}

const handleSend = () => {
  const message = chatStore.sendMessage(chatStore.inputText)
  if (message) {
    chatStore.setInputText('')
  }
}

const handleObiCommand = (type) => {
  console.log('Opening OBI modal with type:', type)
  chatStore.openObiModal(type)
}

const handleAddMedia = () => {
  if (chatStore.selectedMedia) {
    chatStore.inputText = `@${chatStore.selectedMedia.type}`
    chatStore.closeObiModal()
  }
}

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    settingsStore.setTheme(savedTheme)
  }
})
</script>

<style lang="scss" scoped>
.main-chat {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: var(--chat-bg);
}

.loading {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  font-size: 16px;
  color: var(--text-secondary);
}

.chat-header {
  background: var(--header-bg);
  border-bottom: 1px solid var(--border-color);
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  
  .back-btn, .menu-btn {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: var(--text-color);
    padding: 8px;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    transition: background 0.2s;
    
    &:hover {
      background: var(--bg-secondary);
    }
  }
  
  .chat-info {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 12px;
    
    .avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      color: white;
      font-size: 18px;
    }
    
    .info {
      h3 {
        font-size: 16px;
        font-weight: 600;
        margin-bottom: 2px;
      }
      
      .status {
        font-size: 12px;
        color: var(--text-secondary);
      }
    }
  }
}
</style>