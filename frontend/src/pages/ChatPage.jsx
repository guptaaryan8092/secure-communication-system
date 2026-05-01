import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import ChatWindow from '../components/ChatWindow'
import userService from '../services/userService'
import { Menu } from 'lucide-react'

/**
 * ChatPage — full messaging interface combining Sidebar + ChatWindow.
 * Supports routing to a specific conversation via /chat/:userId.
 */
export default function ChatPage() {
  const { userId }      = useParams()
  const [selectedUser, setSelectedUser] = useState(null)
  const [sidebarOpen, setSidebarOpen]   = useState(false) // mobile toggle

  // If routed with a userId, pre-select that user
  useEffect(() => {
    if (!userId) return
    userService.getAllUsers()
      .then(users => {
        const found = users.find(u => u.id === parseInt(userId))
        if (found) setSelectedUser(found)
      })
      .catch(() => {})
  }, [userId])

  return (
    <div className="min-h-screen bg-mil-dark flex flex-col">
      <Navbar />

      <div className="flex-1 flex overflow-hidden">
        {/* Desktop sidebar — always visible */}
        <div className="hidden md:flex">
          <Sidebar
            selectedUserId={selectedUser?.id}
            onSelectUser={u => setSelectedUser(u)}
          />
        </div>

        {/* Mobile sidebar — overlay */}
        {sidebarOpen && (
          <div className="md:hidden fixed inset-0 z-40 flex">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
            <div className="relative z-50 animate-slide-in-left">
              <Sidebar
                selectedUserId={selectedUser?.id}
                onSelectUser={u => { setSelectedUser(u); setSidebarOpen(false) }}
                onClose={() => setSidebarOpen(false)}
              />
            </div>
          </div>
        )}

        {/* Main chat area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Mobile header with sidebar toggle */}
          <div className="md:hidden flex items-center gap-3 px-4 py-2 bg-mil-surface border-b border-mil-border">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-mil-muted hover:text-mil-text"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-mono text-sm text-mil-muted">
              {selectedUser ? selectedUser.username : 'Select contact'}
            </span>
          </div>

          <ChatWindow
            selectedUser={selectedUser}
            onBack={() => { setSelectedUser(null); setSidebarOpen(true) }}
          />
        </div>
      </div>
    </div>
  )
}
