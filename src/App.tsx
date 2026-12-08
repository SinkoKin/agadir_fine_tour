import { useCallback, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Intro } from './components/Intro'
import { Activities } from './components/Activities'
import { Featured } from './components/Featured'
import { Region } from './components/Region'
import { Why } from './components/Why'
import { Gallery } from './components/Gallery'
import { BookingSteps } from './components/BookingSteps'
import { BookingForm } from './components/BookingForm'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { FloatingWhatsApp } from './components/FloatingWhatsApp'
import { activities, type Activity } from './data/activities'
import { useSmoothScroll } from './lib/scroll'
import { useSiteMotion } from './lib/useSiteMotion'

interface Preselection {
  slug: string | null
  token: number
}

export default function App() {
  useSmoothScroll()
  useSiteMotion()

  const [preselection, setPreselection] = useState<Preselection>({
    slug: null,
    token: 0,
  })

  const bookActivity = useCallback((activity: Activity) => {
    setPreselection((current) => ({
      slug: activity.slug,
      token: current.token + 1,
    }))
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />

      <main id="main" tabIndex={-1}>
        <Hero />
        <Intro />
        <Activities onBook={bookActivity} />
        <Featured onBook={bookActivity} activities={activities} />
        <Region onBook={bookActivity} activities={activities} />
        <Why />
        <Gallery />
        <BookingSteps />
        <BookingForm
          preselectedSlug={preselection.slug}
          selectionToken={preselection.token}
        />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
      <FloatingWhatsApp />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
