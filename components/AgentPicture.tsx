import bun from './images/agent-bun.svg'
import glasses from './images/agent-glasses.svg'
import headset from './images/agent-headset.svg'
import './AgentPicture.css'

const pictures = { headset, glasses, bun }

export type AgentLook = keyof typeof pictures

/* The picture of AI Agent: a friendly person. Each look is an image file in components/images. It fills the box it sits in. */
export function AgentPicture({ look = 'headset' }: { look?: AgentLook }) {
  return <img className="agent" src={pictures[look]} alt="" />
}
