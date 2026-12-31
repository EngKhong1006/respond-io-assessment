import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Card, Drawer } from '../components'
import { Placeholder, Screen } from './helpers'

/* The grey blocks show where your content goes. */
const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  args: { label: 'Example drawer', onClose: () => {}, children: null },
  argTypes: { children: { control: false } },
  render: function Render(args) {
    const [open, setOpen] = useState(true)
    const close = () => setOpen(false)
    return (
      <>
        <Button variant="secondary" onClick={() => setOpen(true)}>Open Drawer</Button>
        {open && (
          <Drawer {...args} onClose={close}>
            <Card
              inDrawer
              title="Title"
              actions={<><Placeholder>Button</Placeholder><Placeholder>Button</Placeholder></>}
              side={<Placeholder tall>Image</Placeholder>}
            />
          </Drawer>
        )}
      </>
    )
  },
} satisfies Meta<typeof Drawer>
export default meta

type Story = StoryObj<typeof meta>

/** The example under "Try it". It gets its own frame, so the open drawer does not cover the page. */
export const TryIt: Story = { tags: ['!dev'], parameters: { docs: { story: { inline: false, height: '640px' } } } }
export const AllVariants: Story = {
  tags: ['!dev'],
  render: () => (
    <div className="screens" role="region" aria-label="Desktop and mobile" tabIndex={0}>
      <Screen name="Desktop, from the right" story="components-drawer--try-it" width={1024} />
      <Screen name="Mobile, from the bottom" story="components-drawer--try-it" width={375} />
    </div>
  ),
}
