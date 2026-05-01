import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../context/AuthContext'
import { useWebSocket } from '../context/WebSocketContext'
import MessageBubble from './MessageBubble'
import FileUpload from './FileUpload'
import messageService from '../services/messageService'
import { getInitials, getUserColor } from '../utils/helpers'
import { Send, Paperclip, Radio, ChevronLeft } from 'lucide-react'
import LoadingSpinner from './LoadingSpinner'
import toast from 'react-hot-toast'

/**
 * ChatWindow — the main messaging interface.
 * Handles loading history, sending messages, and receiving real-time updates.
 *
 * @param {object} selectedUser — the user to chat with (null = broadcast mode)
 * @param {function} onBack — callback for mobile back button
 */
export default function ChatWindow({ selectedUser, onBack }) {
  const { user }           = useAuth()
  const { messages: rtMessages, publishMessage } = useWebSocket()
  const [messages, setMessages]   = useState([])
  const [input, setInput]         = useState('')
  const [loading, setLoading]     = useState(false)
  const [sending, setSending]     = useState(false)
  const [showUpload, setShowUpload] = useState(false)
  const bottomRef = useRef(null)

  // Load message history from REST API
  useEffect(() => {
    if (!selectedUser && user?.role !== 'ADMIN') return
    const load = async () => {
      setLoading(true)
      try {
        let data
        if (selectedUser) {
          data = await messageService.getConversation(selectedUser.id)
        } else {
          data = await messageService.getMessages()
        }
        setMessages(data)
      } catch {
        toast.error('Failed to load messages')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [selectedUser?.id])

  // Merge incoming real-time messages
  useEffect(() => {
    if (!rtMessages.length) return
    const latest = rtMessages[0]
    // Only add if relevant to current conversation
    const isRelevant = !selectedUser
      ? latest.messageType === 'BROADCAST'
      : (latest.senderId === selectedUser.id || latest.receiverId === selectedUser.id
         || latest.senderId === user?.userId)
    if (isRelevant) {
      setMessages(prev => {
        // Avoid duplicates
        if (prev.find(m => m.id === latest.id)) return prev
        return [...prev, latest]
      })
    }
  }, [rtMessages])

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    const content = input.trim()
    if (!content) return
    setSending(true)
    try {
      const isBroadcast = !selectedUser && user?.role === 'ADMIN'
      const payload = {
        content,
        receiverId: selectedUser?.id ?? null,
        messageType: isBroadcast ? 'BROADCAST' : 'PRIVATE',
      }
      // Try WebSocket first (real-time)
      if (publishMessage) {
        publishMessage('/app/chat.send', payload)
      } else {
        // Fallback to REST
        const sent = await messageService.sendMessage(payload)
        setMessages(prev => [...prev, sent])
      }
      setInput('')
    } catch {
      toast.error('Failed to send message')
    } finally {
      setSending(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  // Show placeholder when no user selected
  if (!selectedUser && user?.role !== 'ADMIN') {
    return (
      <div className="flex-1 flex items-center justify-center bg-mil-dark bg-mil-grid">
        <div className="text-center animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-mil-surface border border-mil-border flex items-center justify-center mx-auto mb-4">
            <Radio className="w-8 h-8 text-mil-muted" />
          </div>
          <p className="font-mono text-mil-muted text-sm">Select a contact to start messaging</p>
        </div>
      </div>
    )
  }

  const isBroadcast = !selectedUser

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-mil-dark">
      {/* Chat header */}
      <div className="h-14 bg-mil-surface border-b border-mil-border flex items-center gap-3 px-4 flex-shrink-0">
        {onBack && (
          <button onClick={onBack} className="text-mil-muted hover:text-mil-text mr-1">
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        {isBroadcast ? (
          <>
            <div className="w-8 h-8 rounded-full bg-mil-amber/20 border border-mil-amber/40 flex items-center justify-center">
              <Radio className="w-4 h-4 text-mil-amber" />
            </div>
            <div>
              <p className="font-mono text-sm font-bold text-mil-text">Broadcast Channel</p>
              <p className="font-mono text-xs text-mil-muted">All Personnel</p>
            </div>
          </>
        ) : (
          <>
            <div className={`w-8 h-8 rounded-full ${getUserColor(selectedUser.username)} flex items-center justify-center font-mono text-xs font-bold text-white`}>
              {getInitials(selectedUser.username)}
            </div>
            <div>
              <p className="font-mono text-sm font-bold text-mil-text">{selectedUser.username}</p>
              <p className="font-mono text-xs text-mil-muted">{selectedUser.unit || selectedUser.role}</p>
            </div>
          </>
        )}
        <div className="ml-auto flex items-center gap-1.5 text-mil-green font-mono text-xs">
          <span className="w-2 h-2 rounded-full bg-mil-green animate-pulse" />
          SECURE
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {loading ? (
          <div className="flex justify-center pt-12">
            <LoadingSpinner size="md" text="Decrypting..." />
          </div>
        ) : messages.length === 0 ? (
          <div className="flex justify-center pt-12">
            <p className="font-mono text-mil-muted text-sm">No messages yet. Start the transmission.</p>
          </div>
        ) : (
          messages.map((msg, i) => (
            <MessageBubble key={msg.id ?? i} message={msg} />
          ))
        )}
        <div ref={bottomRef} />
      </div>

      {/* File upload panel */}
      {showUpload && (
        <div className="px-4 pb-2">
          <FileUpload onClose={() => setShowUpload(false)} />
        </div>
      )}

      {/* Message input */}
      <div className="p-4 border-t border-mil-border bg-mil-surface flex-shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowUpload(v => !v)}
            className="w-10 h-10 flex items-center justify-center rounded-lg border border-mil-border hover:border-mil-green text-mil-muted hover:text-mil-green transition-all duration-200 flex-shrink-0"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isBroadcast ? 'Type broadcast message...' : 'Type encrypted message...'}
              rows={1}
              className="mil-input resize-none overflow-hidden py-2.5 pr-12"
              style={{ minHeight: '42px', maxHeight: '120px' }}
            />
          </div>

          <button
            onClick={sendMessage}
            disabled={!input.trim() || sending}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-mil-green hover:bg-mil-green-dim text-black transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
          >
            {sending
              ? <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              : <Send className="w-4 h-4" />
            }
          </button>
        </div>
        <p className="font-mono text-xs text-mil-muted mt-1.5 ml-12">
          Press Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  )
}
