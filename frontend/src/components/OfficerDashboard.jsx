import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import userService from '../services/userService'
import messageService from '../services/messageService'
import { getInitials, getUserColor, timeAgo } from '../utils/helpers'
import LoadingSpinner from './LoadingSpinner'
import { Users, MessageSquare, Send } from 'lucide-react'
import toast from 'react-hot-toast'

/** Officer Dashboard — view assigned soldiers, send unit messages */
export default function OfficerDashboard() {
  const { user }         = useAuth()
  const navigate         = useNavigate()
  const [soldiers, setSoldiers]   = useState([])
  const [messages, setMessages]   = useState([])
  const [loading, setLoading]     = useState(true)
  const [quickMsg, setQuickMsg]   = useState({ content: '', receiverId: '' })
  const [sending, setSending]     = useState(false)

  useEffect(() => {
    Promise.all([
      userService.getUsersByRole('SOLDIER'),
      messageService.getMessages(),
    ]).then(([s, m]) => {
      // Show only same-unit soldiers
      const unitSoldiers = user?.unit ? s.filter(sol => sol.unit === user.unit) : s
      setSoldiers(unitSoldiers)
      setMessages(m.slice(0, 8))
    }).catch(() => toast.error('Failed to load data'))
      .finally(() => setLoading(false))
  }, [user?.unit])

  const sendQuickMessage = async () => {
    if (!quickMsg.content.trim() || !quickMsg.receiverId) {
      toast.error('Select a soldier and enter a message')
      return
    }
    setSending(true)
    try {
      await messageService.sendMessage({
        content: quickMsg.content,
        receiverId: parseInt(quickMsg.receiverId),
        messageType: 'PRIVATE',
      })
      toast.success('Message sent!')
      setQuickMsg({ content: '', receiverId: '' })
      const m = await messageService.getMessages()
      setMessages(m.slice(0, 8))
    } catch {
      toast.error('Failed to send message')
    } finally {
      setSending(false)
    }
  }

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <LoadingSpinner size="lg" text="Loading Unit Data..." />
    </div>
  )

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 animate-fade-in">
      <div>
        <h1 className="font-mono text-2xl font-bold text-mil-text">Officer Command</h1>
        <p className="font-mono text-sm text-mil-muted mt-1">
          Unit: <span className="text-mil-blue">{user?.unit || 'Unassigned'}</span>
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="mil-card p-4">
          <p className="font-mono text-xs text-mil-muted uppercase tracking-wider mb-2">Unit Soldiers</p>
          <p className="font-mono text-3xl font-bold text-mil-blue">{soldiers.length}</p>
        </div>
        <div className="mil-card p-4">
          <p className="font-mono text-xs text-mil-muted uppercase tracking-wider mb-2">Messages</p>
          <p className="font-mono text-3xl font-bold text-mil-green">{messages.length}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Quick message panel */}
        <div className="mil-card p-5">
          <div className="section-header mb-4">
            <Send className="w-3.5 h-3.5" />
            Send Unit Message
          </div>
          <select
            value={quickMsg.receiverId}
            onChange={e => setQuickMsg(v => ({ ...v, receiverId: e.target.value }))}
            className="mil-input mb-3"
          >
            <option value="">Select Soldier...</option>
            {soldiers.map(s => (
              <option key={s.id} value={s.id}>{s.username} ({s.unit})</option>
            ))}
          </select>
          <textarea
            value={quickMsg.content}
            onChange={e => setQuickMsg(v => ({ ...v, content: e.target.value }))}
            placeholder="Type your message..."
            rows={3}
            className="mil-input resize-none mb-3"
          />
          <button
            onClick={sendQuickMessage}
            disabled={sending}
            className="mil-btn-primary w-full flex items-center justify-center gap-2"
          >
            {sending ? <LoadingSpinner size="sm" /> : <Send className="w-4 h-4" />}
            {sending ? 'Sending...' : 'Send Orders'}
          </button>
        </div>

        {/* Soldiers list */}
        <div className="mil-card p-5">
          <div className="section-header mb-4">
            <Users className="w-3.5 h-3.5" />
            Unit Personnel
          </div>
          <div className="space-y-2">
            {soldiers.length === 0 ? (
              <p className="font-mono text-xs text-mil-muted text-center py-4">No soldiers in unit</p>
            ) : soldiers.map(s => (
              <div key={s.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-mil-dark transition-colors">
                <div className={`w-8 h-8 rounded-full ${getUserColor(s.username)} flex items-center justify-center font-mono text-xs font-bold text-white`}>
                  {getInitials(s.username)}
                </div>
                <div className="flex-1">
                  <p className="font-mono text-sm text-mil-text">{s.username}</p>
                  <p className="font-mono text-xs text-mil-muted">{s.unit}</p>
                </div>
                <button
                  onClick={() => navigate(`/chat/${s.id}`)}
                  className="font-mono text-xs text-mil-green border border-mil-green/30 px-3 py-1 rounded hover:bg-mil-green/10 transition-colors"
                >
                  Message
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent messages */}
      <div className="mil-card p-5">
        <div className="section-header mb-4">
          <MessageSquare className="w-3.5 h-3.5" />
          Recent Transmissions
        </div>
        <div className="space-y-2">
          {messages.map(msg => (
            <div key={msg.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-mil-dark transition-colors">
              <div className={`w-7 h-7 rounded-full ${getUserColor(msg.senderUsername)} flex items-center justify-center font-mono text-xs text-white flex-shrink-0`}>
                {getInitials(msg.senderUsername)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex gap-2 items-center">
                  <span className="font-mono text-xs font-bold text-mil-text">{msg.senderUsername}</span>
                  {msg.receiverUsername && <span className="font-mono text-xs text-mil-muted">→ {msg.receiverUsername}</span>}
                </div>
                <p className="font-mono text-xs text-mil-muted truncate">{msg.content}</p>
              </div>
              <span className="font-mono text-xs text-mil-muted">{timeAgo(msg.timestamp)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
