import api from './api'

/** User API service */
const userService = {
  /** Get all users (ADMIN only) */
  getAllUsers: () => api.get('/api/users').then(r => r.data),

  /** Get current user's profile */
  getMe: () => api.get('/api/users/me').then(r => r.data),

  /** Get users by role */
  getUsersByRole: (role) => api.get(`/api/users/role/${role}`).then(r => r.data),

  /** Get admin system stats */
  getStats: () => api.get('/api/users/stats').then(r => r.data),
}

export default userService
