import { forwardRef } from 'react'

const variants = {
  primary: 'bg-gradient-to-b from-agri-600 to-agri-700 text-white shadow-sm shadow-agri-900/20 hover:from-agri-500 hover:to-agri-600',
  secondary: 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50 hover:border-stone-300',
  ghost: 'text-stone-600 hover:bg-stone-100 hover:text-stone-900',
  danger: 'bg-gradient-to-b from-red-500 to-red-600 text-white shadow-sm shadow-red-900/20 hover:from-red-400 hover:to-red-500',
  warning: 'bg-gradient-to-b from-amber-500 to-amber-600 text-white shadow-sm shadow-amber-900/20 hover:from-amber-400 hover:to-amber-500',
  success: 'bg-gradient-to-b from-emerald-500 to-emerald-600 text-white shadow-sm shadow-emerald-900/20 hover:from-emerald-400 hover:to-emerald-500',
  harvest: 'bg-gradient-to-b from-harvest-400 to-harvest-500 text-harvest-ink shadow-sm shadow-harvest-900/20 hover:from-harvest-300 hover:to-harvest-400',
}

const sizes = {
  xs: 'px-2.5 py-1.5 text-xs rounded-lg gap-1.5',
  sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
  md: 'px-4 py-2 text-sm rounded-xl gap-2',
  lg: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  icon: 'p-2 rounded-lg',
}

export const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', icon: Icon, className = '', children, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      className={`inline-flex items-center justify-center font-semibold transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {Icon && <Icon className={size === 'md' || size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} />}
      {children}
    </button>
  )
})

export default Button