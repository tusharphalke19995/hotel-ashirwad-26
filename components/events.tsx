'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, Users, MapPin, Sparkles, ArrowRight } from 'lucide-react'

const eventTypes = [
  {
    name: 'Weddings',
    capacity: 'Up to 500 guests',
    description: 'Create unforgettable memories with our elegant wedding venues and comprehensive wedding packages.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80',
    features: ['Bridal suite', 'Catering services', 'Decoration', 'Photography', 'Music & DJ'],
  },
  {
    name: 'Corporate Events',
    capacity: 'Up to 300 guests',
    description: 'Professional meeting spaces and conference facilities equipped with modern technology.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    features: ['AV equipment', 'WiFi', 'Catering', 'Breakout rooms', 'Business center'],
  },
  {
    name: 'Social Gatherings',
    capacity: 'Up to 200 guests',
    description: 'Perfect for birthdays, anniversaries, and other special celebrations.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80',
    features: ['Custom menus', 'Entertainment', 'Decoration', 'Photography', 'Special requests'],
  },
]

export function Events() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20"
      id="events"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full mb-6 shadow-lg"
          >
            <Calendar className="h-10 w-10 text-white" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Events & Weddings
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Host your special occasions in our elegant event spaces
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {eventTypes.map((event, index) => (
            <motion.div
              key={event.name}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6, type: 'spring' }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative bg-card rounded-3xl overflow-hidden shadow-xl border-2 border-border hover:border-gold-500/50 transition-all group"
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={event.image}
                  alt={event.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-gold-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    {event.name}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-white mb-2">
                    <Users className="h-4 w-4" />
                    <span className="text-sm font-semibold">{event.capacity}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-foreground/70 mb-6">{event.description}</p>

                <div className="mb-6">
                  <p className="text-sm font-semibold mb-3">What's Included:</p>
                  <ul className="space-y-2">
                    {event.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: index * 0.2 + idx * 0.1 }}
                        className="flex items-center gap-2 text-sm text-foreground/70"
                      >
                        <div className="w-1.5 h-1.5 bg-gold-600 rounded-full" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-gold-600 to-gold-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2 group/btn"
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  <span>Plan Your Event</span>
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 bg-gradient-to-r from-gold-600/10 to-gold-500/10 rounded-3xl p-8 md:p-12 text-center border-2 border-gold-500/20"
        >
          <h3 className="text-3xl font-bold mb-4">Ready to Plan Your Event?</h3>
          <p className="text-foreground/70 mb-6 max-w-2xl mx-auto">
            Contact our events team to discuss your requirements and get a customized quote
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-gold-600 to-gold-500 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow"
            onClick={() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Contact Events Team
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

