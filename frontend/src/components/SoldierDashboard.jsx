import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useWebSocket } from '../context/WebSocketContext'
import messageService from '../services/messageService'
import MessageBubble from './MessageBubble'
import LoadingSpinner from './LoadingSpinner'
import { Inbox, Radio, Bell } from 'lucide-react'
import { timeAgo } from '../utils/helpers'
import toast from 'react-hot-toast'

/** Soldier Dashboard — inbox view with incoming messages */
export default function SoldierDashboard() {
  const { user }         = useAuth()
  const { messages: rtMessages } = useWebSocket()
  const [messages, setMessages]   = useState([])
  const [loading, setLoading]     = useState(true)
  const [unread, setUnread]       = useState(0)

  useEffect(() => {
    messageService.getMessages()
      .then(data => {
        setMessages(data)
        setUnread(data.filter(m => !m.isRead).length)
      })
      .catch(() => toast.error('Failed to load messages'))
      .finally(() => setLoading(false))
  }, [])

  // Merge real-time messages
  useEffect(() => {
    if (!rtMessages.length) return
    const latest = rtMessages[0]
    setMessages(prev => {
      if (prev.find(m => m.id === latest.id)) return prev
      setUnread(u => u + 1)
      return [latest, ...prev]
    })
  }, [rtMessages])

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <LoadingSpinner size="lg" text="Connecting to Comms..." />
    </div>
  )

  const broadcasts = messages.filter(m => m.messageType === 'BROADCAST')
  const privates   = messages.filter(m => m.messageType !== 'BROADCAST')

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 animate-fade-in">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-mono text-2xl font-bold text-mil-text">Comms Inbox</h1>
          <p className="font-mono text-sm text-mil-muted mt-1">
            Unit: <span className="text-mil-green">{user?.unit || 'Unassigned'}</span>
          </p>
        </div>
        {unread > 0 && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-mil-green/20 border border-mil-green/30">
            <Bell className="w-3.5 h-3.5 text-mil-green" />
            <span className="font-mono text-xs text-mil-green">{unread} new</span>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total',       value: messages.length,  color: 'text-mil-text'  },
          { label: 'Broadcasts',  value: broadcasts.length, color: 'text-mil-amber' },
          { label: 'Direct',      value: privates.length,   color: 'text-mil-green' },
        ].map(({ label, value, color }) => (
          <div key={label} className="mil-card p-4 text-center">
            <p className="font-mono text-xs text-mil-muted uppercase tracking-wider mb-1">{label}</p>
            <p className={`font-mono text-2xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Broadcasts */}
      {broadcasts.length > 0 && (
        <div className="mil-card p-5">
          <div className="section-header mb-4">
            <Radio className="w-3.5 h-3.5" />
            Command Broadcasts
          </div>
          <div className="space-y-3">
            {broadcasts.map(msg => <MessageBubble key={msg.id} message={msg} />)}
          </div>
        </div>
      )}

      {/* Direct messages */}
      <div className="mil-card p-5">
        <div className="section-header mb-4">
          <Inbox className="w-3.5 h-3.5" />
          Direct Messages
        </div>
        {privates.length === 0 ? (
          <div className="text-center py-8">
            <Inbox className="w-10 h-10 text-mil-muted mx-auto mb-2" />
            <p className="font-mono text-sm text-mil-muted">No direct messages received</p>
          </div>
        ) : (
          <div className="space-y-3">
            {privates.map(msg => <MessageBubble key={msg.id} message={msg} />)}
          </div>
        )}
      </div>
    </div>
  )
}
