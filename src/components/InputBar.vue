<template>
  <div class="input-bar">
    <textarea
      v-model="messageText"
      @focus="isFocused = true"
      @blur="handleBlur"
      @keydown.enter.prevent="sendMessage"
      placeholder="Введите сообщение..."
      class="input-field"
    />
    <button
      v-if="isFocused && messageText.trim()"
      @click="openOBIModal"
      class="obi-button"
    >
      ОБИ
    </button>
    <button @click="sendMessage" class="send-button">Отправить</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useChatStore } from '@/stores/chatStore'

const chatStore = useChatStore()
const messageText = ref('')
const isFocused = ref(false)

const handleBlur = () => {
  isFocused.value = false
}

const sendMessage = () => {
  if (messageText.value.trim()) {
    chatStore.addMessage({
      text: messageText.value,
      sender: 'user',
      timestamp: new Date()
    })
    messageText.value = ''
  }
}

const openOBIModal = () => {
  chatStore.toggleModal(true)
}
</script>

<style scoped>
.input-bar {
  display: flex;
  gap: 8px;
  padding: 12px;
  border-top: 1px solid #ddd;
}
.input-field {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 20px;
  resize: none;
  min-height: 40px;
}
.obi-button, .send-button {
  padding: 8px 16px;
  border: none;
  border-radius: 20px;
  cursor: pointer;
}
.obi-button {
  background: #007bff;
  color: white;
}
.send-button {
  background: #28a745;
  color: white;
}
</style>
