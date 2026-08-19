export function Spinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }
  return (
    <div className={`inline-block ${sizes[size]} ${className}`} role="status" aria-label="Loading">
      <div className={`w-full h-full rounded-full border-[3px] border-agri-500/20 border-t-agri-600 animate-spin`} />
    </div>
  )
}

export function FullPageSpinner({ message = 'Loading...' }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <Spinner size="lg" />
      <p className="text-sm text-stone-400 mt-4">{message}</p>
    </div>
  )
}

export default Spinner