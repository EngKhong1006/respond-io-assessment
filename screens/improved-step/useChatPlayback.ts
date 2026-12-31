import { useEffect, useState } from 'react'

/* When each part starts, in milliseconds. The last one is the happy reply. */
const TYPING_AT = 700
const REPLY_AT = 1700
const HAPPY_AT = 3200

/* Plays an example chat once, then stops. */
export function useChatPlayback() {
  const [shown, setShown] = useState(1)
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setTyping(true), TYPING_AT),
      window.setTimeout(() => { setTyping(false); setShown(2) }, REPLY_AT),
      window.setTimeout(() => setShown(3), HAPPY_AT),
    ]
    return () => timers.forEach(window.clearTimeout)
  }, [])

  return { shown, typing }
}
