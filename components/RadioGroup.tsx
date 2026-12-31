import type { ReactNode } from 'react'
import './RadioGroup.css'

export interface RadioGroupProps {
  /** Describes the choices for screen readers, such as "AI Agent". */
  label: string
  /** A name for this group that nothing else on the page uses. */
  name: string
  /** 2 to 12 choices. Keep each label short. The picture is a small face or icon. `disabled` turns off one choice. */
  options: { value: string; label: string; picture?: ReactNode; disabled?: boolean }[]
  /** The value of the choice that is picked. */
  value: string
  /** How many choices sit side by side on a wide screen. Smaller screens always show 2. */
  columns?: 2 | 3
  /** Turns off all the choices. */
  disabled?: boolean
  onChange: (value: string) => void
}

/* Pick one choice. They sit side by side, 2 or 3 in a row. */
export function RadioGroup({ label, name, options, value, columns = 2, disabled, onChange }: RadioGroupProps) {
  return (
    <div className={`radio-group${columns === 3 ? ' radio-group--three' : ''}`} role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <label key={option.value} className="radio-group__option">
          <input
            type="radio"
            className="radio-group__input"
            name={name}
            value={option.value}
            checked={option.value === value}
            disabled={disabled || option.disabled}
            onChange={() => onChange(option.value)}
          />
          {option.picture && <span className="radio-group__picture" aria-hidden="true">{option.picture}</span>}
          {option.label}
        </label>
      ))}
    </div>
  )
}
