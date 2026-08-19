export const naira = (value) => {
  const num = Number(value) || 0
  return `₦${num.toLocaleString('en-NG')}`
}

export const nairaCompact = (value) => {
  const num = Number(value) || 0
  if (num >= 1_000_000) return `₦${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `₦${(num / 1_000).toFixed(1)}k`
  return `₦${num}`
}

export const number = (value) => (Number(value) || 0).toLocaleString('en-NG')

export const parseMoney = (value) => {
  if (typeof value === 'number') return value
  return Number(String(value ?? '').replace(/[^0-9.]/g, '')) || 0
}

export const dateOnly = (value) => {
  if (!value) return '—'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleDateString('en-NG', { year: 'numeric', month: 'short', day: 'numeric' })
}

export const dateTime = (value) => {
  if (!value) return '—'
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleDateString('en-NG', { year: 'numeric', month: 'short', day: 'numeric' }) +
    ', ' + d.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })
}

export const timeAgo = (value) => {
  if (!value) return '—'
  const diff = Date.now() - new Date(value).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'Just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 7) return `${days}d ago`
  return dateOnly(value)
}

export const todayStr = () => new Date().toISOString().split('T')[0]

export const safeDate = (value) => {
  if (!value) return null
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? null : d
}

export const toDateInput = (value) => {
  const d = safeDate(value)
  if (!d) return ''
  return d.toISOString().split('T')[0]
}

export const ageInDays = (from) => {
  const d = safeDate(from)
  if (!d) return null
  return Math.floor((Date.now() - d.getTime()) / 86400000)
}

export const friendlyAge = (from) => {
  const days = ageInDays(from)
  if (days === null || days < 0) return ''
  if (days < 1) return '0 days'
  if (days < 7) return `${days} day${days > 1 ? 's' : ''}`
  if (days < 30) return `${Math.floor(days / 7)} week${Math.floor(days / 7) > 1 ? 's' : ''}`
  if (days < 365) return `${Math.floor(days / 30)} month${Math.floor(days / 30) > 1 ? 's' : ''}`
  return `${Math.floor(days / 365)} year${Math.floor(days / 365) > 1 ? 's' : ''}`
}

export const initials = (name = '') =>
  name.split(' ').filter(Boolean).slice(0, 2).map((n) => n[0]).join('').toUpperCase() || 'U'

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value))