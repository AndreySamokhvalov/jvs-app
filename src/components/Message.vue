<template>
  <div :class="['message', message.sender]">
    <div class="message-content">
      {{ message.text }}
      <img
        v-if="message.media"
        :src="message.media.url"
        :alt="message.media.type"
        class="media-preview"
      />
    </div>
    <span class="timestamp">{{ formatTime(message.timestamp) }}</span>
  </div>
</template>

<script setup>
// import { defineProps } from 'vue'

const props = defineProps({
  message: {
    type: Object,
    required: true
  }
})

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`
}
</script>

<style scoped>
.message {
  max-width: 70%;
  padding: 8px 12px;
  border-radius: 12px;
  position: relative;
}
.user {
  align-self: flex-end;
  background-color: #007bff;
  color: white;
}
.bot {
  align-self: flex-start;
  background-color: #f1f3f4;
  color: #333;
}
.media-preview {
  max-width: 100%;
  max-height: 200px;
  border-radius: 8px;
  margin-top: 4px;
}
.timestamp {
  font-size: 0.75em;
  opacity: 0.7;
  margin-left: 8px;
}
</style>
