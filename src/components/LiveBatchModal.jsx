import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus } from 'lucide-react'
import { useLivestockStore, speciesOptions } from '../store/livestockStore'

export default function LiveBatchModal({ open, onClose }) {
  const createBatch = useLivestockStore((s) => s.createBatch)
  const [form, setForm] = useState({
    batchRef: '',
    species: 'broiler',
    breed: '',
    category: 'birds',
    dateAcquired: new Date().toISOString().split('T')[0],
    initialStock: '',
    notes: '',
  })

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.batchRef.trim() || !form.initialStock) return
    createBatch(form)
    setForm({
      batchRef: '',
      species: 'broiler',
      breed: '',
      category: 'birds',
      dateAcquired: new Date().toISOString().split('T')[0],
      initialStock: '',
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
                <Plus className="w-5 h-5 text-farm-green" />
                <h2 className="font-bold text-gray-800">New Live Batch</h2>
              </div>
              <button onClick={onClose} aria-label="Close modal" className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                    Batch Reference <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. BROILER BATCH #001"
                    value={form.batchRef}
                    onChange={(e) => update('batchRef', e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Species</label>
                  <select
                    value={form.species}
                    onChange={(e) => update('species', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors bg-white"
                  >
                    {speciesOptions.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Breed</label>
                  <input
                    type="text"
                    placeholder="e.g. Cobb 500"
                    value={form.breed}
                    onChange={(e) => update('breed', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => update('category', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors bg-white"
                  >
                    <option value="birds">Poultry</option>
                    <option value="aquaculture">Aquaculture</option>
                    <option value="livestock">Livestock</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Date Acquired</label>
                  <input
                    type="date"
                    value={form.dateAcquired}
                    onChange={(e) => update('dateAcquired', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors"
                  />
                </div>

                <div className="col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                    Initial Stock <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="number"
                    min={1}
                    placeholder="e.g. 500"
                    value={form.initialStock}
                    onChange={(e) => update('initialStock', e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors"
                  />
                </div>

                <div className="col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Notes</label>
                  <textarea
                    placeholder="Optional notes about this batch..."
                    value={form.notes}
                    onChange={(e) => update('notes', e.target.value)}
                    rows={2}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors resize-none"
                  />
                </div>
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
                  className="flex-1 py-3 rounded-xl bg-farm-green text-sm font-bold text-white hover:bg-farm-green-light transition-colors"
                >
                  Create Batch
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
