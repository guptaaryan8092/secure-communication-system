import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useWebSocket } from '../context/WebSocketContext'
import { getRoleLabel, getInitials, getUserColor } from '../utils/helpers'
import {
  Shield, MessageSquare, LayoutDashboard,
  LogOut, Wifi, WifiOff, Bell
} from 'lucide-react'

/**
 * Top navigation bar — shown on all protected pages.
 */
export default function Navbar() {
  const { user, logout }   = useAuth()
  const { connected }      = useWebSocket()
  const navigate           = useNavigate()
  const location           = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/chat',      icon: MessageSquare,   label: 'Comms'     },
  ]

  return (
    <nav className="h-16 bg-mil-surface border-b border-mil-border flex items-center justify-between px-6 sticky top-0 z-50">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-mil-green/20 border border-mil-green/40 flex items-center justify-center">
          <Shield className="w-4 h-4 text-mil-green" />
        </div>
        <div>
          <span className="font-mono font-bold text-mil-text text-sm tracking-widest">MilCom</span>
          <span className="font-mono text-xs text-mil-muted block leading-none">SECURE NETWORK</span>
        </div>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-1">
        {navItems.map(({ path, icon: Icon, label }) => (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-widest transition-all duration-200
              ${location.pathname === path
                ? 'text-mil-green bg-mil-green/10 border border-mil-green/20'
                : 'text-mil-muted hover:text-mil-text hover:bg-mil-card'
              }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Connection status */}
        <div className={`flex items-center gap-1.5 font-mono text-xs ${connected ? 'text-mil-green' : 'text-mil-red'}`}>
          {connected
            ? <><Wifi className="w-3.5 h-3.5" /><span className="hidden sm:inline">LIVE</span></>
            : <><WifiOff className="w-3.5 h-3.5" /><span className="hidden sm:inline">OFFLINE</span></>
          }
        </div>

        {/* User badge */}
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full ${getUserColor(user?.username)} flex items-center justify-center font-mono text-xs font-bold text-white`}>
            {getInitials(user?.username)}
          </div>
          <div className="hidden sm:block text-right">
            <p className="font-mono text-xs font-semibold text-mil-text">{user?.username}</p>
            <p className="font-mono text-xs text-mil-muted">{getRoleLabel(user?.role)}</p>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          title="Logout"
          className="w-8 h-8 rounded-lg border border-mil-border hover:border-mil-red hover:text-mil-red text-mil-muted flex items-center justify-center transition-all duration-200"
        >
          <LogOut className="w-3.5 h-3.5" />
        </button>
      </div>
    </nav>
  )
}
