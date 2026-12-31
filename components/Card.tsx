import { useEffect, useRef, type ReactNode } from 'react'
import './Card.css'

export interface CardProps {
  /** What the user gets, in a few words. */
  title: string
  /** Any content, such as a Radio group. It sits between the title and the buttons. */
  children?: ReactNode
  /** One or two buttons. The main one comes last, so it sits on the right. */
  actions: ReactNode
  /** An example of what the user gets. Use a Preview. */
  side: ReactNode
  /** Takes the frame off and puts the example on top. Use it when the card is inside a Drawer. */
  inDrawer?: boolean
  /** Moves the keyboard to the title when the card opens, so screen reader users know the page changed. */
  focusTitle?: boolean
}

/** What to do on the left, an example of it on the right. The same card also works inside a Drawer. */
export function Card({ title, children, actions, side, inDrawer, focusTitle }: CardProps) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (focusTitle) heading.current?.focus() }, [focusTitle])

  return (
    <section className={`card${inDrawer ? ' card--in-drawer' : ''}`}>
      <div className="card__box">
        <div className="card__words">
          <h1 className="card__title" ref={heading} tabIndex={-1}>{title}</h1>
          {children && <div className="card__content">{children}</div>}
          <div className="card__actions">{actions}</div>
        </div>
        <div className="card__side">{side}</div>
      </div>
    </section>
  )
}
