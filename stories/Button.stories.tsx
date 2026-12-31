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

const row = (variant: ButtonProps['variant'], words: string) => (state: string) => (
  <Button variant={variant} loading={state === 'Loading'} disabled={state === 'Disabled'}>{words}</Button>
)

export const Default: Story = {}
export const AllVariants: Story = {
  render: () => (
    <>
      <VariantTable
        label="Types and states"
        states={['Default', 'Hover', 'Focus', 'Loading', 'Disabled']}
        rows={[
          ['Primary', row('primary', 'Set Up Now')],
          ['Secondary', row('secondary', 'Choose Again')],
          ['Quiet', row('quiet', 'Set Up Later')],
        ]}
      />
      <VariantTable label="Full width" states={['Full width, for a phone']} rows={[['Primary', () => <div style={{ width: 320 }}><Button fullWidth>Set Up Now</Button></div>]]} />
    </>
  ),
  parameters: { pseudo: { hover: ['[data-state="Hover"] .button'], focusVisible: ['[data-state="Focus"] .button'] } },
}
