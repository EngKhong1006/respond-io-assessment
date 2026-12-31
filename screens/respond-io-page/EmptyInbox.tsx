import { useEffect, useRef } from 'react'
import { Button } from '../../components'
import emptyChats from './images/empty-chats.svg'
import './EmptyInbox.css'

/* The empty message respond.io has today. New: the line about AI Agent, and the button. */
export function EmptyInbox({ onMeet, focusTitle }: { onMeet: () => void; focusTitle?: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (focusTitle) heading.current?.focus() }, [focusTitle])
  return (
    <section className="empty">
      <img className="empty__picture" src={emptyChats} alt="" />
      <h1 className="empty__title" ref={heading} tabIndex={-1}>Looks Like Your Inbox Is Empty</h1>
      <p className="empty__text">While it's quiet, say hi to the AI Agent that can reply for you.</p>
      <Button variant="secondary" onClick={onMeet}>Meet Your AI Agent</Button>
    </section>
  )
}
