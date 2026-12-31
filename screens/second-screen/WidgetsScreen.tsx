import { useEffect, useState } from 'react'
import { Button, Preview, RadioGroup } from '../../components'
import { WidgetsShell } from '../respond-io-page/WidgetsShell'
import { widgets } from './widgets'

/* Pick a widget, see how it looks, then create it. Customers can then send the first message. */
export function WidgetsScreen({ onDone }: { onDone: () => void }) {
  const [picked, setPicked] = useState('facebook')
  const [creating, setCreating] = useState(false)
  const example = widgets.find(({ value }) => value === picked)?.example

  /* The prototype only waits. The back arrow still works, and it stops the wait. */
  useEffect(() => {
    if (!creating) return
    const timer = setTimeout(onDone, 1000)
    return () => clearTimeout(timer)
  }, [creating, onDone])

  return (
    <WidgetsShell
      onBack={onDone}
      preview={example && <Preview {...example} />}
      action={<Button loading={creating} onClick={() => setCreating(true)}>Create Widget</Button>}
    >
      <RadioGroup
        label="Widget"
        name="widget"
        columns={3}
        options={widgets.map(({ value, label, picture, example }) => ({ value, label, picture, disabled: !example }))}
        value={picked}
        disabled={creating}
        onChange={setPicked}
      />
    </WidgetsShell>
  )
}
