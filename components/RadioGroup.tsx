import type { ReactNode } from 'react'
import './RadioGroup.css'

export interface RadioGroupProps {
  /** Describes the choices for screen readers, such as "AI Agent". */
  label: string
  /** A name for this group that nothing else on the page uses. */
  name: string
  /** 2 to 4 choices. Keep each label short. The picture is a small face or icon. */
  options: { value: string; label: string; picture?: ReactNode }[]
  /** The value of the choice that is picked. */
  value: string
  disabled?: boolean
  onChange: (value: string) => void
}

/* Pick one of a few choices. They sit 2 by 2, on every screen size. */
export function RadioGroup({ label, name, options, value, disabled, onChange }: RadioGroupProps) {
  return (
    <div className="radio-group" role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <label key={option.value} className="radio-group__option">
          <input
            type="radio"
            className="radio-group__input"
            name={name}
            value={option.value}
            checked={option.value === value}
            disabled={disabled}
            onChange={() => onChange(option.value)}
          />
          {option.picture && <span className="radio-group__picture" aria-hidden="true">{option.picture}</span>}
          {option.label}
        </label>
      ))}
    </div>
  )
}
