import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import authService from '../services/authService'
import { Shield, Eye, EyeOff, Lock, User, Mail, Tag, Building } from 'lucide-react'
import toast from 'react-hot-toast'

const ROLES = [
  { value: 'SOLDIER',  label: 'Soldier',  desc: 'Receive messages and view orders' },
  { value: 'OFFICER',  label: 'Officer',  desc: 'Manage unit and send orders'       },
  { value: 'ADMIN',    label: 'Admin',    desc: 'Full system control'               },
]

/**
 * RegisterPage — sign-up form with role selection.
 */
export default function RegisterPage() {
  const { login } = useAuth()
  const navigate  = useNavigate()

  const [form, setForm]     = useState({
    username: '', email: '', password: '', role: 'SOLDIER', unit: ''
  })
  const [show, setShow]     = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm(v => ({ ...v, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.username || !form.email || !form.password) {
      toast.error('Username, email, and password are required')
      return
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }
    setLoading(true)
    try {
      const data = await authService.register(form)
      login(data)
      toast.success('Access granted — welcome to MilCom')
      navigate('/dashboard')
    } catch (err) {
      const msg = err.response?.data?.error || 'Registration failed'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-mil-dark bg-mil-grid flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-mil-blue/5 via-transparent to-mil-green/5 pointer-events-none" />

      <div className="w-full max-w-lg relative animate-fade-in">
        {/* Brand */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-mil-green/20 border border-mil-green/40 mil-glow mb-3">
            <Shield className="w-7 h-7 text-mil-green" />
          </div>
          <h1 className="font-mono text-2xl font-bold text-mil-text">Personnel Registration</h1>
          <p className="font-mono text-xs text-mil-muted mt-1 uppercase tracking-widest">MilCom Secure Network</p>
        </div>

        <div className="mil-card p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div>
              <label className="font-mono text-xs text-mil-muted uppercase tracking-wider block mb-1.5">Username</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mil-muted" />
                <input id="reg-username" name="username" type="text" value={form.username}
                  onChange={handleChange} placeholder="Choose a username"
                  className="mil-input pl-10" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="font-mono text-xs text-mil-muted uppercase tracking-wider block mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mil-muted" />
                <input id="reg-email" name="email" type="email" value={form.email}
                  onChange={handleChange} placeholder="your@email.com"
                  className="mil-input pl-10" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="font-mono text-xs text-mil-muted uppercase tracking-wider block mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mil-muted" />
                <input id="reg-password" name="password" type={show ? 'text' : 'password'} value={form.password}
                  onChange={handleChange} placeholder="Min 6 characters"
                  className="mil-input pl-10 pr-10" />
                <button type="button" onClick={() => setShow(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-mil-muted hover:text-mil-text">
                  {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Role selection */}
            <div>
              <label className="font-mono text-xs text-mil-muted uppercase tracking-wider block mb-2">Rank / Role</label>
              <div className="grid grid-cols-3 gap-2">
                {ROLES.map(({ value, label, desc }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setForm(v => ({ ...v, role: value }))}
                    className={`p-3 rounded-lg border text-left transition-all duration-200
                      ${form.role === value
                        ? 'border-mil-green bg-mil-green/10 text-mil-green'
                        : 'border-mil-border text-mil-muted hover:border-mil-subtle'
                      }`}
                  >
                    <p className="font-mono text-xs font-bold">{label}</p>
                    <p className="font-mono text-xs opacity-70 mt-0.5 leading-tight">{desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Unit */}
            <div>
              <label className="font-mono text-xs text-mil-muted uppercase tracking-wider block mb-1.5">
                Unit <span className="text-mil-subtle">(optional)</span>
              </label>
              <div className="relative">
                <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mil-muted" />
                <input id="reg-unit" name="unit" type="text" value={form.unit}
                  onChange={handleChange} placeholder="e.g. Alpha-7, Bravo-3"
                  className="mil-input pl-10" />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              id="register-btn"
              disabled={loading}
              className="mil-btn-primary w-full flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  Request Access
                </>
              )}
            </button>
          </form>

          <p className="text-center font-mono text-xs text-mil-muted mt-5">
            Already registered?{' '}
            <Link to="/login" className="text-mil-green hover:underline">Authenticate here</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
