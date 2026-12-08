import { useState } from 'react'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import {
  activities,
  categories,
  type Activity,
  type ActivityCategory,
} from '../data/activities'
import { ActivityCard } from './ActivityCard'
import { ActivityModal } from './ActivityModal'
import { site } from '../data/site'
import { waLink } from '../lib/whatsapp'

interface ActivitiesProps {
  onBook: (activity: Activity) => void
}

export function Activities({ onBook }: ActivitiesProps) {
  const [filter, setFilter] = useState<'All' | ActivityCategory>('All')
  const [selected, setSelected] = useState<Activity | null>(null)

  const visible =
    filter === 'All'
      ? activities
      : activities.filter((activity) => activity.category === filter)

  return (
    <section
      className="section section--sand activities"
      id="experiences"
      aria-labelledby="activities-title"
    >
      <div className="container">
        <div className="section-head js-reveal">
          <span className="eyebrow">02 — Experiences</span>
          <span className="section-head__meta">08 ways into the region</span>
        </div>

        <div className="activities__head">
          <h2 className="display-xl js-reveal" id="activities-title">
            Choose your
            <br />
            <em>adventure.</em>
          </h2>
          <div className="activities__intro js-reveal">
            <p>
              Eight ways to spend a day around Agadir — from slow camel rides to
              the spray of the Atlantic. Clear starting prices, real photographs,
              and a direct line to the team.
            </p>
            <span className="small-note">
              Prices are starting prices published by Agadir Fine Tour. Final
              details are confirmed on WhatsApp.
            </span>
          </div>
        </div>

        <div
          className="activities__filters js-reveal"
          role="group"
          aria-label="Filter experiences by category"
        >
          {categories.map((category) => {
            const count =
              category === 'All'
                ? activities.length
                : activities.filter((activity) => activity.category === category).length

            return (
              <button
                key={category}
                type="button"
                className={`filter ${filter === category ? 'is-active' : ''}`}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                <span>{category}</span>
                <span className="filter__count">
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </div>

        <div className="activity-grid" key={filter} data-filtered={filter !== 'All'}>
          {visible.map((activity) => (
            <ActivityCard
              key={activity.slug}
              activity={activity}
              index={activities.indexOf(activity)}
              onOpen={setSelected}
              onBook={onBook}
            />
          ))}
        </div>

        <div className="activities__foot js-reveal">
          <p>
            Not sure which one fits your day? Tell us how you like to travel and
            we'll point you in the right direction.
          </p>
          <a
            className="text-link"
            href={waLink(`Hello Agadir Fine Tour, I'd like help choosing an experience.`)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={17} strokeWidth={1.7} aria-hidden="true" />
            Ask on WhatsApp
            <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>

      {selected && (
        <ActivityModal
          activity={selected}
          onClose={() => setSelected(null)}
          onBook={onBook}
        />
      )}
      <span className="sr-only" aria-live="polite">
        {filter === 'All'
          ? `Showing all ${activities.length} experiences.`
          : `Showing ${visible.length} ${filter.toLowerCase()} experiences.`}
      </span>
      <span className="sr-only">{site.name}</span>
    </section>
  )
}
