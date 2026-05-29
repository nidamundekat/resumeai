import { createContext, useContext, useState, useCallback } from 'react'
import { FiCheckCircle, FiAlertCircle, FiInfo, FiXCircle, FiX } from 'react-icons/fi'

const ToastContext = createContext(null)

let toastIdCounter = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = ++toastIdCounter
    setToasts(prev => [...prev, { id, message, type, duration }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, duration + 300) // extra time for exit animation
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const toast = {
    success: (msg, dur) => addToast(msg, 'success', dur),
    error: (msg, dur) => addToast(msg, 'error', dur),
    info: (msg, dur) => addToast(msg, 'info', dur),
    warning: (msg, dur) => addToast(msg, 'warning', dur),
  }

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {/* Toast container */}
      <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none">
        {toasts.map(t => (
          <Toast key={t.id} toast={t} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

function Toast({ toast, onRemove }) {
  const icons = {
    success: <FiCheckCircle className="text-emerald-400 text-lg flex-shrink-0" />,
    error: <FiXCircle className="text-red-400 text-lg flex-shrink-0" />,
    warning: <FiAlertCircle className="text-amber-400 text-lg flex-shrink-0" />,
    info: <FiInfo className="text-sky-400 text-lg flex-shrink-0" />,
  }

  const colors = {
    success: 'border-emerald-500/30 bg-dark-700/95',
    error: 'border-red-500/30 bg-dark-700/95',
    warning: 'border-amber-500/30 bg-dark-700/95',
    info: 'border-sky-500/30 bg-dark-700/95',
  }

  return (
    <div
      className={`toast-in pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl
        border backdrop-blur-md shadow-2xl min-w-[280px] max-w-[380px]
        ${colors[toast.type]}`}
    >
      {icons[toast.type]}
      <span className="text-sm text-white font-medium flex-1">{toast.message}</span>
      <button
        onClick={() => onRemove(toast.id)}
        className="text-gray-400 hover:text-white transition-colors ml-1"
      >
        <FiX />
      </button>
    </div>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}
