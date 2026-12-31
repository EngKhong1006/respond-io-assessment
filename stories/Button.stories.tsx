import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../components'

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Set Up Now' },
} satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: 'secondary', children: 'Choose Again' } }
export const Quiet: Story = { args: { variant: 'quiet', children: 'Set Up Later' } }
export const Hover: Story = { parameters: { pseudo: { hover: true } } }
export const Focus: Story = { parameters: { pseudo: { focusVisible: true } } }
export const Loading: Story = { args: { loading: true } }
export const Disabled: Story = { args: { disabled: true } }
export const FullWidth: Story = { args: { fullWidth: true } }
