import { useLayoutEffect, useRef, type ReactNode } from 'react'
import './Drawer.css'

export interface DrawerProps {
  /** Says what the drawer is for. Only screen readers hear it. */
  label: string
  /** Runs when the user taps outside the drawer or presses Escape. */
  onClose: () => void
  children: ReactNode
}

/** Slides up from the bottom of a phone screen, over the page. */
export function Drawer({ label, onClose, children }: DrawerProps) {
  const drawer = useRef<HTMLDialogElement>(null)
  /* The browser keeps the keyboard inside while it is open, and puts it back on the button after. */
  useLayoutEffect(() => {
    const dialog = drawer.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      className="drawer"
      ref={drawer}
      aria-label={label}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <div className="drawer__content">{children}</div>
    </dialog>
  )
}
