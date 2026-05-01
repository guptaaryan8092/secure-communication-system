import axios from 'axios'

// Read from .env.local (gitignored) — falls back to localhost in dev
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

/**
 * Axios instance pre-configured with:
 * - Base URL from environment variable (never hardcoded)
 * - Automatic JWT Authorization header injection
 * - 401 redirect to login on token expiry
 */
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor — attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const stored = localStorage.getItem('milcom_user')
    if (stored) {
      const user = JSON.parse(stored)
      if (user?.token) {
        config.headers.Authorization = `Bearer ${user.token}`
      }
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor — handle 401 Unauthorized globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid — clear auth and redirect to login
      localStorage.removeItem('milcom_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
