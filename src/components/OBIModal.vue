<!-- components/OBIModal.vue -->
<template>
  <div class="obi-modal-overlay" @click.self="handleClose">
    <div class="obi-modal">
      <div class="modal-header">
        <h2>Библиотека ОБИ</h2>
        <button class="close-btn" @click="handleClose">×</button>
      </div>
      
      <div class="modal-tabs">
        <button
          v-for="tab in tabs"
          :key="tab.value"
          :class="['tab', { active: activeTab === tab.value }]"
          @click="activeTab = tab.value"
        >
          {{ tab.label }}
        </button>
      </div>
      
      <div class="modal-gallery">
        <MediaGallery
          :media-items="currentMedia"
          :active-type="activeTab"
          @select="handleSelect"
        />
      </div>
      
      <button class="add-btn" @click="handleAdd">
        Добавить
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useChatStore } from '../stores/chatStore'
import MediaGallery from './MediaGallery.vue'

const emit = defineEmits(['close', 'add'])
const chatStore = useChatStore()

const tabs = [
  { label: 'GIF', value: 'gif' },
  { label: 'Стикеры', value: 'sticker' },
  { label: 'Мемы', value: 'meme' },
  { label: 'Фото', value: 'photo' }
]

const activeTab = ref(chatStore.activeObiTab)

const currentMedia = computed(() => {
  return chatStore.obiMedia[activeTab.value] || []
})

const handleSelect = (media) => {
  chatStore.selectMedia(media)
}

const handleAdd = () => {
  if (chatStore.selectedMedia) {
    emit('add')
    handleClose()
  }
}

const handleClose = () => {
  emit('close')
}
</script>

<style lang="scss" scoped>
.obi-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.2s ease;
}

.obi-modal {
  background: var(--bg-color);
  border-radius: 16px;
  width: 90%;
  max-width: 600px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.3s ease;
  
  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border-color);
    
    h2 {
      font-size: 18px;
      font-weight: 600;
    }
    
    .close-btn {
      background: none;
      border: none;
      font-size: 28px;
      cursor: pointer;
      color: var(--text-secondary);
      width: 32px;
      height: 32px;
      border-radius: 50%;
      transition: background 0.2s;
      
      &:hover {
        background: var(--bg-secondary);
      }
    }
  }
  
  .modal-tabs {
    display: flex;
    gap: 4px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border-color);
    
    .tab {
      flex: 1;
      padding: 8px 16px;
      background: none;
      border: none;
      border-radius: 20px;
      font-size: 14px;
      cursor: pointer;
      color: var(--text-secondary);
      transition: all 0.2s;
      
      &.active {
        background: var(--message-bg-in);
        color: white;
      }
      
      &:hover:not(.active) {
        background: var(--bg-secondary);
      }
    }
  }
  
  .modal-gallery {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
  }
  
  .add-btn {
    margin: 16px;
    padding: 12px;
    background: var(--message-bg-in);
    color: white;
    border: none;
    border-radius: 24px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s;
    
    &:hover {
      opacity: 0.9;
    }
  }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from {
    transform: translateY(50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>