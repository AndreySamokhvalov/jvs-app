<!-- components/Message.vue -->
<template>
  <div :class="['message', message.sender === 'user' ? 'sent' : 'received']">
    <div class="message-wrapper">
      <div class="message-content">
        <div class="sender-name" v-if="message.sender !== 'user'">
          {{ message.sender === 'contact' ? chatStore.currentChat.name : 'Бот' }}
        </div>
        
        <div class="message-bubble">
          <div class="message-text" v-if="message.text && message.text !== '@гиф' && message.text !== '@стикер' && message.text !== '@мем' && message.text !== '@фото'">
            {{ message.text }}
          </div>
          
          <div v-if="message.media" class="media-preview">
            <img :src="message.media.preview" :alt="message.media.title" class="media-img" />
            <div class="media-caption">{{ message.media.title }}</div>
          </div>
        </div>
        
        <div class="message-meta">
          <span class="time">{{ formatTime(message.timestamp) }}</span>
          <span v-if="message.sender === 'user'" class="status">
            {{ message.status === 'read' ? '✓✓' : '✓' }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useChatStore } from '../stores/chatStore'

const props = defineProps({
  message: {
    type: Object,
    required: true
  }
})

const chatStore = useChatStore()

const formatTime = (timestamp) => {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
}
</script>

<style lang="scss" scoped>
.message {
  display: flex;
  margin-bottom: 12px;
  
  &.sent {
    justify-content: flex-end;
    
    .message-wrapper {
      max-width: 70%;
      
      .message-content {
        align-items: flex-end;
        
        .message-bubble {
          background: var(--message-bg-in);
          color: white;
          border-radius: 18px 18px 4px 18px;
        }
        
        .message-meta {
          justify-content: flex-end;
        }
      }
    }
  }
  
  &.received {
    justify-content: flex-start;
    
    .message-wrapper {
      max-width: 70%;
      
      .message-content {
        align-items: flex-start;
        
        .message-bubble {
          background: var(--message-bg-out);
          color: var(--text-color);
          border-radius: 18px 18px 18px 4px;
        }
      }
    }
  }
  
  .message-wrapper {
    .message-content {
      display: flex;
      flex-direction: column;
      
      .sender-name {
        font-size: 12px;
        font-weight: 600;
        margin-bottom: 4px;
        margin-left: 12px;
        color: var(--text-secondary);
      }
      
      .message-bubble {
        padding: 8px 12px;
        word-wrap: break-word;
        
        .message-text {
          font-size: 14px;
          line-height: 1.4;
        }
        
        .media-preview {
          margin-top: 4px;
          
          .media-img {
            max-width: 200px;
            max-height: 150px;
            border-radius: 12px;
            cursor: pointer;
            transition: transform 0.2s;
            
            &:hover {
              transform: scale(1.02);
            }
          }
          
          .media-caption {
            font-size: 11px;
            opacity: 0.7;
            margin-top: 4px;
          }
        }
      }
      
      .message-meta {
        display: flex;
        gap: 6px;
        margin-top: 4px;
        margin-left: 8px;
        margin-right: 8px;
        
        .time {
          font-size: 10px;
          color: var(--text-secondary);
        }
        
        .status {
          font-size: 10px;
          color: var(--text-secondary);
        }
      }
    }
  }
}
</style>