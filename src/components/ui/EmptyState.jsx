import { Inbox } from 'lucide-react'

export default function EmptyState({ message = 'No data available', action, icon: Icon = Inbox }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center text-stone-300 mb-3">
        <Icon className="w-6 h-6" />
      </div>
      <p className="text-sm font-medium text-stone-500">{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}