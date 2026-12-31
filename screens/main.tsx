import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '../tokens/tokens.css'
import '../tokens/base.css'
import { App } from './App'
import { WidgetsScreen } from './second-screen/WidgetsScreen'

const isWidgets = () => window.location.hash === '#widgets'
const openInbox = () => { window.location.hash = '' }

/* The address picks the screen: #widgets opens Widgets, anything else opens the Inbox. */
function Prototype() {
  const [onWidgets, setOnWidgets] = useState(isWidgets)
  const cameFromWidgets = useRef(false)

  useEffect(() => {
    const update = () => setOnWidgets(isWidgets())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  /* After going back, the keyboard starts at the Inbox title. */
  useEffect(() => {
    if (!onWidgets && cameFromWidgets.current) document.querySelector('h1')?.focus()
    cameFromWidgets.current = onWidgets
  }, [onWidgets])

  return onWidgets ? <WidgetsScreen onDone={openInbox} /> : <App />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Prototype />
  </StrictMode>,
)
