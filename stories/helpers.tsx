import type { ReactNode } from 'react'
import './helpers.css'

/** Every variant on one page, each with its name above it. */
export function Variants({ items, wide }: { items: [name: string, example: ReactNode][]; wide?: boolean }) {
  return (
    <div className={`variants${wide ? ' variants--wide' : ''}`}>
      {items.map(([name, example]) => <div key={name}><p className="variants__name">{name}</p>{example}</div>)}
    </div>
  )
}

/** Types down the side, states across the top. */
export function VariantTable({ label, states, rows }: { label: string; states: string[]; rows: [name: string, example: (state: string) => ReactNode][] }) {
  return (
    <div className="variant-table" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead><tr><td />{states.map((state) => <th key={state} scope="col">{state}</th>)}</tr></thead>
        <tbody>
          {rows.map(([name, example]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {states.map((state) => <td key={state} data-state={state}>{example(state)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** A grey block that shows where the content goes. */
export function Placeholder({ children, tall }: { children: ReactNode; tall?: boolean }) {
  return <div className={`placeholder${tall ? ' placeholder--tall' : ''}`}>{children}</div>
}
