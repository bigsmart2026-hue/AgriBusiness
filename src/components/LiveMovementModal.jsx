import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Activity } from 'lucide-react'
import { useLivestockStore, movementTypes } from '../store/liveStockStore'
import { batchImage } from '../lib/productImages'

export default function LiveMovementModal({ open, onClose, batch }) {
  const recordMovement = useLivestockStore((s) => s.recordMovement)
  const getBatchStats = useLivestockStore((s) => s.getBatchStats)

  const [form, setForm] = useState({
    type: 'mortality',
    quantity: '',
    reason: '',
    recordedBy: 'Farm Manager',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  })

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }))

  if (!batch) return null

  const stats = getBatchStats(batch.id)
  const maxQty = form.type === 'mortality' || form.type === 'sold' || form.type === 'adjustment'
    ? stats?.currentStock || 0
    : 99999

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.quantity) return
    if (form.type !== 'stock_added' && form.type !== 'initial') {
      const qty = Number(form.quantity)
      if (qty > (stats?.currentStock || 0)) {
        alert(`Cannot record ${form.type} of ${qty} — only ${stats?.currentStock} available.`)
        return
      }
    }
    recordMovement(batch.id, {
      type: form.type,
      quantity: Number(form.quantity),
      reason: form.reason,
      recordedBy: form.recordedBy,
      date: form.date,
      notes: form.notes,
    })
    setForm({
      type: 'mortality',
      quantity: '',
      reason: '',
      recordedBy: 'Farm Manager',
      date: new Date().toISOString().split('T')[0],
      notes: '',
    })
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-w-lg w-full bg-white rounded-2xl z-50 flex flex-col max-h-[90vh]"
          >
            <div className="flex items-center justify-between px-6 h-14 border-b border-gray-100 shrink-0">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-farm-green" />
                <h2 className="font-bold text-gray-800">Record Movement</h2>
              </div>
              <button onClick={onClose} aria-label="Close modal" className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <div className="flex items-center gap-3">
                  <img
                    src={batchImage(batch)}
                    alt={batch.species}
                    className="w-10 h-10 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">{batch.batchRef}</p>
                    <p className="text-xs text-gray-400">
                      {batch.species} · Current stock: <span className="font-semibold text-gray-600">{stats?.currentStock || 0}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Movement Type</label>
                <div className="grid grid-cols-2 gap-2">
                  {movementTypes.map((mt) => {
                    const isActive = form.type === mt.value
                    return (
                      <button
                        key={mt.value}
                        type="button"
                        onClick={() => update('type', mt.value)}
                        className={`px-3 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                          isActive
                            ? `${mt.bg} ${mt.color} border-transparent ring-2 ring-offset-1 ${mt.color.replace('text', 'ring')}`
                            : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {mt.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                  Quantity <span className="text-red-400">*</span>
                </label>
                <input
                  type="number"
                  min={1}
                  max={maxQty}
                  placeholder="e.g. 10"
                  value={form.quantity}
                  onChange={(e) => update('quantity', e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors"
                />
                {maxQty < 99999 && (
                  <p className="mt-1 text-xs text-gray-400">Max available: {maxQty}</p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                  Reason / Cause <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder={
                    form.type === 'mortality' ? 'e.g. Disease, heat stress, accident' :
                    form.type === 'sold' ? 'e.g. Market sales, bulk order' :
                    form.type === 'stock_added' ? 'e.g. New delivery from hatchery' :
                    'e.g. Transferred to other pen'
                  }
                  value={form.reason}
                  onChange={(e) => update('reason', e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => update('date', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Recorded By</label>
                  <input
                    type="text"
                    placeholder="e.g. Farm Manager"
                    value={form.recordedBy}
                    onChange={(e) => update('recordedBy', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Notes</label>
                <textarea
                  placeholder="Additional notes..."
                  value={form.notes}
                  onChange={(e) => update('notes', e.target.value)}
                  rows={2}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors resize-none"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`flex-1 py-3 rounded-xl text-sm font-bold text-white transition-colors ${
                    form.type === 'mortality' ? 'bg-red-500 hover:bg-red-600' :
                    form.type === 'sold' ? 'bg-blue-600 hover:bg-blue-700' :
                    form.type === 'stock_added' ? 'bg-green-600 hover:bg-green-700' :
                    'bg-orange-500 hover:bg-orange-600'
                  }`}
                >
                  Record {movementTypes.find((t) => t.value === form.type)?.label || 'Movement'}
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
