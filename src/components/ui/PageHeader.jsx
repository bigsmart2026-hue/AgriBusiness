export function PageHeader({ title, subtitle, icon: Icon, actions, breadcrumb }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
      <div className="min-w-0">
        {breadcrumb && <p className="text-xs font-medium text-stone-400 mb-1">{breadcrumb}</p>}
        <div className="flex items-center gap-3">
          {Icon && (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-agri-600 to-agri-500 flex items-center justify-center text-white shadow-sm shadow-agri-900/20 shrink-0">
              <Icon className="w-5 h-5" />
            </div>
          )}
          <div className="min-w-0">
            <h1 className="display-serif text-xl sm:text-2xl text-stone-800 break-words">{title}</h1>
            {subtitle && <p className="text-xs sm:text-sm text-stone-500 mt-0.5">{subtitle}</p>}
          </div>
        </div>
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0 flex-wrap">{actions}</div>}
    </div>
  )
}

export default PageHeader