import axios from 'axios'

const API_BASE = 'http://localhost:3000/api'

export default {
  async fetchMedia(type, page = 1) {
    try {
      const response = await axios.get(`${API_BASE}/media`, {
        params: {
          type,
          page
        }
      })
      return response.data
    } catch (error) {
      console.error('Ошибка загрузки медиа:', error)
      throw error
    }
  },

  async sendMessage(message) {
    try {
      const response = await axios.post(`${API_BASE}/messages`, message)
      return response.data
    } catch (error) {
      console.error('Ошибка отправки сообщения:', error)
      throw error
    }
  }
}
