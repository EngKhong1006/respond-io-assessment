import type { Meta, StoryObj } from '@storybook/react-vite'
import { Preview, type Message } from '../components'
import website from '../screens/second-screen/images/preview-facebook.webp'

const question: Message = { from: 'customer', name: 'Aina', text: 'Hi! Do you have this in size M?', time: '1:12 AM' }
const reply: Message = { from: 'ai', name: 'Maya', text: 'Hi Aina! Yes, we still have it in M 😊 Would you like black or white?', time: '1:12 AM', reaction: '❤️' }
const thanks: Message = { from: 'customer', name: 'Aina', text: "Great, thanks for the quick reply! I'll have the black one then 😍", time: '1:13 AM' }

const meta = {
  title: 'Components/Preview',
  component: Preview,
  args: { label: 'Example chat with AI Agent', messages: [question, reply] },
} satisfies Meta<typeof Preview>
export default meta
type Story = StoryObj<typeof meta>

export const AIAgentReply: Story = { name: 'AI Agent reply' }
export const WithReaction: Story = { args: { messages: [question, reply, thanks] } }
export const CustomerOnly: Story = { args: { messages: [question] } }
export const Typing: Story = { args: { shown: 1, typing: true } }
export const WithNote: Story = { args: { note: '1:12 AM · You are asleep' } }
export const Picture: Story = { args: { label: 'A website with a chat button in the corner', messages: undefined, image: website } }
