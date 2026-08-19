import { Button } from './Button'
import Modal from './Modal'
import { TriangleAlert } from 'lucide-react'

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  confirmLabel = 'Confirm',
  variant = 'danger',
}) {
  return (
    <Modal open={open} onClose={onClose} size="sm">
      <div className="flex flex-col items-center text-center py-2">
        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${
          variant === 'danger' ? 'bg-red-50 text-red-500' : 'bg-amber-50 text-amber-500'
        }`}>
          <TriangleAlert className="w-6 h-6" />
        </div>
        <h2 className="font-bold text-stone-800 text-lg">{title}</h2>
        <p className="text-sm text-stone-500 mt-1.5">{message}</p>
        <div className="flex gap-3 mt-6 w-full">
          <Button variant="secondary" onClick={onClose} className="flex-1">Cancel</Button>
          <Button
            variant={variant}
            onClick={() => { onConfirm?.(); onClose?.() }}
            className="flex-1"
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  )
}