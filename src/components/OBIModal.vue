<template>
  <div v-if="isModalOpen" class="modal-overlay" @click.self="closeModal">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Библиотека медиа</h3>
        <button @click="closeModal" class="close-button">×</button>
      </div>
      <div class="tabs">
        <button
          v-for="tab in tabs"
          :key="tab"
          @click="setActiveTab(tab)"
          :class="['tab', { active: activeTab === tab }]"
        >
          {{ tab }}
        </button>
      </div>
      <MediaGallery
        :media-type="activeTab"
        @select-media="selectMedia"
      />
      <div class="modal-footer">
        <button @click="closeModal" class="cancel-button">Отмена</button>
        <button
          @click="addSelectedMedia"
          :disabled="!selectedMedia"
          class="add-button"
        >
          Добавить
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useChatStore } from '@/stores/chatStore'
import MediaGallery from './MediaGallery.vue'

const chatStore = useChatStore()

// Вычисляемые свойства из store
const isModalOpen = computed(() => chatStore.isModalOpen)
const activeTab = computed(() => chatStore.activeMediaType)
const selectedMedia = computed(() => chatStore.selectedMedia)

const tabs = ['GIF', 'Стикер', 'Мем', 'Фото']

const setActiveTab = (tab) => {
  chatStore.setActiveMediaType(tab.toLowerCase())
}

const selectMedia = (media) => {
  chatStore.setSelectedMedia(media)
}

const addSelectedMedia = () => {
  // Здесь можно добавить логику вставки медиа в поле ввода
  closeModal()
}

const closeModal = () => {
  chatStore.toggleModal(false)
  chatStore.setSelectedMedia(null)
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.modal-content {
  background: white;
  border-radius: 12px;
  width: 90%;
  max-width: 600px;
  max-height: 80vh;
  display: flex;
  flex-direction: column;
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #eee;
}
.close-button {
  font-size: 24px;
  background: none;
  border: none;
  cursor: pointer;
}
.tabs {
  display: flex;
  border-bottom: 1px solid #ddd;
}
.tab {
  padding: 12px 16px;
  border: none;
  background: none;
  cursor: pointer;
}
.tab.active {
  border-bottom: 3px solid #007bff;
  color: #007bff;
}
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px;
  border-top: 1px solid #eee;
}
.cancel-button, .add-button {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.add-button {
  background: #007bff;
  color: white;
}
.add-button:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>
