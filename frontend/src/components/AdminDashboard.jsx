import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import userService from '../services/userService'
import messageService from '../services/messageService'
import { getRoleLabel, getInitials, getUserColor, timeAgo } from '../utils/helpers'
import LoadingSpinner from './LoadingSpinner'
import { Users, Shield, Radio, TrendingUp, MessageSquare, Send } from 'lucide-react'
import toast from 'react-hot-toast'

/** Admin Dashboard — full system overview, user management, broadcast */
export default function AdminDashboard() {
  const { user }       = useAuth()
  const navigate       = useNavigate()
  const [users, setUsers]       = useState([])
  const [stats, setStats]       = useState(null)
  const [messages, setMessages] = useState([])
  const [broadcast, setBroadcast] = useState('')
  const [sending, setSending]   = useState(false)
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    Promise.all([
      userService.getAllUsers(),
      userService.getStats(),
      messageService.getMessages(),
    ]).then(([u, s, m]) => {
      setUsers(u)
      setStats(s)
      setMessages(m.slice(0, 10))
    }).catch(() => toast.error('Failed to load dashboard data'))
      .finally(() => setLoading(false))
  }, [])

  const sendBroadcast = async () => {
    if (!broadcast.trim()) return
    setSending(true)
    try {
      await messageService.sendMessage({
        content: broadcast,
        receiverId: null,
        messageType: 'BROADCAST',
      })
      toast.success('Broadcast transmitted to all personnel')
      setBroadcast('')
      const m = await messageService.getMessages()
      setMessages(m.slice(0, 10))
    } catch {
      toast.error('Broadcast failed')
    } finally {
      setSending(false)
    }
  }

  const roleClass = { ADMIN: 'role-badge-admin', OFFICER: 'role-badge-officer', SOLDIER: 'role-badge-soldier' }

  if (loading) return (
    <div className="flex-1 flex items-center justify-center">
      <LoadingSpinner size="lg" text="Loading Command Center..." />
    </div>
  )

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 animate-fade-in">
      {/* Greeting */}
      <div>
        <h1 className="font-mono text-2xl font-bold text-mil-text">
          Command Center
        </h1>
        <p className="font-mono text-sm text-mil-muted mt-1">
          Welcome, <span className="text-mil-green">{user?.username}</span> — Full system access
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Personnel', value: stats?.total ?? 0, icon: Users, color: 'text-mil-blue' },
          { label: 'Commanders',      value: stats?.admins ?? 0, icon: Shield, color: 'text-mil-red' },
          { label: 'Officers',        value: stats?.officers ?? 0, icon: TrendingUp, color: 'text-mil-blue' },
          { label: 'Soldiers',        value: stats?.soldiers ?? 0, icon: MessageSquare, color: 'text-mil-green' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="mil-card p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="font-mono text-xs text-mil-muted uppercase tracking-wider">{label}</p>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <p className={`font-mono text-3xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Broadcast panel */}
        <div className="mil-card p-5">
          <div className="section-header mb-4">
            <Radio className="w-3.5 h-3.5" />
            Broadcast Transmission
          </div>
          <textarea
            value={broadcast}
            onChange={e => setBroadcast(e.target.value)}
            placeholder="Type broadcast message to all personnel..."
            rows={4}
            className="mil-input resize-none mb-3"
          />
          <button
            onClick={sendBroadcast}
            disabled={!broadcast.trim() || sending}
            className="mil-btn-primary w-full flex items-center justify-center gap-2"
          >
            {sending ? <LoadingSpinner size="sm" /> : <Radio className="w-4 h-4" />}
            {sending ? 'Transmitting...' : 'Broadcast to All'}
          </button>
        </div>

        {/* Recent messages */}
        <div className="mil-card p-5">
          <div className="section-header mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            Recent Transmissions
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {messages.length === 0 ? (
              <p className="font-mono text-xs text-mil-muted text-center py-4">No messages yet</p>
            ) : messages.map(msg => (
              <div key={msg.id} className="flex items-start gap-2 p-2 rounded-lg hover:bg-mil-dark transition-colors">
                <div className={`w-6 h-6 rounded-full ${getUserColor(msg.senderUsername)} flex items-center justify-center font-mono text-xs text-white flex-shrink-0 mt-0.5`}>
                  {getInitials(msg.senderUsername)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-mil-text">{msg.senderUsername}</span>
                    <span className={`text-xs font-mono ${msg.messageType === 'BROADCAST' ? 'text-mil-amber' : 'text-mil-muted'}`}>
                      [{msg.messageType}]
                    </span>
                  </div>
                  <p className="font-mono text-xs text-mil-muted truncate">{msg.content}</p>
                </div>
                <span className="font-mono text-xs text-mil-muted flex-shrink-0">{timeAgo(msg.timestamp)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* User table */}
      <div className="mil-card p-5">
        <div className="section-header mb-4">
          <Users className="w-3.5 h-3.5" />
          Personnel Registry ({users.length})
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-mil-border">
                {['User', 'Role', 'Unit', 'Registered'].map(h => (
                  <th key={h} className="text-left font-mono text-xs text-mil-muted uppercase tracking-wider pb-2 pr-4">{h}</th>
                ))}
                <th className="text-right font-mono text-xs text-mil-muted uppercase tracking-wider pb-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-mil-border">
              {users.map(u => (
                <tr key={u.id} className="hover:bg-mil-dark transition-colors">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-7 h-7 rounded-full ${getUserColor(u.username)} flex items-center justify-center font-mono text-xs font-bold text-white`}>
                        {getInitials(u.username)}
                      </div>
                      <div>
                        <p className="font-mono text-sm text-mil-text">{u.username}</p>
                        <p className="font-mono text-xs text-mil-muted">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4"><span className={roleClass[u.role]}>{u.role}</span></td>
                  <td className="py-3 pr-4"><span className="font-mono text-sm text-mil-muted">{u.unit || '—'}</span></td>
                  <td className="py-3 pr-4"><span className="font-mono text-xs text-mil-muted">{timeAgo(u.createdAt)}</span></td>
                  <td className="py-3 text-right">
                    <button
                      onClick={() => navigate(`/chat/${u.id}`)}
                      className="font-mono text-xs text-mil-green hover:underline"
                    >
                      Message
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
