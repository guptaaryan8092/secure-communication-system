import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react'
import { Client } from '@stomp/stompjs'
// No SockJS — use @stomp/stompjs native WebSocket via brokerURL (no CJS/ESM issues)
import { useAuth } from './AuthContext'

const WebSocketContext = createContext(null)

/**
 * WebSocketProvider — manages the STOMP client lifecycle.
 * Connects when authenticated, disconnects on logout.
 * Provides subscribe() and publish() helpers to child components.
 */
export function WebSocketProvider({ children }) {
  const { user, isAuthenticated } = useAuth()
  const clientRef   = useRef(null)
  const [connected, setConnected] = useState(false)
  const [messages, setMessages]   = useState([])    // incoming real-time messages

  // Connect to STOMP broker when user logs in
  useEffect(() => {
    if (!isAuthenticated || !user?.token) return

    // Read WebSocket URL from .env.local (gitignored)
    const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:8080/ws-native'

    const stompClient = new Client({
      // Native WebSocket URL — no SockJS needed.
      brokerURL: wsUrl,
      connectHeaders: {
        Authorization: `Bearer ${user.token}`,
      },
      reconnectDelay: 5000,

      onConnect: () => {
        setConnected(true)
        console.log('[WS] Connected to MilCom broker')

        // Subscribe to broadcast messages (visible to all)
        stompClient.subscribe('/topic/broadcast', (frame) => {
          const msg = JSON.parse(frame.body)
          setMessages(prev => [{ ...msg, channel: 'broadcast' }, ...prev])
        })

        // Subscribe to private messages for this user
        stompClient.subscribe('/user/queue/messages', (frame) => {
          const msg = JSON.parse(frame.body)
          setMessages(prev => [{ ...msg, channel: 'private' }, ...prev])
        })

        // Subscribe to unit/group messages
        if (user.unit) {
          stompClient.subscribe(`/topic/group/${user.unit}`, (frame) => {
            const msg = JSON.parse(frame.body)
            setMessages(prev => [{ ...msg, channel: 'group' }, ...prev])
          })
        }
      },

      onDisconnect: () => {
        setConnected(false)
        console.log('[WS] Disconnected from MilCom broker')
      },

      onStompError: (frame) => {
        console.error('[WS] STOMP error:', frame)
      },
    })

    stompClient.activate()
    clientRef.current = stompClient

    return () => {
      stompClient.deactivate()
    }
  }, [isAuthenticated, user?.token, user?.unit])

  /** Publish a message via WebSocket */
  const publishMessage = useCallback((destination, body) => {
    if (clientRef.current?.connected) {
      clientRef.current.publish({
        destination,
        body: JSON.stringify(body),
      })
    } else {
      console.warn('[WS] Cannot publish — not connected')
    }
  }, [])

  /** Clear the real-time message queue */
  const clearMessages = useCallback(() => setMessages([]), [])

  const value = {
    connected,
    messages,
    publishMessage,
    clearMessages,
  }

  return <WebSocketContext.Provider value={value}>{children}</WebSocketContext.Provider>
}

export function useWebSocket() {
  const ctx = useContext(WebSocketContext)
  if (!ctx) throw new Error('useWebSocket must be inside WebSocketProvider')
  return ctx
}
