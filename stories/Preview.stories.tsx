import type { Meta, StoryObj } from '@storybook/react-vite'
import { Preview, type Message } from '../components'
import { Variants } from './helpers'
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

export const Default: Story = {}
export const AllVariants: Story = {
  render: () => (
    <Variants
      items={[
        ['AI Agent reply', <Preview label="AI Agent reply" messages={[question, { ...reply, reaction: undefined }]} />],
        ['With a reaction', <Preview label="With a reaction" messages={[question, reply, thanks]} />],
        ['Customer only', <Preview label="Customer only" messages={[question]} />],
        ['Typing', <Preview label="Typing" messages={[question, reply]} shown={1} typing />],
        ['With a note', <Preview label="With a note" note="1:12 AM · You are asleep" messages={[question, reply]} />],
        ['Picture', <Preview label="A website with a chat button in the corner" image={website} />],
      ]}
    />
  ),
}
