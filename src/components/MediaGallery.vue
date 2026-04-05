<template>
  <div class="media-gallery">
    <div v-if="loading" class="loading">Загрузка...</div>
    <div v-else-if="media.length === 0" class="no-media">Медиа не найдено</div>
    <div v-else class="media-grid">
      <div
        v-for="item in media"
        :key="item.id"
        @click="selectItem(item)"
        :class="['media-item', { selected: item.id === selectedId }]"
      >
        <img :src="item.previewUrl" :alt="item.title" class="media-preview" />
      </div>
    </div>
    <div v-if="hasMore" class="load-more">
      <button @click="loadMore" :disabled="loading" class="load-button">
        Загрузить ещё
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import api from '@/services/api'

const props = defineProps({
  mediaType: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['select-media'])

const media = ref([])
const loading = ref(false)
const hasMore = ref(true)
const page = ref(1)
const selectedId = ref(null)

// Загрузка медиа при монтировании и при смене типа
onMounted(() => {
  loadMedia()
})

watch(() => props.mediaType, () => {
  media.value = []
  page.value = 1
  hasMore.value = true
  loadMedia()
})

const loadMedia = async () => {
  if (loading.value) return

  loading.value = true
  try {
    const response = await api.fetchMedia(props.mediaType.toLowerCase(), page.value)
    media.value.push(...response.data)
    hasMore.value = response.hasMore
    page.value++
  } catch (error) {
    console.error('Ошибка загрузки медиа:', error)
  } finally {
    loading.value = false
  }
}

const loadMore = () => {
  loadMedia()
}

const selectItem = (item) => {
  selectedId.value = item.id
  emit('select-media', item)
}
</script>

<style scoped>
.media-gallery {
  padding: 16px;
  flex: 1;
  overflow-y: auto;
}
.loading, .no-media {
  text-align: center;
  padding: 20px;
  color: #666;
}
.media-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 8px;
}
.media-item {
  aspect-ratio: 1;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  border: 2px solid transparent;
  transition: border-color 0.2s;
}
.media-item.selected {
  border-color: #007bff;
  transform: scale(0.98);
}
.media-preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}
.media-item:hover .media-preview {
  transform: scale(1.05);
}
.load-more {
  text-align: center;
  padding: 16px;
}
.load-button {
  padding: 8px 16px;
  border: 1px solid #007bff;
  background: white;
  color: #007bff;
  border-radius: 6px;
  cursor: pointer;
}
.load-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
