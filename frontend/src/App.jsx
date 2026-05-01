import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import { WebSocketProvider } from './context/WebSocketContext'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import ChatPage from './pages/ChatPage'

/**
 * Root application component.
 * Sets up routing, global auth context, WebSocket context, and toast notifications.
 */
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <WebSocketProvider>
          {/* Global toast notification container */}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#162030',
                color: '#e2e8f0',
                border: '1px solid #1e2d3d',
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '13px',
              },
              success: {
                iconTheme: { primary: '#22c55e', secondary: '#162030' },
              },
              error: {
                iconTheme: { primary: '#ef4444', secondary: '#162030' },
              },
            }}
          />

          <Routes>
            {/* Public routes */}
            <Route path="/login"    element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected routes — require authentication */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            } />
            <Route path="/chat" element={
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            } />
            <Route path="/chat/:userId" element={
              <ProtectedRoute>
                <ChatPage />
              </ProtectedRoute>
            } />

            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </WebSocketProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
