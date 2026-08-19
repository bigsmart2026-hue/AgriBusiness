import { forwardRef, memo } from 'react'

const baseStyles = `w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all duration-150
  bg-white text-stone-800 placeholder:text-stone-400
  border-stone-200 focus:border-agri-500 focus:ring-2 focus:ring-agri-500/10
  disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-stone-50`

const Input = memo(
  forwardRef(function Input(
    {
      label,
      error,
      hint,
      className = '',
      as: Comp = 'input',
      children,
      ...props
    },
    ref
  ) {
    const id = props.id || props.name

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={id} className="text-sm font-medium text-stone-700">
            {label}
          </label>
        )}
        {Comp === 'select' ? (
          <select ref={ref} id={id} className={`${baseStyles} appearance-none ${className}`} {...props}>
            {children}
          </select>
        ) : Comp === 'textarea' ? (
          <textarea ref={ref} id={id} className={`${baseStyles} resize-none ${className}`} {...props} />
        ) : (
          <input ref={ref} id={id} className={`${baseStyles} ${className}`} {...props} />
        )}
        {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
        {hint && !error && <p className="text-xs text-stone-400 mt-0.5">{hint}</p>}
      </div>
    )
  })
)

export { Input }
