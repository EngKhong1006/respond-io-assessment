import type { ReactNode } from 'react'
import { ChevronDown, ChevronUp, Phone, Plus, Search, UserRoundMinus, UserRoundPlus } from 'lucide-react'
import { Collapse, InboxFilled, Mine, People, SmileSparkle, Ticks } from './icons'
import { PhoneMenu, Rail } from './PageFrame'

/*
  A copy of the respond.io page around the Inbox, so the new part is seen in place.
  It is only a backdrop: nothing here is clickable and it is not part of the component set.
*/
const menu = [
  { icon: InboxFilled, label: 'All' },
  { icon: Mine, label: 'Mine' },
  { icon: People, label: 'Collaborations' },
  { icon: UserRoundMinus, label: 'Unassigned' },
  { icon: Phone, label: 'Incoming Calls' },
  { icon: SmileSparkle, label: 'Create AI Agent' },
]
const lifecycle = [['🆕', 'New Lead'], ['🔥', 'Hot Lead'], ['💵', 'Payment'], ['🤩', 'Customer']]
const tabs = (
  <>
    <div className="shell__tabs" aria-hidden="true">
      <span className="shell__tab shell__tab--active">Chats</span>
      <span className="shell__tab">Calls</span>
      <UserRoundPlus /> <Search />
    </div>
    <div className="shell__filter" aria-hidden="true">Open, Newest <ChevronDown /> <span className="shell__switch" /> <small>Unreplied</small></div>
  </>
)

export function InboxShell({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <Rail page="inbox" />

      <div className="shell__menu" aria-hidden="true">
        <p className="shell__heading">Inbox <Search /> <Collapse /></p>
        {menu.map(({ icon: Icon, label }) => (
          <p key={label} className={`shell__menu-item${label === 'All' ? ' shell__menu-item--active' : ''}`}><Icon /> {label}</p>
        ))}
        <p className="shell__group">Lifecycle <ChevronUp /></p>
        {lifecycle.map(([emoji, label]) => <p key={label} className="shell__menu-item"><span className="shell__emoji">{emoji}</span> {label}</p>)}
        {['Team Inbox', 'Custom Inbox'].map((label) => (
          <div key={label}>
            <p className="shell__group">{label} <Plus /> <ChevronUp /></p>
            <p className="shell__none">No inboxes created</p>
          </div>
        ))}
      </div>

      <aside className="shell__chats" aria-label="Chats">
        {tabs}
        <p className="shell__empty">No chats yet. New messages will show up here.</p>
      </aside>

      {/* The phone layout of respond.io's website. */}
      <p className="shell__topbar" aria-hidden="true">Inbox <span className="shell__space"><Ticks /> My New Workspace</span></p>
      <main className="shell__main">
        <div className="shell__phone" aria-hidden="true">
          <div className="shell__app"><Ticks /><p><b>respond.io - Inbox</b><br />Manage leads, chats and customers</p><span>Use app</span></div>
          {tabs}
        </div>
        {children}
      </main>
      <PhoneMenu page="inbox" />
    </div>
  )
}
