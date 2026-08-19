import { memo, forwardRef } from 'react'

const variants = {
  primary:
    'bg-linear-to-br from-agri-600 to-agri-500 text-white shadow-sm hover:from-agri-500 hover:to-agri-400',
  secondary: 'bg-white text-stone-500 border border-stone-200 hover:bg-stone-50 hover:text-stone-700',
  ghost: 'text-stone-400 hover:text-stone-600 hover:bg-stone-100',
  danger: 'text-red-400 hover:text-red-600 hover:bg-red-50',
}

const sizes = { sm: 'w-7 h-7', md: 'w-9 h-9', lg: 'w-10 h-10' }
const iconSizes = { sm: 'w-3.5 h-3.5', md: 'w-4 h-4', lg: 'w-5 h-5' }

const IconButton = memo(
  forwardRef(function IconButton(
    { icon: Icon, variant = 'ghost', size = 'md', label, className = '', ...props },
    ref
  ) {
    return (
      <button
        ref={ref}
        type="button"
        aria-label={label}
        className={`inline-flex items-center justify-center rounded-xl transition-all duration-150 
          active:scale-[0.93] disabled:opacity-40 disabled:cursor-not-allowed
          ${variants[variant] || variants.ghost}
          ${sizes[size] || sizes.md}
          ${className}`}
        {...props}
      >
        <Icon className={iconSizes[size] || iconSizes.md} />
      </button>
    )
  })
)

export { IconButton }
