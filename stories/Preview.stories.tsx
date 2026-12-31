import type { Meta, StoryObj } from '@storybook/react-vite'
import { Preview, type Message } from '../components'
import { SkeletonCard, Variants } from './helpers'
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

/** Only on the Docs page, to try the settings. It is not in the list on the left. */
export const TryIt: Story = { tags: ['!dev'] }
export const AllVariants: Story = {
  render: () => (
    <Variants
      items={[
        ['One card', <Preview label="One card"><SkeletonCard /></Preview>],
        ['A few cards', <Preview label="A few cards"><SkeletonCard /><SkeletonCard /><SkeletonCard /></Preview>],
        ['Chat', <Preview label="Chat" note="1:12 AM · You are asleep" messages={[question, reply, thanks]} />],
        ['Chat, typing', <Preview label="Chat, typing" note="1:12 AM · You are asleep" messages={[question, reply, thanks]} shown={1} typing />],
        ['Picture', <Preview label="A website with a chat button in the corner" image={website} />],
      ]}
    />
  ),
}
