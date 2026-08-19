import { createPortal } from 'react-dom'
import { CheckCircle2, XCircle, Info, TriangleAlert, X } from 'lucide-react'
import { useToastStore } from '../../lib/toast'

const styles = {
  success: { icon: CheckCircle2, ring: 'border-emerald-200', color: 'text-emerald-500' },
  error: { icon: XCircle, ring: 'border-red-200', color: 'text-red-500' },
  info: { icon: Info, ring: 'border-sky-200', color: 'text-sky-500' },
  warning: { icon: TriangleAlert, ring: 'border-amber-200', color: 'text-amber-500' },
}

export default function Toaster() {
  const toasts = useToastStore((s) => s.toasts)
  const removeToast = useToastStore((s) => s.removeToast)

  return createPortal(
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 w-[calc(100vw-2rem)] max-w-sm">
      {toasts.map((t) => {
        const s = styles[t.type] || styles.info
        const Icon = s.icon
        return (
          <div
            key={t.id}
            className={`flex items-center gap-3 bg-white rounded-xl border ${s.ring} shadow-dropdown px-4 py-3 animate-[slideIn_0.2s_ease-out]`}
          >
            <Icon className={`w-5 h-5 shrink-0 ${s.color}`} />
            <p className="flex-1 text-sm font-medium text-stone-700 min-w-0 break-words">{t.message}</p>
            <button
              onClick={() => removeToast(t.id)}
              className="text-stone-400 hover:text-stone-600 shrink-0"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )
      })}
      <style>{`@keyframes slideIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }`}</style>
    </div>,
    document.body
  )
}