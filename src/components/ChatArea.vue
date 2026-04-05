<template>
  <div class="chat-area" ref="chatContainer">
    <div v-for="message in messages" :key="message.timestamp">
      <Message :message="message" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useChatStore } from '@/stores/chatStore'
import Message from './Message.vue'

const chatStore = useChatStore()
const messages = chatStore.messages
const chatContainer = ref(null)

// Автоматическая прокрутка к последнему сообщению
const scrollToBottom = () => {
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight
  }
}

onMounted(() => {
  scrollToBottom()
})

watch(() => messages.length, () => {
  setTimeout(scrollToBottom, 100)
})
</script>

<style scoped>
.chat-area {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
