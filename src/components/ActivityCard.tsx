import type { CSSProperties } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { Activity } from '../data/activities'

interface ActivityCardProps {
  activity: Activity
  index: number
  onOpen: (activity: Activity) => void
  onBook: (activity: Activity) => void
}

export function ActivityCard({ activity, index, onOpen, onBook }: ActivityCardProps) {
  return (
    <article
      className="activity-card"
      style={{ '--i': index } as CSSProperties}
    >
      <img
        className="activity-card__image"
        src={activity.image}
        width="1200"
        height="1600"
        loading="lazy"
        decoding="async"
        alt={activity.alt}
        style={{ objectPosition: activity.imagePosition ?? 'center' }}
      />
      <div className="activity-card__shade" aria-hidden="true" />

      <div className="activity-card__top">
        <span className="activity-card__cat">
          <span className="activity-card__cat-dot" aria-hidden="true" />
          {activity.category}
        </span>
        <span className="activity-card__index">0{index + 1}</span>
      </div>

      <span className="activity-card__price">{activity.priceLabel}</span>

      <div className="activity-card__body">
        <h3 className="activity-card__title">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => onOpen(activity)}
          >
            {activity.name}
          </button>
        </h3>
        <p className="activity-card__tagline">{activity.tagline}</p>
        <div className="activity-card__actions">
          <button
            type="button"
            className="activity-card__details"
            aria-haspopup="dialog"
            onClick={() => onOpen(activity)}
          >
            Discover experience
            <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="activity-card__book"
            onClick={() => onBook(activity)}
            aria-label={`Book ${activity.name}`}
          >
            Book
          </button>
        </div>
      </div>
    </article>
  )
}
