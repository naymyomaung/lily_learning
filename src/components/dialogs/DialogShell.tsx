import type { ReactNode } from 'react'
import { X } from 'lucide-react'

type DialogShellProps = {
  className?: string
  children: ReactNode
  onClose: () => void
}

export function DialogShell({ className = '', children, onClose }: DialogShellProps) {
  return (
    <div className="dialog-backdrop" onClick={onClose}>
      <section
        className={`dialog-card ${className}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="dialog-close" aria-label="Close dialog" onClick={onClose}><X size={19} /></button>
        {children}
      </section>
    </div>
  )
}
