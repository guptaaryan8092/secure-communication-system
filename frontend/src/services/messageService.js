import api from './api'

/** Message API service */
const messageService = {
  /** Send a message (PRIVATE, GROUP, or BROADCAST) */
  sendMessage: (data) => api.post('/api/messages/send', data).then(r => r.data),

  /** Get all messages for the authenticated user */
  getMessages: () => api.get('/api/messages/get').then(r => r.data),

  /** Get conversation with a specific user */
  getConversation: (userId) => api.get(`/api/messages/conversation/${userId}`).then(r => r.data),
}

export default messageService
