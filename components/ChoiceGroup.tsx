import type { ReactNode } from 'react'
import './ChoiceGroup.css'

export interface ChoiceGroupProps {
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
export function ChoiceGroup({ label, name, options, value, disabled, onChange }: ChoiceGroupProps) {
  return (
    <div className="choices" role="radiogroup" aria-label={label}>
      {options.map((option) => (
        <label key={option.value} className="choices__option">
          <input
            type="radio"
            className="choices__input"
            name={name}
            value={option.value}
            checked={option.value === value}
            disabled={disabled}
            onChange={() => onChange(option.value)}
          />
          {option.picture && <span className="choices__picture" aria-hidden="true">{option.picture}</span>}
          {option.label}
        </label>
      ))}
    </div>
  )
}
