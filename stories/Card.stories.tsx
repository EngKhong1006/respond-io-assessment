import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentPicture, Button, Card, ChoiceGroup, MessagePreview } from '../components'

const meta = {
  title: 'Components/Card',
  component: Card,
  args: {
    title: "Worry-free replies, even when you're away",
    actions: <><Button variant="quiet">Set Up Later</Button><Button>Set Up Now</Button></>,
    side: (
      <MessagePreview
        label="Example chat"
        note="1:12 AM · You are asleep"
        messages={[
          { from: 'customer', name: 'Aina', text: 'Hi! Do you have this in size M?', time: '1:12 AM' },
          { from: 'ai', name: 'Maya', text: 'Hi Aina! Yes, we still have it in M 😊 Would you like black or white?', time: '1:12 AM' },
        ]}
      />
    ),
  },
} satisfies Meta<typeof Card>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithChoices: Story = {
  args: {
    children: (
      <ChoiceGroup
        label="AI Agent"
        name="agent"
        value="sales"
        onChange={() => {}}
        options={[
          { value: 'sales', label: 'Sales Person', picture: <AgentPicture look="headset" /> },
          { value: 'support', label: 'Customer Support', picture: <AgentPicture look="glasses" /> },
        ]}
      />
    ),
  },
}
