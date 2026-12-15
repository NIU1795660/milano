import { About } from '@/components/about'
import { Booking } from '@/components/booking'
import { Hero } from '@/components/hero'
import { HoursLocation } from '@/components/hours-location'
import { Reviews } from '@/components/reviews'
import { Services } from '@/components/services'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <About />
        <Reviews />
        <Booking />
        <HoursLocation />
      </main>
      <SiteFooter />
    </>
  )
}
