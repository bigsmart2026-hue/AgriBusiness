import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Package, Truck, AlertTriangle, Skull, MinusCircle, PlusCircle } from 'lucide-react'
import { useInventoryStore } from '../store/inventoryStore'
import { productImage } from '../lib/productImages'

const actions = [
  { type: 'add', label: 'Add Stock', icon: PlusCircle, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
  { type: 'remove', label: 'Remove Stock', icon: MinusCircle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
  { type: 'adjust', label: 'Adjust Stock', icon: Package, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  { type: 'transfer', label: 'Transfer Stock', icon: Truck, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
  { type: 'damage', label: 'Record Damage', icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
  { type: 'loss', label: 'Record Loss', icon: MinusCircle, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-200' },
  { type: 'mortality', label: 'Record Mortality', icon: Skull, color: 'text-gray-600', bg: 'bg-gray-50', border: 'border-gray-200' },
]

const actionLabels = {
  add: 'Add Stock',
  remove: 'Remove Stock',
  adjust: 'Adjust Stock Level',
  transfer: 'Transfer Stock',
  damage: 'Record Damage',
  loss: 'Record Loss',
  mortality: 'Record Mortality',
}

export default function StockModal({ open, onClose, product, actionType }) {
  const [quantity, setQuantity] = useState(1)
  const [newLevel, setNewLevel] = useState(product?.stockQuantity || 0)
  const [destination, setDestination] = useState('')
  const [cause, setCause] = useState('')
  const [note, setNote] = useState('')

  const addStock = useInventoryStore((s) => s.addStock)
  const removeStock = useInventoryStore((s) => s.removeStock)
  const adjustStock = useInventoryStore((s) => s.adjustStock)
  const transferStock = useInventoryStore((s) => s.transferStock)
  const recordDamage = useInventoryStore((s) => s.recordDamage)
  const recordLoss = useInventoryStore((s) => s.recordLoss)
  const recordMortality = useInventoryStore((s) => s.recordMortality)

  if (!open || !product || !actionType) return null

  const isQuantityAction = ['add', 'remove', 'transfer', 'damage', 'loss', 'mortality'].includes(actionType)
  const maxQuantity = ['remove', 'transfer', 'damage', 'loss', 'mortality'].includes(actionType)
    ? product.stockQuantity
    : 99999

  const handleSubmit = (e) => {
    e.preventDefault()
    const id = product.id
    switch (actionType) {
      case 'add':
        addStock(id, quantity, note)
        break
      case 'remove':
        removeStock(id, quantity, note)
        break
      case 'adjust':
        adjustStock(id, newLevel, note)
        break
      case 'transfer':
        transferStock(id, quantity, destination, note)
        break
      case 'damage':
        recordDamage(id, quantity, note)
        break
      case 'loss':
        recordLoss(id, quantity, note)
        break
      case 'mortality':
        recordMortality(id, quantity, cause, note)
        break
    }
    onClose()
  }

  const action = actions.find((a) => a.type === actionType)
  const Icon = action?.icon || Package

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
                <Icon className={`w-5 h-5 ${action?.color || ''}`} />
                <h2 className="font-bold text-gray-800">{actionLabels[actionType]}</h2>
              </div>
              <button onClick={onClose} aria-label="Close modal" className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
              <div className={`rounded-xl p-4 ${action?.bg || 'bg-gray-50'} border ${action?.border || 'border-gray-200'}`}>
                <div className="flex items-center gap-3">
                  <img
                    src={productImage(product)}
                    alt={product.name}
                    className="w-10 h-10 rounded-lg object-cover shrink-0"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">{product.name}</p>
                    <p className="text-xs text-gray-400">
                      Current stock: <span className="font-semibold text-gray-600">{product.stockQuantity} {product.unit}(s)</span>
                    </p>
                  </div>
                </div>
              </div>

              {isQuantityAction && (
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                    Quantity ({product.unit}s)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={maxQuantity}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Math.min(Number(e.target.value) || 1, maxQuantity)))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors"
                  />
                  {maxQuantity < 99999 && (
                    <p className="mt-1 text-xs text-gray-400">Max available: {maxQuantity}</p>
                  )}
                </div>
              )}

              {actionType === 'adjust' && (
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                    New Stock Level ({product.unit}s)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={newLevel}
                    onChange={(e) => setNewLevel(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors"
                  />
                  <p className="mt-1 text-xs text-gray-400">
                    {newLevel > product.stockQuantity
                      ? `Will add ${newLevel - product.stockQuantity} ${product.unit}(s)`
                      : newLevel < product.stockQuantity
                      ? `Will remove ${product.stockQuantity - newLevel} ${product.unit}(s)`
                      : 'No change'}
                  </p>
                </div>
              )}

              {actionType === 'transfer' && (
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                    Destination
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Branch B, Warehouse 2"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors"
                  />
                </div>
              )}

              {actionType === 'mortality' && (
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                    Cause of Mortality
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Disease, extreme weather, accident"
                    value={cause}
                    onChange={(e) => setCause(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm outline-none focus:border-farm-green transition-colors"
                  />
                </div>
              )}

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">
                  Note (optional)
                </label>
                <textarea
                  placeholder="Add a note about this action..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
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
                    actionType === 'add' ? 'bg-green-600 hover:bg-green-700' :
                    actionType === 'remove' ? 'bg-red-500 hover:bg-red-600' :
                    actionType === 'adjust' ? 'bg-blue-600 hover:bg-blue-700' :
                    actionType === 'transfer' ? 'bg-purple-600 hover:bg-purple-700' :
                    actionType === 'damage' ? 'bg-orange-500 hover:bg-orange-600' :
                    actionType === 'loss' ? 'bg-rose-500 hover:bg-rose-600' :
                    'bg-gray-600 hover:bg-gray-700'
                  }`}
                >
                  {actionLabels[actionType]}
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
