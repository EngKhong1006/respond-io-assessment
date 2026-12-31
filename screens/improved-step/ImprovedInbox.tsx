import { Plus } from 'lucide-react'
import { AgentPicture, Button, Card, ChoiceGroup, MessagePreview } from '../../components'
import { agents, type Agent, type AgentId } from './agents'
import { useChatPlayback } from './useChatPlayback'

export interface ImprovedInboxProps {
  picked: AgentId
  onPick: (id: AgentId) => void
  onLater: () => void
  /** True when the user comes back from another page. */
  focusTitle: boolean
  /** True on a phone, where the card sits in a drawer. */
  inDrawer?: boolean
}

/* The new empty Inbox: pick an AI Agent and see how it replies. */
export function ImprovedInbox({ picked, onPick, onLater, focusTitle, inDrawer }: ImprovedInboxProps) {
  const agent = agents.find(({ id }) => id === picked)!
  return (
    <Card
      focusTitle={focusTitle}
      inDrawer={inDrawer}
      title="Worry-free replies, even when you're away"
      actions={
        <>
          <Button variant="quiet" onClick={onLater}>Set Up Later</Button>
          {/* The prototype ends here. Respond.io already has the setup page this button opens. */}
          <Button>Set Up Now</Button>
        </>
      }
      side={<ExampleChat key={picked} agent={agent} />}
    >
      <ChoiceGroup
        label="AI Agent"
        name="agent"
        options={agents.map(({ id, title, look }) => ({ value: id, label: title, picture: look ? <AgentPicture look={look} /> : <Plus /> }))}
        value={picked}
        onChange={(value) => onPick(value as AgentId)}
      />
    </Card>
  )
}

/* Plays the chat once. A new key plays it again for the next AI Agent. */
function ExampleChat({ agent }: { agent: Agent }) {
  const playback = useChatPlayback()
  return <MessagePreview label={`Example chat with ${agent.title}`} note="1:12 AM · You are asleep" messages={agent.chat} {...playback} />
}
