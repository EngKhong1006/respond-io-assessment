import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Card, Drawer } from '../components'
import { Placeholder } from './helpers'

/* The grey blocks show where your content goes. */
const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  args: { label: 'Example drawer', onClose: () => {}, children: null },
  argTypes: { children: { control: false } },
  /* Each story gets its own frame, so an open drawer does not cover the page. */
  parameters: { docs: { story: { inline: false, height: '640px' } } },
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
              focusTitle
              title="Title"
              actions={<Placeholder>Buttons</Placeholder>}
              side={<Placeholder tall>Preview</Placeholder>}
            >
              <Placeholder>Choices</Placeholder>
            </Card>
          </Drawer>
        )}
      </>
    )
  },
} satisfies Meta<typeof Drawer>
export default meta

export const Open: StoryObj<typeof meta> = {}
