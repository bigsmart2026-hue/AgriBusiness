import { memo } from 'react'
import { SearchInput } from './SearchInput'

const ActionBar = memo(function ActionBar({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search...',
  actions,
  className = '',
}) {
  return (
    <div className={`flex flex-col sm:flex-row items-start sm:items-center gap-3 ${className}`}>
      {onSearchChange && (
        <SearchInput
          value={searchValue || ''}
          onChange={onSearchChange}
          placeholder={searchPlaceholder}
          className="w-full sm:w-64"
        />
      )}
      {actions && (
        <div className="flex items-center gap-2 ml-auto shrink-0">
          {actions}
        </div>
      )}
    </div>
  )
})

export { ActionBar }
