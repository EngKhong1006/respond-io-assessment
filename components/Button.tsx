import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { LoaderCircle } from 'lucide-react'
import './Button.css'

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'style'> {
  /** What happens when you click, such as "Set Up Now". */
  children: ReactNode
  /** Primary is the main action. Use one per screen. Secondary is for other choices. Quiet is for the choice fewer people need. */
  variant?: 'primary' | 'secondary' | 'quiet'
  /** Shows a spinner and stops a second click while the system is working. */
  loading?: boolean
  /** Fills the space it sits in. Use on mobile. */
  fullWidth?: boolean
}

export function Button({
  children,
  variant = 'primary',
  loading = false,
  fullWidth = false,
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={`button button--${variant}${fullWidth ? ' button--full' : ''}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-loading={loading || undefined}
    >
      {loading && <LoaderCircle className="button__spinner" aria-hidden="true" />}
      {children}
    </button>
  )
}
