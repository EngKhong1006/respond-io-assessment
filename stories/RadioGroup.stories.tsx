import { useId, useState, type ReactNode } from 'react'
import { Plus } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentPicture, RadioGroup, type RadioGroupProps } from '../components'
import { VariantTable } from './helpers'

function Example(props: Omit<RadioGroupProps, 'onChange'>) {
  const [value, setValue] = useState(props.value)
  const name = props.name + useId() // the Docs page shows the same example twice
  return <RadioGroup {...props} name={name} value={value} onChange={setValue} />
}
const agents = [
  { value: 'sales', label: 'Sales Person', picture: <AgentPicture look="headset" /> },
  { value: 'support', label: 'Customer Support', picture: <AgentPicture look="glasses" /> },
  { value: 'receptionist', label: 'Receptionist', picture: <AgentPicture look="bun" /> },
  { value: 'scratch', label: 'Start from scratch', picture: <Plus /> },
]
/* One choice on its own, so each state is easy to see. */
const one = (label: string, picture?: ReactNode) => (state: string) => (
  <Example label={`${label}, ${state}`} name="one" value={state === 'Picked' ? label : ''} options={[{ value: label, label, picture }]} disabled={state === 'Disabled'} />
)

const meta = {
  title: 'Components/Radio group',
  component: RadioGroup,
  args: {
    label: 'AI Agent',
    name: 'agent',
    value: 'sales',
    options: agents,
    onChange: () => {},
  },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof RadioGroup>
export default meta
type Story = StoryObj<typeof meta>

/** Only on the Docs page, to try the settings. It is not in the list on the left. */
export const TryIt: Story = { tags: ['!dev'] }
export const AllVariants: Story = {
  render: () => (
    <VariantTable
      label="Types and states"
      states={['Default', 'Picked', 'Hover', 'Focus', 'Disabled']}
      rows={[
        ['Words only', one('All day')],
        ['With an avatar', one('Sales Person', <AgentPicture look="headset" />)],
        ['With an icon', one('From scratch', <Plus />)],
      ]}
    />
  ),
  parameters: { pseudo: { hover: ['[data-state="Hover"] .radio-group__option'], focusVisible: ['[data-state="Focus"] .radio-group__input'] } },
}
