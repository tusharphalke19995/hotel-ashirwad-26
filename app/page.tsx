import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Rooms } from '@/components/rooms'
import { Amenities } from '@/components/amenities'
// import { SpecialOffers } from '@/components/special-offers'
// import { Dining } from '@/components/dining'
// import { Events } from '@/components/events'
import { Gallery } from '@/components/gallery'
import { VideoSection } from '@/components/video-section'
import { Testimonials } from '@/components/testimonials'
import { LocationDirections } from '@/components/location-directions'
// import { FAQ } from '@/components/faq'
import { Blog } from '@/components/blog'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { CookieConsent } from '@/components/cookie-consent'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Rooms />
      <Amenities />
      {/* <SpecialOffers /> */}
      {/* <Dining /> */}
      {/* <Events /> */}
      <Gallery />
      <VideoSection />
      <Testimonials />
      <LocationDirections />
      {/* <FAQ /> */}
      {/* <Blog /> */}
      <Contact />
      <Footer />
      <CookieConsent />
    </main>
  )
}

