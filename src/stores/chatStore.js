// stores/chatStore.js
import { defineStore } from 'pinia'

export const useChatStore = defineStore('chat', {
  state: () => ({
  currentDialogId: null,
  currentChat: {
    id: 'common',
    name: 'Общий чат',
    avatar: '👥',
    isGroup: true,
    status: '5 участников',
    members: 5,
    messages: [
      {
        id: 1,
        text: 'Добро пожаловать в общий чат!',
        sender: 'contact',
        timestamp: new Date(Date.now() - 86400000),
        status: 'read',
        media: null
      },
      {
        id: 2,
        text: 'Спасибо! Рад быть здесь',
        sender: 'user',
        timestamp: new Date(Date.now() - 80000000),
        status: 'read',
        media: null
      }
    ]
  },
  commonMessages: [
    {
      id: 1,
      text: 'Добро пожаловать в общий чат!',
      sender: 'contact',
      timestamp: new Date(Date.now() - 86400000),
      status: 'read',
      media: null
    },
    {
      id: 2,
      text: 'Спасибо! Рад быть здесь',
      sender: 'user',
      timestamp: new Date(Date.now() - 80000000),
      status: 'read',
      media: null
    },
    {
      id: 3,
      text: 'Отличная идея создать общий чат!',
      sender: 'contact',
      timestamp: new Date(Date.now() - 70000000),
      status: 'read',
      media: null
    }
  ],
    dialogs: [
    { id: '1', name: 'Анна', avatar: 'А', lastMessage: 'Спасибо за гифку!', time: '14:30', unread: 0, isGroup: false, status: 'онлайн' },
    { id: '2', name: 'Михаил', avatar: 'М', lastMessage: 'Когда встречаемся?', time: '13:45', unread: 2, isGroup: false, status: 'был(а) 5 мин назад' },
    { id: '3', name: 'Екатерина', avatar: 'Е', lastMessage: 'Отлично выглядит!', time: '12:10', unread: 0, isGroup: false, status: 'онлайн' },
    { id: '4', name: 'Дмитрий', avatar: 'Д', lastMessage: 'Согласен!', time: '11:20', unread: 1, isGroup: false, status: 'был(а) час назад' }
  ],
    obiMedia: {
      gif: [
        { id: 1, url: 'https://media.giphy.com/media/3o7abB06u9bNzA8LC8/giphy.gif', title: 'Привет!', type: 'gif' },
        { id: 2, url: 'https://media.giphy.com/media/l0MYt5jH6gkTW1lLG/giphy.gif', title: 'Смех', type: 'gif' },
        { id: 3, url: 'https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif', title: 'Удивление', type: 'gif' },
        { id: 4, url: 'https://media.giphy.com/media/26gR2ftwXFvQ/giphy.gif', title: 'Круто!', type: 'gif' }
      ],
      sticker: [
        { id: 5, url: 'https://media.giphy.com/media/3o7abB06u9bNzA8LC8/giphy.gif', title: 'Стикер Привет', type: 'sticker' },
        { id: 6, url: 'https://media.giphy.com/media/l0MYt5jH6gkTW1lLG/giphy.gif', title: 'Стикер Смех', type: 'sticker' },
        { id: 7, url: 'https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif', title: 'Стикер Удивление', type: 'sticker' }
      ],
      meme: [
        { id: 8, url: 'https://media.giphy.com/media/3o7abB06u9bNzA8LC8/giphy.gif', title: 'Мем Привет', type: 'meme' },
        { id: 9, url: 'https://media.giphy.com/media/l0MYt5jH6gkTW1lLG/giphy.gif', title: 'Мем Смех', type: 'meme' },
        { id: 10, url: 'https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif', title: 'Мем Удивление', type: 'meme' }
      ],
      photo: [
        { id: 11, url: 'https://picsum.photos/id/1/200/150', title: 'Пейзаж', type: 'photo' },
        { id: 12, url: 'https://picsum.photos/id/10/200/150', title: 'Природа', type: 'photo' },
        { id: 13, url: 'https://picsum.photos/id/15/200/150', title: 'Закат', type: 'photo' },
        { id: 14, url: 'https://picsum.photos/id/20/200/150', title: 'Город', type: 'photo' }
      ]
    },
    isModalOpen: false,
    selectedMedia: null,
    activeObiTab: 'gif',
    inputText: '',
    isInputFocused: false
  }),
  
  actions: {
    addMessage(message) {
      const newMessage = {
        id: Date.now(),
        ...message,
        timestamp: new Date(),
        status: 'sent'
      }
      this.currentChat.messages.push(newMessage)
      
      // Simulate "read" status after 1 second
      setTimeout(() => {
        newMessage.status = 'read'
      }, 1000)
      
      return newMessage
    },
    
    sendMessage(text, media = null) {
      if (!text.trim() && !media) return null
      
      // Check for OBI commands in text
      const obiCommand = this.extractObiCommand(text)
      if (obiCommand && !media) {
        this.openObiModal(obiCommand.type)
        return null
      }
      
      const message = {
        text: text.trim(),
        sender: 'user',
        media: media,
        status: 'sent'
      }
      
      return this.addMessage(message)
    },
    
    extractObiCommand(text) {
      const commands = ['@гиф', '@стикер', '@мем', '@фото', '@иллюстрация']
      for (let cmd of commands) {
        if (text.includes(cmd)) {
          const type = cmd.replace('@', '')
          return { command: cmd, type: type === 'гиф' ? 'gif' : type === 'стикер' ? 'sticker' : type === 'мем' ? 'meme' : 'photo' }
        }
      }
      return null
    },
    
    openObiModal(type = 'gif') {
      this.activeObiTab = type
      this.isModalOpen = true
    },
    
    closeObiModal() {
      this.isModalOpen = false
      this.selectedMedia = null
    },
    
    selectMedia(media) {
      this.selectedMedia = media
    },
    
    addSelectedMedia() {
      if (this.selectedMedia) {
        this.inputText = `@${this.selectedMedia.type}`
        this.closeObiModal()
      }
    },
    
    setInputText(text) {
      this.inputText = text
    },
    
    setInputFocus(focused) {
      this.isInputFocused = focused
    },
    
    scrollToBottom() {
      // Will be handled in component
    }
  }
})