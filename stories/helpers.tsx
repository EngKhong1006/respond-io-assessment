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

/** Types down the side, states across the top. The examples are only to look at, so they cannot be clicked. */
export function VariantTable({ label, states, rows }: { label: string; states: string[]; rows: [name: string, example: (state: string) => ReactNode][] }) {
  return (
    <div className="variant-table" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead><tr><td />{states.map((state) => <th key={state} scope="col">{state}</th>)}</tr></thead>
        <tbody>
          {rows.map(([name, example]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {states.map((state) => <td key={state} data-state={state} inert>{example(state)}</td>)}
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

/** A card with grey lines instead of real content. */
export function SkeletonCard() {
  return <div className="skeleton-card" aria-hidden="true"><i /><span><i /><i /></span></div>
}

/** Another story on a small screen, so a desktop and a phone fit on one page. */
export function Screen({ name, story, width }: { name: string; story: string; width: number }) {
  const [height, scale] = [680, 0.6]
  return (
    <div>
      <p className="variants__name">{name}</p>
      <div className="screen" style={{ width: width * scale, height: height * scale }}>
        <iframe title={name} src={`iframe.html?id=${story}&viewMode=story`} style={{ width, height, scale }} />
      </div>
    </div>
  )
}
