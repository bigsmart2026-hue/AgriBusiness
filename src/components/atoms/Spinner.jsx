import { memo } from 'react'
import { Loader } from 'lucide-react'

const sizeMap = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8', xl: 'w-12 h-12' }

const Spinner = memo(function Spinner({ size = 'md', className = '' }) {
  return (
    <Loader
      className={`animate-spin text-agri-500 ${sizeMap[size] || sizeMap.md} ${className}`}
      aria-label="Loading"
    />
  )
})

function FullPageSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <Spinner size="lg" />
        <p className="text-sm text-stone-400 mt-3">{message}</p>
      </div>
    </div>
  )
}

export { Spinner, FullPageSpinner }
