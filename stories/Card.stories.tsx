import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card } from '../components'
import { Placeholder, Variants } from './helpers'

/* The grey blocks show where your content goes. */
const meta = {
  title: 'Components/Card',
  component: Card,
  args: {
    title: 'Title',
    children: <Placeholder>Content</Placeholder>,
    actions: <Placeholder>Buttons</Placeholder>,
    side: <Placeholder tall>Preview</Placeholder>,
  },
  argTypes: { children: { control: false }, actions: { control: false }, side: { control: false } },
} satisfies Meta<typeof Card>
export default meta
type Story = StoryObj<typeof meta>

/** The example under "Try it". */
export const TryIt: Story = { tags: ['!dev'] }
export const AllVariants: Story = {
  tags: ['!dev'],
  render: (args) => (
    <Variants
      wide
      items={[
        ['With content', <Card {...args} />],
        ['Without content', <Card {...args} children={undefined} />],
        ['In a drawer, for a phone', <div style={{ maxWidth: 375 }}><Card {...args} inDrawer /></div>],
      ]}
    />
  ),
}
