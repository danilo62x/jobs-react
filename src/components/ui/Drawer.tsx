import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import IconBase from './IconBase'

interface Props {
  open: boolean
  onClose: () => void
  title?: string
  subtitle?: string
  width?: string
  children?: ReactNode
  footer?: ReactNode
}

/** Right-side slide-over panel (used for the employee profile). */
export default function Drawer({ open, onClose, title, subtitle, width = '440px', children, footer }: Props) {
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-[80]">
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={onClose} />
      <aside
        style={{ width: `min(${width}, 100%)` }}
        className="surface-card absolute right-0 top-0 flex h-full flex-col border-l shadow-theme-xl"
      >
        <header className="flex items-start justify-between gap-3 border-b border-themed px-5 py-4">
          <div>
            {title && <h3 className="text-base font-semibold text-heading">{title}</h3>}
            {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
          </div>
          <button
            type="button"
            aria-label="Fechar"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <IconBase name="x" size={20} />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer && <footer className="border-t border-themed px-5 py-3">{footer}</footer>}
      </aside>
    </div>,
    document.body
  )
}
