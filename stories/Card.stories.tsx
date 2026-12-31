import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from '../components'
import { Placeholder, Variants } from './helpers'

/* The grey blocks show where your content goes. */
const meta = {
  title: 'Components/Card',
  component: Card,
  args: {
    title: 'Title',
    children: <Placeholder>Choices</Placeholder>,
    actions: <Placeholder>Buttons</Placeholder>,
    side: <Placeholder tall>Preview</Placeholder>,
  },
  argTypes: { children: { control: false }, actions: { control: false }, side: { control: false } },
} satisfies Meta<typeof Card>
export default meta
type Story = StoryObj<typeof meta>

/** Only on the Docs page, to try the settings. It is not in the list on the left. */
export const TryIt: Story = { tags: ['!dev'] }
export const AllVariants: Story = {
  render: (args) => (
    <Variants
      wide
      items={[
        ['With choices', <Card {...args} />],
        ['Without choices', <Card {...args} children={undefined} />],
        ['In a drawer, for a phone', <div style={{ maxWidth: 375 }}><Card {...args} inDrawer /></div>],
      ]}
    />
  ),
}
