import { useState } from 'react'
import { Plus } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentPicture, RadioGroup } from '../components'

const meta = {
  title: 'Components/Radio group',
  component: RadioGroup,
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
    return <RadioGroup {...args} value={value} onChange={setValue} />
  },
} satisfies Meta<typeof RadioGroup>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Hover: Story = { args: { name: 'hover' }, parameters: { pseudo: { hover: true } } }
export const Focus: Story = { args: { name: 'focus' }, parameters: { pseudo: { focusVisible: true } } }
export const Disabled: Story = { args: { name: 'disabled', disabled: true } }
export const SomeTurnedOff: Story = {
  args: {
    name: 'days', label: 'Day', value: 'mon',
    options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Public holidays'].map((day, index) => ({ value: day.slice(0, 3).toLowerCase(), label: day, disabled: index > 4 })),
  },
}
export const ThreeInARow: Story = {
  name: '3 in a row',
  args: {
    name: 'three', label: 'Day', value: 'mon', columns: 3,
    options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => ({ value: day.slice(0, 3).toLowerCase(), label: day })),
  },
  parameters: { layout: 'padded' },
}
export const WordsOnly: Story = {
  args: { name: 'words', label: 'When to reply', value: 'always', options: [{ value: 'always', label: 'All day' }, { value: 'away', label: 'When I am away' }] },
}
