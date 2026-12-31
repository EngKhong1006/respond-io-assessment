import type { AgentLook, Message } from '../../components'

/* The 3 AI Agent templates respond.io already has (it calls the first two Sales Agent and Support Agent), and "Start from scratch". Each one shows its own example chat. */
export type AgentId = 'sales' | 'support' | 'receptionist' | 'scratch'

export interface Agent {
  id: AgentId
  /* The name on the choice, such as "Sales Person". */
  title: string
  /* The person this AI Agent looks like. The same one replies in the chat. "Start from scratch" has none. */
  look?: AgentLook
  /* A customer writes at 1 AM, AI Agent (named Maya, Adam or Nina here) replies like a friendly person, and the customer is happy. */
  chat: Message[]
}

export const agents: Agent[] = [
  {
    id: 'sales',
    title: 'Sales Person',
    look: 'headset',
    chat: [
      { from: 'customer', name: 'Aina', text: 'Hi! Do you have this in size M?', time: '1:12 AM' },
      { from: 'ai', name: 'Maya', text: 'Hi Aina! Yes, we still have it in M\u00a0😊 Would you like black or white?', time: '1:12 AM', reaction: '❤️' },
      { from: 'customer', name: 'Aina', text: "Great, thanks for the quick reply! I'll have the black one then\u00a0😍", time: '1:13 AM' },
    ],
  },
  {
    id: 'support',
    title: 'Customer Support',
    look: 'glasses',
    chat: [
      { from: 'customer', name: 'Ben', text: 'Hi, are you open on Sunday?', time: '1:12 AM' },
      { from: 'ai', name: 'Adam', look: 'glasses', text: 'Hi Ben! Yes, we open from 10 AM to 6 PM on Sunday\u00a0😊 Would you like our address?', time: '1:12 AM', reaction: '❤️' },
      { from: 'customer', name: 'Ben', text: "Yes please! Didn't expect a reply this late, thank you so much\u00a0🙏", time: '1:13 AM' },
    ],
  },
  {
    id: 'receptionist',
    title: 'Receptionist',
    look: 'bun',
    chat: [
      { from: 'customer', name: 'Sara', text: 'Hello, can someone help me?', time: '1:12 AM' },
      { from: 'ai', name: 'Nina', look: 'bun', text: 'Hi Sara! Of course\u00a0😊 Is this about a new order or one you already have?', time: '1:12 AM', reaction: '❤️' },
      { from: 'customer', name: 'Sara', text: "A new order, please! That was fast, you're so helpful\u00a0🥰", time: '1:13 AM' },
    ],
  },
  {
    id: 'scratch',
    title: 'Start from scratch',
    chat: [
      { from: 'customer', name: 'Leo', text: 'Hi, is anyone there?', time: '1:12 AM' },
      { from: 'ai', name: 'Maya', text: "Hi Leo! Yes, I'm here\u00a0😊 How can I help you today?", time: '1:12 AM', reaction: '❤️' },
      { from: 'customer', name: 'Leo', text: 'Wow, that was fast! I have a question about my order\u00a0😄', time: '1:13 AM' },
    ],
  },
]
