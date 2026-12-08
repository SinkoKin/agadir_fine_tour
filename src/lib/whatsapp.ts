import { site } from '../data/site'
import type { Activity } from '../data/activities'

export function waLink(message?: string): string {
  const base = `https://wa.me/${site.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export interface BookingRequest {
  activityName: string
  activityPriceLabel: string
  date: string
  time: string
  adults: number
  children: number
  name: string
  hotel: string
  message: string
}

export function formatDate(value: string): string {
  if (!value) return '—'
  const date = new Date(`${value}T12:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function buildBookingMessage(request: BookingRequest): string {
  const lines = [
    'Hello Agadir Fine Tour,',
    '',
    "I'd like to request a booking.",
    '',
    `Activity: ${request.activityName} (${request.activityPriceLabel.toLowerCase()})`,
    `Date: ${formatDate(request.date)}`,
    `Preferred time: ${request.time || 'Flexible'}`,
    `Adults: ${request.adults}`,
    `Children: ${request.children}`,
    `Name: ${request.name}`,
    `Hotel / pick-up place: ${request.hotel}`,
  ]

  if (request.message.trim()) {
    lines.push(`Message: ${request.message.trim()}`)
  }

  lines.push('', 'Please confirm availability and the meeting details. Thank you.')
  return lines.join('\n')
}

export function buildActivityMessage(activity: Activity): string {
  return `Hello Agadir Fine Tour, I'd like to ask about ${activity.name} (${activity.priceLabel.toLowerCase()}). Could you tell me about availability and details?`
}
