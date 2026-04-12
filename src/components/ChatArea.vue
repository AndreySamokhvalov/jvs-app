<!-- components/ChatArea.vue -->
<template>
  <div class="chat-area" ref="chatAreaRef">
    <div class="messages-container">
      <Message
        v-for="message in messages"
        :key="message.id"
        :message="message"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import Message from './Message.vue'

const props = defineProps({
  messages: {
    type: Array,
    required: true
  }
})

const chatAreaRef = ref(null)

const scrollToBottom = () => {
  nextTick(() => {
    if (chatAreaRef.value) {
      chatAreaRef.value.scrollTop = chatAreaRef.value.scrollHeight
    }
  })
}

watch(() => props.messages.length, () => {
  scrollToBottom()
}, { immediate: true })
</script>

<style lang="scss" scoped>
.chat-area {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  
  // Hide scrollbar
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
  
  .messages-container {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
}
</style>