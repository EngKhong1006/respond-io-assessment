import { useState } from 'react'
import { Drawer } from '../components'
import type { AgentId } from './improved-step/agents'
import { ImprovedInbox } from './improved-step/ImprovedInbox'
import { useIsPhone } from './improved-step/useIsPhone'
import { EmptyInbox } from './respond-io-page/EmptyInbox'
import { InboxShell } from './respond-io-page/InboxShell'

/* Starts again when the screen changes between phone and desktop. */
export function App() {
  const isPhone = useIsPhone()
  return <Inbox key={String(isPhone)} isPhone={isPhone} />
}

/*
  One card for every screen size.
  Desktop: it shows in the page. "Set Up Later" goes back to the normal empty Inbox.
  Phone: the empty Inbox shows first. "Meet Your AI Agent" opens the card in a drawer.
*/
function Inbox({ isPhone }: { isPhone: boolean }) {
  const [open, setOpen] = useState(!isPhone)
  const [reopened, setReopened] = useState(false)
  const [picked, setPicked] = useState<AgentId>('sales')
  const close = () => setOpen(false)

  const card = <ImprovedInbox picked={picked} onPick={setPicked} onLater={close} focusTitle={reopened} inDrawer={isPhone} />
  const empty = <EmptyInbox onMeet={() => { setOpen(true); setReopened(true) }} focusTitle={!isPhone} />

  return (
    <InboxShell>
      {(isPhone || !open) && empty}
      {open && (isPhone ? <Drawer label="Meet your AI Agent" onClose={close}>{card}</Drawer> : card)}
    </InboxShell>
  )
}
