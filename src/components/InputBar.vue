<!-- components/InputBar.vue -->
<template>
  <div class="input-bar">
    <div class="input-container">
      <textarea ref="inputRef" v-model="localInputText" placeholder="Введите сообщение..." class="message-input"
        rows="1" @focus="handleFocus" @blur="handleBlur" @input="handleInput"
        @keydown.enter.exact.prevent="handleSend"></textarea>

      <!-- Кнопка ОБИ появляется при фокусе -->
      <button v-if="isFocused" class="obi-btn" @click.stop="handleObiClick" title="Открыть библиотеку ОБИ">
        🖼️
      </button>

      <!-- Кнопка отправки с новыми стилями -->
      <button class="send-btn" :class="{ 'has-content': canSend }" @click="handleSend">
        Отправить
      </button>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { useChatStore } from '../stores/chatStore'

const props = defineProps({
  inputText: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:inputText', 'send', 'obi-command'])

const chatStore = useChatStore()
const inputRef = ref(null)
const localInputText = ref(props.inputText)
const isFocused = ref(false)

const canSend = computed(() => {
  return localInputText.value.trim().length > 0 || chatStore.selectedMedia
})

// Следим за изменением текста извне
watch(() => props.inputText, (newVal) => {
  localInputText.value = newVal
  // Если текст очистился снаружи, сбрасываем высоту
  if (newVal === '') {
    resetTextareaHeight()
  }
})

// Следим за локальным текстом
watch(localInputText, (newVal) => {
  emit('update:inputText', newVal)

  // Проверка на команду @
  const lastAtIndex = newVal.lastIndexOf('@')
  if (lastAtIndex !== -1) {
    const command = newVal.slice(lastAtIndex)
    if (command.match(/^@(гиф|стикер|мем|фото|иллюстрация)/)) {
      const type = command.match(/@(гиф|стикер|мем|фото|иллюстрация)/)[1]
      const mediaType = type === 'гиф' ? 'gif' : type === 'стикер' ? 'sticker' : type === 'мем' ? 'meme' : 'photo'
      emit('obi-command', mediaType)
      localInputText.value = newVal.replace(command, '').trim()
    }
  }
})

// Сброс высоты текстового поля
const resetTextareaHeight = () => {
  nextTick(() => {
    if (inputRef.value) {
      inputRef.value.style.height = 'auto'
      inputRef.value.style.height = 'auto' // Сбрасываем на авто
    }
  })
}

const handleFocus = () => {
  isFocused.value = true
  chatStore.setInputFocus(true)
}

const handleBlur = () => {
  isFocused.value = false
  chatStore.setInputFocus(false)
}

const handleInput = () => {
  // Автоматическое изменение высоты при вводе
  if (inputRef.value) {
    inputRef.value.style.height = 'auto'
    const newHeight = Math.min(inputRef.value.scrollHeight, 120)
    inputRef.value.style.height = newHeight + 'px'
  }
}

const handleSend = () => {
  if (canSend.value) {
    emit('send')
    // После отправки сбрасываем текст и высоту
    localInputText.value = ''
    resetTextareaHeight()
  }
}

const handleObiClick = () => {
  console.log('OBI button clicked - opening modal')
  emit('obi-command', 'gif')
}
</script>

<style lang="scss" scoped>
.input-bar {
  background: var(--header-bg);
  border-top: 1px solid var(--border-color);
  padding: 12px 16px;

  .input-container {
    display: flex;
    align-items: center;
    gap: 8px;
    border-radius: 24px;
    padding: 8px 12px;

    .message-input {
      background: #272727;
      flex: 1;
      // background: none;
      border: none;
      outline: none;
      font-size: 15px;
      resize: none;
      max-height: 120px;
      min-height: 36px;
      font-family: inherit;
      color: var(--text-color);
      line-height: 1.4;
      border-radius: 24px;
      padding-left: 16px;
      padding-top: 8px;


      &::placeholder {
        color: var(--text-secondary);
      }
    }

    .obi-btn {
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      padding: 4px;
      border-radius: 50%;
      transition: all 0.2s;

      &:hover {
        background: var(--bg-secondary);
        transform: scale(1.05);
      }
    }



    .send-btn {
      background: none;
      border: none;
      color: var(--text-secondary);
      font-size: 14px;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 20px;
      cursor: pointer;
      transition: all 0.2s;
      color: #1D1C21;

      &.has-content {
        background: rgba(0, 132, 255, 0.1);
        color: #0084ff;
      }
    }
  }
}
</style>