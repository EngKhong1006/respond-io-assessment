import type { ReactNode } from 'react'
import { Moon } from 'lucide-react'
import { AgentPicture, type AgentLook } from './AgentPicture'
import './Preview.css'

export interface Message {
  /** Who sent it. The customer sits on the left, AI Agent on the right. */
  from: 'customer' | 'ai'
  /** The first name of who sent it. AI Agent also gets a small "AI Agent" tag. */
  name: string
  /** Which AI Agent picture to show. Customers show the first letter of their name. */
  look?: AgentLook
  text: string
  time: string
  /** An emoji the other person adds to this message, such as a heart. */
  reaction?: string
}

export interface PreviewProps {
  /** Describes the example for screen readers, such as "Example chat with AI Agent". */
  label: string
  /** Any example to show, such as one card in the middle or a few cards. */
  children?: ReactNode
  /** A ready-made chat to show. */
  messages?: Message[]
  /** A picture to show. */
  image?: string
  /** A short line above the chat, such as "1:12 AM · You are asleep". */
  note?: string
  /** How many messages to show. The rest keep their space, so the page does not jump. */
  shown?: number
  /** Shows that the next message is being written. */
  typing?: boolean
}

/** A purple panel for an example: one card, a few cards, a chat or a picture. */
export function Preview({ label, children, messages = [], image, note, shown = messages.length, typing = false }: PreviewProps) {
  if (children) return <div className="preview" role="group" aria-label={label}><div className="preview__cards">{children}</div></div>
  if (image) return <div className="preview preview--image"><img className="preview__image" src={image} alt={label} /></div>

  return (
    <div className="preview">
      <div className="preview__chat">
        {note && <p className="preview__note"><Moon aria-hidden="true" /> {note}</p>}
        <ol className="preview__list" aria-label={label} aria-live="polite">
          {messages.map((message, index) => {
            const isAgent = message.from === 'ai'
            const isTyping = typing && index === shown
            const state = index < shown ? 'shown' : isTyping ? 'typing' : 'waiting'
            return (
              <li key={index} className={`preview__message preview__message--${message.from}`} data-state={state}>
                <span className="preview__picture" aria-hidden="true">{isAgent ? <AgentPicture look={message.look} /> : message.name.charAt(0)}</span>
                <div className="preview__content">
                  <p className="preview__top">
                    <span className="preview__name">{message.name}</span>
                    {isAgent && <span className="preview__tag">AI Agent</span>}
                    <span className="preview__time">{message.time}</span>
                  </p>
                  <p className="preview__text">{message.text}</p>
                  {isTyping && <p className="preview__typing">Typing…</p>}
                </div>
                {message.reaction && index < shown - 1 && (
                  <span className="preview__reaction" role="img" aria-label="The customer loves this reply">{message.reaction}</span>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}
