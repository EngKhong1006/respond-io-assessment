import { useState } from 'react'
import { Plus } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentPicture, ChoiceGroup } from '../components'

const meta = {
  title: 'Components/Choice group',
  component: ChoiceGroup,
  args: {
    label: 'AI Agent',
    name: 'agent',
    value: 'sales',
    options: [
      { value: 'sales', label: 'Sales Person', picture: <AgentPicture look="headset" /> },
      { value: 'support', label: 'Customer Support', picture: <AgentPicture look="glasses" /> },
      { value: 'receptionist', label: 'Receptionist', picture: <AgentPicture look="bun" /> },
      { value: 'scratch', label: 'Start from scratch', picture: <Plus /> },
    ],
    onChange: () => {},
  },
  render: function Render(args) {
    const [value, setValue] = useState(args.value)
    return <ChoiceGroup {...args} value={value} onChange={setValue} />
  },
} satisfies Meta<typeof ChoiceGroup>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Hover: Story = { args: { name: 'hover' }, parameters: { pseudo: { hover: true } } }
export const Focus: Story = { args: { name: 'focus' }, parameters: { pseudo: { focusVisible: true } } }
export const Disabled: Story = { args: { name: 'disabled', disabled: true } }
export const WordsOnly: Story = {
  args: { name: 'words', label: 'When to reply', value: 'always', options: [{ value: 'always', label: 'All day' }, { value: 'away', label: 'When I am away' }] },
}
