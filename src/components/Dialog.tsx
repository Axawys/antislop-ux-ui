import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'
import s from '../styles/app.module.css'
export function Dialog({
  title,
  children,
  close,
  wide = false,
}: {
  title: string
  children: ReactNode
  close: () => void
  wide?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog
      className={wide ? s.wide : ''}
      aria-label={title}
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className={s.modal}>
        <header>
          <h2>{title}</h2>
          <button className={s.icon} onClick={close} aria-label="Закрыть">
            <X />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  )
}
