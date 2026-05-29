import { FiPlus, FiTrash2, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { useState } from 'react'

/* ─── Input ─────────────────────────────────────────────── */
export function Input({ label, error, className = '', ...props }) {
  return (
    <div className={className}>
      {label && <label className="label">{label}</label>}
      <input className={`input-field ${error ? 'border-red-400 focus:ring-red-400' : ''}`} {...props} />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}

/* ─── Textarea ───────────────────────────────────────────── */
export function Textarea({ label, error, className = '', rows = 4, ...props }) {
  return (
    <div className={className}>
      {label && <label className="label">{label}</label>}
      <textarea
        rows={rows}
        className={`input-field resize-none ${error ? 'border-red-400 focus:ring-red-400' : ''}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  )
}

/* ─── Select ─────────────────────────────────────────────── */
export function Select({ label, options, className = '', ...props }) {
  return (
    <div className={className}>
      {label && <label className="label">{label}</label>}
      <select className="input-field appearance-none cursor-pointer" {...props}>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}

/* ─── Collapsible Section ────────────────────────────────── */
export function CollapsibleSection({ title, icon: Icon, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="card mb-4 overflow-hidden">
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between px-5 py-4
          hover:bg-gray-50 dark:hover:bg-dark-600/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          {Icon && (
            <div className="w-8 h-8 rounded-lg bg-primary-50 dark:bg-primary-900/30
              flex items-center justify-center">
              <Icon className="text-primary-600 dark:text-primary-400 text-sm" />
            </div>
          )}
          <span className="font-semibold text-gray-900 dark:text-white text-sm">{title}</span>
        </div>
        {open ? (
          <FiChevronUp className="text-gray-400 text-sm" />
        ) : (
          <FiChevronDown className="text-gray-400 text-sm" />
        )}
      </button>
      {open && (
        <div className="px-5 pb-5 border-t border-gray-100 dark:border-dark-500 pt-4 animate-fade-in">
          {children}
        </div>
      )}
    </div>
  )
}

/* ─── Add Button ─────────────────────────────────────────── */
export function AddButton({ onClick, label = 'Add Item' }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 text-sm text-primary-600 dark:text-primary-400
        hover:text-primary-700 dark:hover:text-primary-300 font-medium
        px-3 py-2 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20
        transition-all duration-200 mt-2"
    >
      <FiPlus className="text-base" />
      {label}
    </button>
  )
}

/* ─── Remove Button ──────────────────────────────────────── */
export function RemoveButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="p-1.5 rounded-lg text-gray-400 hover:text-red-500
        hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
      title="Remove"
    >
      <FiTrash2 className="text-sm" />
    </button>
  )
}

/* ─── Checkbox ───────────────────────────────────────────── */
export function Checkbox({ label, className = '', ...props }) {
  return (
    <label className={`flex items-center gap-2.5 cursor-pointer ${className}`}>
      <input
        type="checkbox"
        className="w-4 h-4 rounded border-gray-300 dark:border-gray-600
          text-primary-500 focus:ring-primary-500 cursor-pointer"
        {...props}
      />
      <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>
    </label>
  )
}

/* ─── Badge ──────────────────────────────────────────────── */
export function Badge({ children, color = 'blue' }) {
  const colors = {
    blue: 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-100 dark:border-blue-800/50',
    green: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-100',
    purple: 'bg-violet-50 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 border-violet-100',
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors[color]}`}>
      {children}
    </span>
  )
}

/* ─── Loading Spinner ────────────────────────────────────── */
export function Spinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' }
  return (
    <div
      className={`${sizes[size]} border-2 border-current border-t-transparent
        rounded-full animate-spin ${className}`}
    />
  )
}

/* ─── Empty State ────────────────────────────────────────── */
export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      {Icon && (
        <div className="w-14 h-14 rounded-2xl bg-gray-100 dark:bg-dark-600
          flex items-center justify-center mb-4">
          <Icon className="text-2xl text-gray-400 dark:text-gray-500" />
        </div>
      )}
      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">{title}</h3>
      {description && (
        <p className="text-xs text-gray-500 dark:text-gray-500 max-w-xs">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}

/* ─── Section Divider with Label ─────────────────────────── */
export function ItemCard({ children, className = '' }) {
  return (
    <div className={`p-4 rounded-xl bg-gray-50 dark:bg-dark-600/50
      border border-gray-100 dark:border-dark-500 mb-3 ${className}`}>
      {children}
    </div>
  )
}
