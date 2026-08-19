import { Check } from 'lucide-react'

const steps = [
  { key: 'pending-payment', label: 'Pending Payment' },
  { key: 'paid', label: 'Paid' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'processing', label: 'Processing' },
  { key: 'ready', label: 'Ready for Delivery' },
  { key: 'out-for-delivery', label: 'Out for Delivery' },
  { key: 'delivered', label: 'Delivered' },
]

const stepIndex = (current) => {
  const idx = steps.findIndex((s) => s.key === current)
  return idx >= 0 ? idx : 0
}

export default function OrderStatus({ currentStatus }) {
  const active = stepIndex(currentStatus)

  return (
    <div className="w-full overflow-x-auto pb-2">
      <div className="flex items-center gap-0 min-w-max">
        {steps.map((step, i) => {
          const done = i <= active
          const isLast = i === steps.length - 1
          return (
            <div key={step.key} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    done
                      ? 'bg-farm-green text-white'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {done ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                <span
                  className={`mt-1.5 text-xs font-medium whitespace-nowrap ${
                    i === active
                      ? 'text-farm-green font-bold'
                      : done
                      ? 'text-farm-green/70'
                      : 'text-gray-400'
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {!isLast && (
                <div
                  className={`w-8 sm:w-12 md:w-16 h-0.5 mx-1 sm:mx-2 ${
                    i < active ? 'bg-farm-green' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
