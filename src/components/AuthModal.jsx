import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LogIn, UserPlus, Eye, EyeOff, X, AlertCircle } from 'lucide-react'
import { useAuthStore, DEMO_USERS } from '../store/authStore'

export default function AuthModal({ open, onClose }) {
  const login = useAuthStore((s) => s.login)
  const register = useAuthStore((s) => s.register)
  const error = useAuthStore((s) => s.error)
  const clearError = useAuthStore((s) => s.clearError)
  const loading = useAuthStore((s) => s.loading)

  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [showPw, setShowPw] = useState(false)

  const isInvalidCred = error?.includes('invalid-credential')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) return
    clearError()
    if (mode === 'login') {
      const ok = await login(email, password)
      if (ok) onClose()
    } else {
      const ok = await register(email, password, name)
      if (ok) onClose()
    }
  }

  const fillDemo = (u) => {
    setEmail(u.email)
    setPassword(u.password)
  }

  if (!open) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" onClick={onClose} />
      <div className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-w-md w-full bg-white rounded-2xl z-50 flex flex-col max-h-[90vh] shadow-modal">
        <div className="flex items-center justify-between px-6 h-14 border-b border-stone-100 shrink-0">
          <div className="flex items-center gap-2">
            {mode === 'login' ? <LogIn className="w-5 h-5 text-agri-600" /> : <UserPlus className="w-5 h-5 text-agri-600" />}
            <h2 className="font-bold text-stone-800">{mode === 'login' ? 'Sign In' : 'Create Account'}</h2>
          </div>
          <button onClick={onClose} aria-label="Close modal" className="p-1.5 rounded-xl text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          <div className="card p-4">
            <p className="text-xs font-semibold text-stone-600 mb-2">Demo Accounts</p>
            <div className="grid grid-cols-2 gap-1.5">
              {DEMO_USERS.map((u) => (
                <button key={u.email} type="button" onClick={() => fillDemo(u)}
                  className="text-xs text-left px-2 py-1.5 rounded-xl bg-stone-50 border border-stone-200 hover:border-agri-500 hover:bg-agri-50 text-stone-600 transition-colors"
                ><span className="font-medium">{u.name}</span><br /><span className="text-stone-400">{u.email}</span></button>
              ))}
            </div>
          </div>

          {isInvalidCred && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700 space-y-1.5">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="font-medium">These demo accounts don't exist in Firebase yet.</span>
              </div>
              <p>Go to <Link to="/seed" onClick={onClose} className="font-semibold underline hover:text-amber-800">/seed</Link> to create all demo users, or sign up below.</p>
            </div>
          )}

          <div>
            <label className="input-label">Email</label>
            <input type="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="input" />
          </div>
          {mode === 'register' && (
            <div>
              <label className="input-label">Full Name</label>
              <input type="text" placeholder="e.g. John Doe" value={name} onChange={(e) => setName(e.target.value)} required className="input" />
            </div>
          )}
          <div>
            <label className="input-label">Password</label>
            <div className="relative">
              <input type={showPw ? 'text' : 'password'} placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} className="input pr-10" />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600" aria-label="Toggle password visibility">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && !isInvalidCred && <p className="text-xs text-red-500 bg-red-50 rounded-xl px-3 py-2">{error}</p>}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>

          <p className="text-xs text-center text-stone-400">
            {mode === 'login' ? (
              <>Don't have an account? <button type="button" onClick={() => { setMode('register'); clearError() }} className="text-agri-600 font-semibold hover:underline">Sign up</button></>
            ) : (
              <>Already have an account? <button type="button" onClick={() => { setMode('login'); clearError() }} className="text-agri-600 font-semibold hover:underline">Sign in</button></>
            )}
          </p>
        </form>
      </div>
    </>
  )
}
