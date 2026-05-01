import api from './api'

/** Auth API service */
const authService = {
  /** Register a new user */
  register: (data) => api.post('/api/auth/register', data).then(r => r.data),

  /** Login with username + password, returns { token, username, role, userId, unit } */
  login: (data) => api.post('/api/auth/login', data).then(r => r.data),
}

export default authService
