import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button, Card, Drawer, MessagePreview } from '../components'

const meta = {
  title: 'Components/Drawer',
  component: Drawer,
  args: { label: 'Meet your AI Agent', onClose: () => {}, children: null },
  /* Each story gets its own frame, so an open drawer does not cover the page. */
  parameters: { docs: { story: { inline: false, height: '640px' } } },
  render: function Render(args) {
    const [open, setOpen] = useState(true)
    const close = () => setOpen(false)
    return (
      <>
        <Button variant="secondary" onClick={() => setOpen(true)}>Meet Your AI Agent</Button>
        {open && (
          <Drawer {...args} onClose={close}>
            <Card
              inDrawer
              focusTitle
              title="Worry-free replies, even when you're away"
              actions={<><Button variant="quiet" onClick={close}>Set Up Later</Button><Button>Set Up Now</Button></>}
              side={
                <MessagePreview
                  label="Example chat"
                  note="1:12 AM · You are asleep"
                  messages={[
                    { from: 'customer', name: 'Aina', text: 'Hi! Do you have this in size M?', time: '1:12 AM' },
                    { from: 'ai', name: 'Maya', text: 'Hi Aina! Yes, we still have it in M\u00a0😊 Would you like black or white?', time: '1:12 AM' },
                    { from: 'customer', name: 'Aina', text: 'Great, thanks for the quick reply!', time: '1:13 AM' },
                  ]}
                />
              }
            />
          </Drawer>
        )}
      </>
    )
  },
} satisfies Meta<typeof Drawer>
export default meta

export const Open: StoryObj<typeof meta> = {}
