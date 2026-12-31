import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { AgentPicture, RadioGroup, type RadioGroupProps } from '../components'
import { Variants } from './helpers'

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
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((day) => ({ value: day, label: day }))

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

export const Default: Story = {}
export const AllVariants: Story = {
  render: () => (
    <Variants
      items={[
        ['Default, first one picked', <Example label="Default" name="default" value="sales" options={agents} />],
        ['Hover', <div data-state="Hover"><Example label="Hover" name="hover" value="sales" options={agents} /></div>],
        ['Focus', <div data-state="Focus"><Example label="Focus" name="focus" value="sales" options={agents} /></div>],
        ['Disabled', <Example label="Disabled" name="disabled" value="sales" options={agents} disabled />],
        ['Some turned off', <Example label="Some turned off" name="some" value="Monday" options={days.map((day, index) => ({ ...day, disabled: index > 3 }))} />],
        ['Words only', <Example label="Words only" name="words" value="always" options={[{ value: 'always', label: 'All day' }, { value: 'away', label: 'When I am away' }]} />],
        ['3 in a row, on a wide screen', <Example label="3 in a row" name="three" value="Monday" options={days} columns={3} />],
      ]}
    />
  ),
  parameters: {
    pseudo: {
      hover: ['[data-state="Hover"] .radio-group__option:nth-of-type(2)'],
      focusVisible: ['[data-state="Focus"] .radio-group__option:first-of-type .radio-group__input'],
    },
  },
}
