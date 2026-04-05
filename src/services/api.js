import axios from 'axios'


const API_BASE = 'http://localhost:3001/api'


// Моковые данные для тестирования
const mockMediaData = {
  gif: [
    { id: 1, previewUrl: '/media/gif1.gif', title: 'Весёлый GIF 1' },
    { id: 2, previewUrl: '/media/gif2.gif', title: 'Весёлый GIF 2' }
  ],
  sticker: [
    { id: 3, previewUrl: '/media/sticker1.png', title: 'Стикер 1' },
    { id: 4, previewUrl: '/media/sticker2.png', title: 'Стикер 2' }
  ],
  meme: [
    { id: 5, previewUrl: '/media/meme1.jpg', title: 'Мем 1' },
    { id: 6, previewUrl: '/media/meme2.jpg', title: 'Мем 2' }
  ],
  photo: [
    { id: 7, previewUrl: '/media/photo1.jpg', title: 'Фото 1' },
    { id: 8, previewUrl: '/media/photo2.jpg', title: 'Фото 2' }
  ]
}

export default {
  async sendMessage(text, media) {
    try {
      const response = await axios.post(`${API_BASE}/messages`, { text, media })
      return response.data
    } catch (error) {
      console.error('Ошибка отправки сообщения:', error)
      throw error
    }
  },

  async fetchMedia(type, page = 1) {
    // Имитация задержки загрузки
    await new Promise(resolve => setTimeout(resolve, 500))

    const itemsPerPage = 6
    const startIndex = (page - 1) * itemsPerPage
    const data = mockMediaData[type] || []
    const pageData = data.slice(startIndex, startIndex + itemsPerPage)

    return {
      data: pageData,
      hasMore: startIndex + itemsPerPage < data.length
    }
  },

  async getChatHistory() {
    return [
      {
        text: 'Привет! Как дела?',
        sender: 'user',
        timestamp: new Date(Date.now() - 3600000)
      },
      {
        text: 'Всё хорошо, спасибо!',
        sender: 'bot',
        timestamp: new Date(Date.now() - 3500000)
      }
    ]
  }
}

