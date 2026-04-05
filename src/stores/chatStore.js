import { defineStore } from 'pinia'

export const useChatStore = defineStore('chat', {
  state: () => ({
    messages: [],
    selectedMedia: null,
    isModalOpen: false,
    activeMediaType: 'gif'
  }),
  actions: {
    addMessage(message) {
      this.messages.push(message)
    },
    setSelectedMedia(media) {
      this.selectedMedia = media
    },
    toggleModal(isOpen) {
      this.isModalOpen = isOpen
    },
    setActiveMediaType(type) {
      this.activeMediaType = type
    }
  }
})
