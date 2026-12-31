import { Bell, BookOpen, CircleAlert, Network, Search, Settings } from 'lucide-react'
import { ContactCard, Help, InboxFilled, Panels, Reports, SmileSparkle, Speaker, Ticks } from './icons'
import './PageFrame.css'

/* The parts that every respond.io page has. They are only a backdrop, so nothing here is clickable. */
interface FrameProps {
  /** The page that is lit up in the menu. */
  page: 'inbox' | 'settings'
}
const rail = [Panels, InboxFilled, ContactCard, SmileSparkle, Speaker, Network, Reports, Settings]
const phoneMenu = [BookOpen, Panels, InboxFilled, ContactCard, Reports, Bell, Settings]
const isOn = (Icon: unknown, page: FrameProps['page']) => Icon === (page === 'inbox' ? InboxFilled : Settings)

/** The narrow menu on the left and the trial message on top. A phone does not show them. */
export function Rail({ page }: FrameProps) {
  return (
    <>
      <div className="shell__rail" aria-hidden="true">
        <span className="shell__workspace">M</span>
        <span className="shell__rail-item shell__rail-item--guide"><BookOpen /></span>
        {rail.map((Icon, index) => (
          <span key={index} className={`shell__rail-item${isOn(Icon, page) ? ' shell__rail-item--active' : ''}`}><Icon /></span>
        ))}
        <span className="shell__rail-item shell__rail-item--first-below"><Search /></span>
        <span className="shell__rail-item"><Help /></span>
        <span className="shell__rail-item"><Bell /></span>
        <span className="shell__me">M</span>
        <span className="shell__rail-item shell__rail-item--logo"><Ticks /></span>
      </div>

      <div className="shell__banner" aria-hidden="true">
        <CircleAlert />
        <p className="shell__banner-text">Your Growth Plan trial ends in 7 days on Jan 05, 2027. Upgrade now to avoid service disruption!</p>
        <span className="shell__banner-button">Onboarding checklist</span>
        <span className="shell__banner-button shell__banner-button--main">Upgrade now</span>
      </div>
    </>
  )
}

/** The menu at the bottom of a phone. */
export function PhoneMenu({ page }: FrameProps) {
  return (
    <div className="shell__tabbar" aria-hidden="true">
      {phoneMenu.map((Icon, index) => <span key={index} className={isOn(Icon, page) ? 'shell__tab-on' : undefined}><Icon /></span>)}
    </div>
  )
}
