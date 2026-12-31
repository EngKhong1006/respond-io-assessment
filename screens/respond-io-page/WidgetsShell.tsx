import { useEffect, useRef, type ReactNode } from 'react'
import { ArrowLeft, BookText, Building2, ChevronLeft, CircleUserRound, Contact, Files, Link2, MessageCircleMore, NotebookText, Phone, Plug, RefreshCw, Tag, UsersRound, WandSparkles } from 'lucide-react'
import { PhoneMenu, Rail } from './PageFrame'
import './WidgetsShell.css'

/*
  A copy of respond.io's Explore Widgets page. Its choices, preview and button are left open, so ours can go in.
  The back arrow works. Everything else in the frame is only a backdrop.
*/
const menu = [
  { group: 'General settings', items: [{ icon: Building2, label: 'General info' }] },
  { group: 'User role settings', items: [{ icon: CircleUserRound, label: 'User settings' }, { icon: UsersRound, label: 'Team settings' }] },
  { group: 'Apps', items: [{ icon: Plug, label: 'Channels' }, { icon: Link2, label: 'Integrations' }, { icon: MessageCircleMore, label: 'Growth widgets' }] },
  {
    group: 'Inbox settings',
    items: [
      { icon: Contact, label: 'Contact fields' }, { icon: RefreshCw, label: 'Lifecycle' }, { icon: MessageCircleMore, label: 'Conversations' }, { icon: NotebookText, label: 'Snippets' },
      { icon: Tag, label: 'Tags' }, { icon: WandSparkles, label: 'AI Assist' }, { icon: BookText, label: 'AI Prompts' }, { icon: Phone, label: 'Calls' },
    ],
  },
  { group: 'Data settings', items: [{ icon: Files, label: 'Files' }] },
]

export interface WidgetsShellProps {
  /** The choices, such as a Radio group. */
  children: ReactNode
  /** An example of the choice that is picked. */
  preview: ReactNode
  /** The main button. Desktop: top right. Phone: at the bottom. */
  action: ReactNode
  /** Runs when the user clicks the back arrow. */
  onBack: () => void
}

export function WidgetsShell({ children, preview, action, onBack }: WidgetsShellProps) {
  /* The page just opened, so the keyboard starts at its title. */
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => title.current?.focus(), [])

  return (
    <div className="shell shell--widgets">
      <Rail page="settings" />

      <div className="shell__menu" aria-hidden="true">
        <p className="shell__heading">Workspace settings</p>
        {menu.map(({ group, items }) => (
          <div key={group}>
            <p className="shell__group">{group}</p>
            {items.map(({ icon: Icon, label }) => (
              <p key={label} className={`shell__menu-item${label === 'Growth widgets' ? ' shell__menu-item--active' : ''}`}><Icon /> {label}</p>
            ))}
          </div>
        ))}
      </div>

      <main className="widgets">
        <header className="widgets__top">
          <button type="button" className="widgets__back" aria-label="Back" onClick={onBack}><ChevronLeft /><ArrowLeft /></button>
          <MessageCircleMore className="widgets__icon" aria-hidden="true" />
          <h1 className="widgets__title" ref={title} tabIndex={-1}>Explore Widgets</h1>
          <p className="widgets__intro">Select a widget to start converting website visitors into contacts.</p>
        </header>
        <div className="widgets__choices">{children}</div>
        <section className="widgets__preview" aria-label="Preview">
          <h2 className="widgets__label">Preview</h2>
          <div className="widgets__example">{preview}</div>
          <p className="widgets__note">Contacts from this Growth Widget are automatically tracked and included in Reports.</p>
        </section>
        <div className="widgets__action">{action}</div>
      </main>

      <PhoneMenu page="settings" />
    </div>
  )
}
