import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getInitials, getUserColor, getRoleLabel } from '../utils/helpers'
import userService from '../services/userService'
import { Users, Search, Radio, MessageCircle, X } from 'lucide-react'
import LoadingSpinner from './LoadingSpinner'

/**
 * Sidebar — displays user list for messaging.
 * Shows all users (admin/officer) or unit users (soldier).
 */
export default function Sidebar({ onSelectUser, selectedUserId, onClose }) {
  const { user }      = useAuth()
  const navigate      = useNavigate()
  const [users, setUsers]       = useState([])
  const [search, setSearch]     = useState('')
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const data = await userService.getAllUsers()
        // Exclude current user from the list
        setUsers(data.filter(u => u.id !== user?.userId))
      } catch {
        // fallback — try by role
        try {
          const data = await userService.getUsersByRole('SOLDIER')
          setUsers(data.filter(u => u.id !== user?.userId))
        } catch {}
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [user?.userId])

  const filtered = users.filter(u =>
    u.username.toLowerCase().includes(search.toLowerCase()) ||
    u.unit?.toLowerCase().includes(search.toLowerCase())
  )

  const roleClass = {
    ADMIN:   'role-badge-admin',
    OFFICER: 'role-badge-officer',
    SOLDIER: 'role-badge-soldier',
  }

  return (
    <aside className="h-full flex flex-col bg-mil-surface border-r border-mil-border w-72 flex-shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-mil-border">
        <div className="flex items-center justify-between mb-3">
          <div className="section-header">
            <Users className="w-3.5 h-3.5" />
            Personnel
          </div>
          {onClose && (
            <button onClick={onClose} className="text-mil-muted hover:text-mil-text">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-mil-muted" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search personnel..."
            className="mil-input pl-9 py-2 text-xs"
          />
        </div>
      </div>

      {/* Broadcast button (admin/officer) */}
      {(user?.role === 'ADMIN') && (
        <div className="px-4 pt-3">
          <button
            onClick={() => navigate('/chat')}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg
                       bg-mil-amber/10 border border-mil-amber/30 hover:bg-mil-amber/20
                       text-mil-amber font-mono text-xs uppercase tracking-wider
                       transition-all duration-200"
          >
            <Radio className="w-3.5 h-3.5" />
            Broadcast to All
          </button>
        </div>
      )}

      {/* User list */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {loading ? (
          <div className="flex justify-center pt-8">
            <LoadingSpinner size="sm" text="Loading..." />
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-mil-muted font-mono text-xs pt-8">
            No personnel found
          </p>
        ) : (
          filtered.map(u => (
            <button
              key={u.id}
              onClick={() => onSelectUser?.(u)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 text-left
                ${selectedUserId === u.id
                  ? 'bg-mil-green/10 border border-mil-green/30'
                  : 'hover:bg-mil-card border border-transparent'
                }`}
            >
              {/* Avatar */}
              <div className={`w-9 h-9 rounded-full ${getUserColor(u.username)} flex items-center justify-center font-mono text-xs font-bold text-white flex-shrink-0`}>
                {getInitials(u.username)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <p className="font-mono text-sm font-semibold text-mil-text truncate">{u.username}</p>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={roleClass[u.role] || 'role-badge'}>{u.role}</span>
                  {u.unit && <span className="font-mono text-xs text-mil-muted truncate">{u.unit}</span>}
                </div>
              </div>
              <MessageCircle className={`w-4 h-4 flex-shrink-0 ${selectedUserId === u.id ? 'text-mil-green' : 'text-mil-muted'}`} />
            </button>
          ))
        )}
      </div>
    </aside>
  )
}
