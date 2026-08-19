import { forwardRef } from 'react'

const base =
  'w-full px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-sm text-stone-800 outline-none transition-all duration-150 placeholder:text-stone-400 focus:border-agri-500 focus:ring-4 focus:ring-agri-500/10 disabled:opacity-50 disabled:bg-stone-50'

export const Input = forwardRef(function Input({ as, className = '', children, ...props }, ref) {
  if (as === 'select') {
    return (
      <select ref={ref} className={`${base} pr-8 cursor-pointer ${className}`} {...props}>
        {children}
      </select>
    )
  }
  if (as === 'textarea') {
    return <textarea ref={ref} className={`${base} resize-none ${className}`} {...props} />
  }
  return <input ref={ref} className={`${base} ${className}`} {...props} />
})

export default Input