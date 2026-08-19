import { Search } from 'lucide-react'

export default function SearchInput({ value, onChange, placeholder = 'Search...', className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full h-9 pl-9 pr-3 text-sm rounded-xl bg-stone-50 border border-transparent outline-none text-stone-700 placeholder:text-stone-400 focus:bg-white focus:ring-2 focus:ring-agri-500/15 focus:border-agri-400 transition-all"
      />
    </div>
  )
}