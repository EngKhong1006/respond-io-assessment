import type { ReactNode } from 'react'

/* Small icons for the page around the Inbox, drawn to look close to the ones respond.io uses. */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
}

export const InboxFilled = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6 6h3.2v1.2L7.7 7.9a1 1 0 0 0-.4 1.6l4 4a1 1 0 0 0 1.4 0l4-4a1 1 0 0 0-.4-1.6l-1.5-.7V6H18a4 4 0 0 1 4 4v1.5h-4.6c-1 0-1.5.6-2 1.4C14.7 14 13.7 15 12 15s-2.7-1-3.4-2.1c-.5-.8-1-1.4-2-1.4H2V10a4 4 0 0 1 4-4z" />
    <path d="M11 2.5a1 1 0 0 1 2 0V8h1.6L12 10.6 9.4 8H11z" />
    <path d="M2 13.3h4.5c.8 2 2.8 3.5 5.5 3.5s4.7-1.5 5.5-3.5H22V17a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" />
  </svg>
)
export const Panels = () => (
  <Icon><rect x="3" y="3" width="7.5" height="18" rx="2" /><rect x="14" y="3" width="7" height="10" rx="2" /><rect x="14" y="16.5" width="7" height="4.5" rx="2" /></Icon>
)
export const ContactCard = () => (
  <Icon><rect x="2.5" y="2.5" width="19" height="19" rx="5" /><circle cx="12" cy="10" r="3.3" /><path d="M6.5 18.5c1-2.7 3-4 5.5-4s4.5 1.3 5.5 4" /></Icon>
)
export const Mine = () => (
  <Icon><path d="M6 2.5h12a3 3 0 0 1 3 3V15a3 3 0 0 1-3 3h-3l-3 3.5L9 18H6a3 3 0 0 1-3-3V5.5a3 3 0 0 1 3-3z" /><circle cx="12" cy="8" r="2.3" /><path d="M8 14.5c.7-1.8 2-2.7 4-2.7s3.3.9 4 2.7" /></Icon>
)
export const People = () => (
  <Icon><circle cx="6" cy="5.5" r="2.5" /><circle cx="18" cy="5.5" r="2.5" /><circle cx="12" cy="13.5" r="2.5" /><path d="M2 12c.5-1.7 1.8-2.5 4-2.5M22 12c-.5-1.7-1.8-2.5-4-2.5M7 21c.6-1.9 2.3-2.8 5-2.8s4.4.9 5 2.8z" /></Icon>
)
export const SmileSparkle = () => (
  <Icon><path d="M14 3H7.5A4.5 4.5 0 0 0 3 7.5v9A4.5 4.5 0 0 0 7.5 21h9a4.5 4.5 0 0 0 4.5-4.5V11" /><path d="M8 10v1M15 10v1M8 15c2 2 5.5 2 7.5 0" /><path d="M19 2l.8 2.2L22 5l-2.2.8L19 8l-.8-2.2L16 5l2.2-.8z" fill="currentColor" /></Icon>
)
export const Speaker = () => (
  <Icon><path d="M3 10h4l7-4v12l-7-4H3zM6 14.5V18h3v-3M18 8l3-1.5M18 12h3.5M18 16l3 1.5" /></Icon>
)
export const Reports = () => (
  <Icon><rect x="2.5" y="2.5" width="19" height="19" rx="5" /><rect x="6.5" y="12" width="2.5" height="5" rx="1.2" /><rect x="10.8" y="9.5" width="2.5" height="7.5" rx="1.2" /><rect x="15" y="7" width="2.5" height="10" rx="1.2" /></Icon>
)
export const Help = () => (
  <Icon><path d="M7 3h10a4 4 0 0 1 4 4v6.5a4 4 0 0 1-4 4h-4L9 21v-3.5H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z" /><path d="M10.2 8.5a1.9 1.9 0 1 1 2.6 1.8c-.6.2-.8.6-.8 1.2M12 13.7v.1" /></Icon>
)
export const Collapse = () => (
  <Icon><rect x="2.5" y="2.5" width="19" height="19" rx="4" /><path d="M8 2.5v19M15.5 9l-3 3 3 3" /></Icon>
)
export const Ticks = () => (
  <Icon><path d="M2 12l5 6L17 6M12 16l2 2L22 7" strokeWidth="2.750" /></Icon>
)
