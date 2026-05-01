import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import authService from '../services/authService'
import { Shield, Eye, EyeOff, Lock, User } from 'lucide-react'
import toast from 'react-hot-toast'

/**
 * LoginPage — military-themed authentication screen.
 */
export default function LoginPage() {
  const { login } = useAuth()
  const navigate  = useNavigate()

  const [form, setForm]   = useState({ username: '', password: '' })
  const [show, setShow]   = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm(v => ({ ...v, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.username || !form.password) {
      toast.error('All fields are required')
      return
    }
    setLoading(true)
    try {
      const data = await authService.login(form)
      login(data)
      toast.success('Access granted')
      navigate('/dashboard')
    } catch (err) {
      const msg = err.response?.data?.error || 'Invalid credentials'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  // Demo credentials for quick testing
  const demoLogins = [
    { label: 'Admin',   user: 'admin',   pass: 'Admin@123',   color: 'text-mil-red'   },
    { label: 'Officer', user: 'officer1', pass: 'Officer@123', color: 'text-mil-blue'  },
    { label: 'Soldier', user: 'soldier1', pass: 'Soldier@123', color: 'text-mil-green' },
  ]

  const fillDemo = (u, p) => {
    setForm({ username: u, password: p })
  }

  return (
    <div className="min-h-screen bg-mil-dark bg-mil-grid flex items-center justify-center p-4">
      {/* Background grid animation overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-mil-green/5 via-transparent to-mil-blue/5" />
      </div>

      <div className="w-full max-w-md relative animate-fade-in">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-mil-green/20 border border-mil-green/40 mil-glow mb-4">
            <Shield className="w-8 h-8 text-mil-green" />
          </div>
          <h1 className="font-mono text-3xl font-bold text-mil-text tracking-tight">MilCom</h1>
          <p className="font-mono text-sm text-mil-muted mt-1 uppercase tracking-widest">
            Secure Communication System
          </p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="w-2 h-2 rounded-full bg-mil-green animate-pulse" />
            <span className="font-mono text-xs text-mil-green">NETWORK OPERATIONAL</span>
          </div>
        </div>

        {/* Card */}
        <div className="mil-card p-8">
          <h2 className="font-mono text-lg font-semibold text-mil-text mb-1">Authentication</h2>
          <p className="font-mono text-xs text-mil-muted mb-6">Enter credentials to access secure network</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div>
              <label className="font-mono text-xs text-mil-muted uppercase tracking-wider block mb-1.5">
                Identification
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mil-muted" />
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="Enter username"
                  className="mil-input pl-10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="font-mono text-xs text-mil-muted uppercase tracking-wider block mb-1.5">
                Access Code
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mil-muted" />
                <input
                  id="password"
                  name="password"
                  type={show ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter access code"
                  className="mil-input pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShow(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-mil-muted hover:text-mil-text transition-colors"
                >
                  {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              id="login-btn"
              className="mil-btn-primary w-full mt-2 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  Authenticate
                </>
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-mil-border" />
            <span className="font-mono text-xs text-mil-muted">OR</span>
            <div className="flex-1 h-px bg-mil-border" />
          </div>

          <p className="text-center font-mono text-xs text-mil-muted">
            No account?{' '}
            <Link to="/register" className="text-mil-green hover:underline">
              Request access
            </Link>
          </p>
        </div>

        {/* Demo quick-fill */}
        <div className="mt-4 mil-card p-4">
          <p className="font-mono text-xs text-mil-muted uppercase tracking-wider mb-3 text-center">
            Demo Access
          </p>
          <div className="grid grid-cols-3 gap-2">
            {demoLogins.map(({ label, user, pass, color }) => (
              <button
                key={label}
                onClick={() => fillDemo(user, pass)}
                className={`border border-mil-border hover:border-current rounded-lg py-2 font-mono text-xs font-semibold ${color} transition-all duration-200 hover:bg-current/10`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
