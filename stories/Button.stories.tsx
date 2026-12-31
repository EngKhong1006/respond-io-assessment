import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, type ButtonProps } from '../components'
import { VariantTable } from './helpers'

const meta = {
  title: 'Components/Button',
  component: Button,
  args: { children: 'Set Up Now' },
} satisfies Meta<typeof Button>
export default meta
type Story = StoryObj<typeof meta>

const row = (variant: ButtonProps['variant']) => (state: string) => (
  <Button variant={variant} loading={state === 'Loading'} disabled={state === 'Disabled'}>Button</Button>
)

/** The example under "Try it". */
export const TryIt: Story = { tags: ['!dev'] }
export const AllVariants: Story = {
  tags: ['!dev'],
  render: () => (
    <VariantTable
      label="Types and states"
      states={['Default', 'Hover', 'Focus', 'Loading', 'Disabled']}
      rows={[
        ['Primary', row('primary')],
        ['Secondary', row('secondary')],
        ['Quiet', row('quiet')],
      ]}
    />
  ),
  parameters: { pseudo: { hover: ['[data-state="Hover"] .button'], focusVisible: ['[data-state="Focus"] .button'] } },
}
