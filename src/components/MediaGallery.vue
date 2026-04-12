<!-- components/MediaGallery.vue -->
<template>
  <div class="media-gallery">
    <div
      v-for="item in mediaItems"
      :key="item.id"
      :class="['media-item', { selected: isSelected(item) }]"
      @click="selectItem(item)"
    >
      <img :src="item.url" :alt="item.title" class="media-preview" />
      <div class="media-title">{{ item.title }}</div>
    </div>
  </div>
</template>

<script setup>
import { useChatStore } from '../stores/chatStore'

const props = defineProps({
  mediaItems: {
    type: Array,
    required: true
  },
  activeType: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['select'])
const chatStore = useChatStore()

const isSelected = (item) => {
  return chatStore.selectedMedia?.id === item.id
}

const selectItem = (item) => {
  emit('select', item)
}
</script>

<style lang="scss" scoped>
.media-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 16px;
  
  .media-item {
    cursor: pointer;
    text-align: center;
    padding: 8px;
    border-radius: 12px;
    transition: all 0.2s;
    
    &:hover {
      background: var(--bg-secondary);
      transform: translateY(-2px);
    }
    
    &.selected {
      background: var(--message-bg-in);
      
      .media-title {
        color: white;
      }
    }
    
    .media-preview {
      width: 100%;
      height: 120px;
      object-fit: cover;
      border-radius: 8px;
      margin-bottom: 8px;
    }
    
    .media-title {
      font-size: 12px;
      color: var(--text-secondary);
    }
  }
}
</style>