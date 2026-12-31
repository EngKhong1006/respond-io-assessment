import type { ReactNode } from 'react'
import { Mail, MessageSquareMore, MessageSquareText, MessagesSquare, QrCode } from 'lucide-react'
import { FacebookLogo, InstagramLogo, LineLogo, TelegramLogo, TikTokLogo, ViberLogo, WhatsAppLogo } from './logos'
import facebook from './images/preview-facebook.webp'
import multichannel from './images/preview-multichannel.webp'
import qrCode from './images/preview-qr-code.webp'
import whatsApp from './images/preview-whatsapp.webp'

export interface Widget {
  value: string
  label: string
  picture: ReactNode
  /** What the user gets. A widget without an example cannot be picked yet. */
  example?: { image: string; label: string }
}

export const widgets: Widget[] = [
  { value: 'multichannel', label: 'Multichannel', picture: <MessagesSquare />, example: { image: multichannel, label: 'Your website with a chat button. Customers choose Facebook or WhatsApp.' } },
  { value: 'facebook', label: 'Facebook', picture: <FacebookLogo />, example: { image: facebook, label: 'Your website with a Facebook chat button. A customer asks: Do you have this in blue?' } },
  { value: 'qr-code', label: 'QR Code', picture: <QrCode />, example: { image: qrCode, label: 'A QR code with the words: Scan to chat with us.' } },
  { value: 'whatsapp', label: 'WhatsApp', picture: <WhatsAppLogo />, example: { image: whatsApp, label: 'Your website with a WhatsApp chat button. A customer asks: Do you have this in blue?' } },
  { value: 'instagram', label: 'Instagram', picture: <InstagramLogo /> },
  { value: 'tiktok', label: 'TikTok', picture: <TikTokLogo /> },
  { value: 'telegram', label: 'Telegram', picture: <TelegramLogo /> },
  { value: 'viber', label: 'Viber', picture: <ViberLogo /> },
  { value: 'line', label: 'LINE', picture: <LineLogo /> },
  { value: 'email', label: 'Email', picture: <Mail /> },
  { value: 'sms', label: 'SMS', picture: <MessageSquareText /> },
  { value: 'rcs', label: 'RCS', picture: <MessageSquareMore /> },
]
