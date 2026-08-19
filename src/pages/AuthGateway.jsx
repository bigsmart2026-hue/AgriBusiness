import { useState, useCallback, useEffect } from 'react'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Leaf, Eye, EyeOff, Mail, Lock, User, Phone, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import logo from '../images/AgriBridge_Hub_logo.png'

const MODE = { LOGIN: 'login', SIGNUP: 'signup', FORGOT: 'forgot' }

function AuthCard() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, register, sendPasswordReset, user, profile, loading, error, clearError } = useAuthStore()

  const [mode, setMode] = useState(MODE.LOGIN)
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [successMsg, setSuccessMsg] = useState('')

  const from = location.state?.from

  useEffect(() => {
    if (user && !loading) {
      const isStaff = profile?.role && profile.role !== 'customer'
      navigate(from || (isStaff ? '/dashboard' : '/'), { replace: true })
    }
  }, [user, profile, loading, navigate, from])

  useEffect(() => {
    clearError()
    setFieldErrors({})
    setSuccessMsg('')
  }, [mode, clearError])

  const update = (field) => (e) => {
    setForm((p) => ({ ...p, [field]: e.target.value }))
    if (fieldErrors[field]) setFieldErrors((p) => ({ ...p, [field]: '' }))
    if (error) clearError()
  }

  const validateLogin = useCallback(() => {
    const errs = {}
    if (!form.email.trim()) errs.email = 'Email is required'
    if (!form.password) errs.password = 'Password is required'
    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }, [form, setFieldErrors])

  const validateSignup = useCallback(() => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Full name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    if (!form.phone.trim()) errs.phone = 'Phone number is required'
    if (!form.password) errs.password = 'Password is required'
    else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters'
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match'
    setFieldErrors(errs)
    return Object.keys(errs).length === 0
  }, [form, setFieldErrors])

  const handleLogin = useCallback(async (e) => {
    e.preventDefault()
    if (!validateLogin()) return
    await login(form.email.trim(), form.password)
  }, [form, login, validateLogin])

  const handleSignup = useCallback(async (e) => {
    e.preventDefault()
    if (!validateSignup()) return
    await register(form.email.trim(), form.password, form.name.trim())
  }, [form, register, validateSignup])

  const handleForgot = useCallback(async (e) => {
    e.preventDefault()
    if (!form.email.trim()) {
      setFieldErrors({ email: 'Enter your email address' })
      return
    }
    const ok = await sendPasswordReset(form.email.trim())
    if (ok) {
      setSuccessMsg('Password reset email sent. Check your inbox.')
      setForm((p) => ({ ...p, password: '', confirmPassword: '' }))
    }
  }, [form, sendPasswordReset])

  const switchMode = (m) => {
    setMode(m)
    setForm({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
    setFieldErrors({})
  }

  const inputClass = (field) =>
    `w-full pl-10 pr-10 py-3 text-sm rounded-xl border transition-all duration-200 outline-none bg-white/10 backdrop-blur-sm
    ${fieldErrors[field]
      ? 'border-red-400/60 focus:border-red-400 focus:ring-2 focus:ring-red-400/20'
      : 'border-white/20 focus:border-agri-400 focus:ring-2 focus:ring-agri-400/20'}
    text-white placeholder:text-white/60`

  const labelClass = 'text-xs font-medium text-white/70 uppercase tracking-wider mb-1.5 block'

  const FieldError = ({ field }) =>
    fieldErrors[field] ? <p className="text-[11px] text-red-300 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{fieldErrors[field]}</p> : null

  return (
    <div className="relative z-10 w-full max-w-md mx-auto px-4">
      <motion.div
        key={mode}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -16, scale: 0.97 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white/25 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl shadow-black/20 overflow-hidden"
      >
        <div className="px-8 pt-8 pb-6 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="mb-4"
          >
            <div className="inline-flex items-center justify-center px-5 py-2 rounded-2xl bg-white/80 backdrop-blur-sm shadow-lg">
              <img
                src={logo}
                alt="AgriBusiness"
                className="h-12"
              />
            </div>
          </motion.div>
          <motion.h1
            className="text-2xl font-bold text-white"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            {mode === MODE.LOGIN && 'Welcome Back'}
            {mode === MODE.SIGNUP && 'Create Your Account'}
            {mode === MODE.FORGOT && 'Reset Password'}
          </motion.h1>
          <motion.p
            className="text-sm text-white/80 mt-1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {mode === MODE.LOGIN && 'Sign in to access our farm marketplace and services.'}
            {mode === MODE.SIGNUP && 'Join us to explore and order quality farm products.'}
            {mode === MODE.FORGOT && "Enter your email and we'll send you a reset link."}
          </motion.p>
        </div>

        <div className="px-8 pb-8">
          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-start gap-2.5 bg-red-500/15 border border-red-400/20 rounded-xl px-4 py-3 mb-4"
            >
              <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
              <p className="text-xs text-red-200">{error}</p>
            </motion.div>
          )}

          {successMsg && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-start gap-2.5 bg-emerald-500/15 border border-emerald-400/20 rounded-xl px-4 py-3 mb-4"
            >
              <CheckCircle className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
              <p className="text-xs text-emerald-200">{successMsg}</p>
            </motion.div>
          )}

          <AnimatePresence mode="wait">
            {mode === MODE.LOGIN && (
              <motion.form
                key="login"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleLogin}
                className="space-y-4"
              >
                <div>
                  <label className={labelClass}>Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 pointer-events-none" />
                    <input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" className={inputClass('email')} autoComplete="email" />
                  </div>
                  <FieldError field="email" />
                </div>
                <div>
                  <label className={labelClass}>Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 pointer-events-none" />
                    <input type={showPassword ? 'text' : 'password'} value={form.password} onChange={update('password')} placeholder="Enter your password" className={inputClass('password')} autoComplete="current-password" />
                    <button type="button" onClick={() => setShowPassword((p) => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/60 transition-colors" aria-label="Toggle password visibility" tabIndex={-1}>
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <FieldError field="password" />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-agri-500 to-agri-600 text-white font-bold text-sm shadow-lg shadow-agri-500/25 hover:from-agri-400 hover:to-agri-500 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Signing you in...' : 'Sign In'}
                </button>
                <div className="text-center">
                  <button type="button" onClick={() => switchMode(MODE.FORGOT)} className="text-xs text-white/60 hover:text-agri-300 transition-colors">
                    Forgot Password?
                  </button>
                </div>
                <div className="relative flex items-center gap-3 py-1">
                  <div className="flex-1 h-px bg-white/10" />
                  <span className="text-[11px] text-white/50 uppercase tracking-wider">or</span>
                  <div className="flex-1 h-px bg-white/10" />
                </div>
                <div className="text-center">
                  <p className="text-xs text-white/60">Don&apos;t have an account?</p>
                  <button type="button" onClick={() => switchMode(MODE.SIGNUP)} className="text-sm font-semibold text-agri-300 hover:text-agri-200 transition-colors mt-0.5">
                    Create Account
                  </button>
                </div>
              </motion.form>
            )}

            {mode === MODE.SIGNUP && (
              <motion.form
                key="signup"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSignup}
                className="space-y-4"
              >
                <div>
                  <label className={labelClass}>Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 pointer-events-none" />
                    <input type="text" value={form.name} onChange={update('name')} placeholder="John Doe" className={inputClass('name')} autoComplete="name" />
                  </div>
                  <FieldError field="name" />
                </div>
                <div>
                  <label className={labelClass}>Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 pointer-events-none" />
                    <input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" className={inputClass('email')} autoComplete="email" />
                  </div>
                  <FieldError field="email" />
                </div>
                <div>
                  <label className={labelClass}>Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 pointer-events-none" />
                    <input type="tel" value={form.phone} onChange={update('phone')} placeholder="+234 800 000 0000" className={inputClass('phone')} autoComplete="tel" />
                  </div>
                  <FieldError field="phone" />
                </div>
                <div>
                  <label className={labelClass}>Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 pointer-events-none" />
                    <input type={showPassword ? 'text' : 'password'} value={form.password} onChange={update('password')} placeholder="Min. 6 characters" className={inputClass('password')} autoComplete="new-password" />
                    <button type="button" onClick={() => setShowPassword((p) => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/60 transition-colors" aria-label="Toggle password visibility" tabIndex={-1}>
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <FieldError field="password" />
                </div>
                <div>
                  <label className={labelClass}>Confirm Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 pointer-events-none" />
                    <input type={showConfirm ? 'text' : 'password'} value={form.confirmPassword} onChange={update('confirmPassword')} placeholder="Repeat your password" className={inputClass('confirmPassword')} autoComplete="new-password" />
                    <button type="button" onClick={() => setShowConfirm((p) => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/60 transition-colors" aria-label="Toggle password visibility" tabIndex={-1}>
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <FieldError field="confirmPassword" />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-agri-500 to-agri-600 text-white font-bold text-sm shadow-lg shadow-agri-500/25 hover:from-agri-400 hover:to-agri-500 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Creating your account...' : 'Create Account'}
                </button>
                <div className="text-center">
                  <p className="text-xs text-white/60">Already have an account?</p>
                  <button type="button" onClick={() => switchMode(MODE.LOGIN)} className="text-sm font-semibold text-agri-300 hover:text-agri-200 transition-colors mt-0.5">
                    Sign In
                  </button>
                </div>
              </motion.form>
            )}

            {mode === MODE.FORGOT && (
              <motion.form
                key="forgot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleForgot}
                className="space-y-4"
              >
                <div>
                  <label className={labelClass}>Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50 pointer-events-none" />
                    <input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" className={inputClass('email')} autoComplete="email" />
                  </div>
                  <FieldError field="email" />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-agri-500 to-agri-600 text-white font-bold text-sm shadow-lg shadow-agri-500/25 hover:from-agri-400 hover:to-agri-500 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </button>
                <div className="text-center">
                  <button type="button" onClick={() => switchMode(MODE.LOGIN)} className="inline-flex items-center gap-1 text-xs text-white/60 hover:text-agri-300 transition-colors">
                    <ArrowLeft className="w-3 h-3" /> Back to Sign In
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <div className="px-8 pb-6">
          <div className="flex items-center justify-center gap-4 text-xs text-white/20">
            <span>© 2026 AgriBusiness</span>
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span>All rights reserved</span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default function AuthGateway() {
  const { user, loading } = useAuthStore()

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-agri-400 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-stone-400 mt-2">Loading...</p>
        </div>
      </div>
    )
  }

  if (user) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-stone-900 flex items-center justify-center">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1638766211849-23cfa5d9df13?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-br from-stone-900/80 via-stone-900/60 to-stone-900/70" />
        <motion.div
          className="absolute inset-0"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-agri-500/10 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] rounded-full bg-emerald-400/10 blur-3xl" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute top-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2"
      >
        <Leaf className="w-4 h-4 text-agri-400" />
        <span className="text-xs font-semibold text-white/60 uppercase tracking-[0.2em]">AgriBusiness</span>
      </motion.div>

      <AuthCard />
    </div>
  )
}
