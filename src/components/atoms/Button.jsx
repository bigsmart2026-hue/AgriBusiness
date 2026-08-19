import { forwardRef, memo } from 'react'
import { Loader } from 'lucide-react'

const variantStyles = {
  primary:
    'bg-linear-to-br from-harvest-400 to-harvest-500 text-harvest-ink shadow-sm hover:from-harvest-300 hover:to-harvest-400 hover:shadow-glow active:shadow-sm',
  secondary:
    'bg-cream-50 text-stone-700 border border-stone-900/10 hover:bg-cream-100 hover:border-stone-900/20',
  ghost:
    'text-stone-500 hover:text-stone-700 hover:bg-cream-100',
  danger:
    'bg-linear-to-br from-red-500 to-red-600 text-white shadow-sm hover:from-red-400 hover:to-red-500 hover:shadow-md',
  success:
    'bg-linear-to-br from-agri-600 to-agri-700 text-white shadow-sm hover:from-agri-500 hover:to-agri-600 hover:shadow-md',
}

const sizeStyles = {
  sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
  md: 'px-4 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3 text-base rounded-xl gap-2.5',
  xl: 'px-8 py-4 text-lg rounded-2xl gap-3',
}

const Button = memo(
  forwardRef(function Button(
    {
      variant = 'primary',
      size = 'md',
      children,
      className = '',
      loading = false,
      disabled = false,
      icon: Icon,
      type = 'button',
      ...props
    },
    ref
  ) {
    const isDisabled = disabled || loading

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        className={`inline-flex items-center justify-center font-semibold transition-all duration-150 
          active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100
          ${variantStyles[variant] || variantStyles.primary}
          ${sizeStyles[size] || sizeStyles.md}
          ${className}`}
        {...props}
      >
        {loading ? (
          <Loader className={`animate-spin ${size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'}`} />
        ) : Icon ? (
          <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
        ) : null}
        {children && <span>{children}</span>}
      </button>
    )
  })
)

export { Button }
