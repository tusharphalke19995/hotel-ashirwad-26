'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Sparkles, Calendar, Users, Percent, ArrowRight } from 'lucide-react'

interface Offer {
  title: string
  description: string
  discount: string
  validUntil: string
  image: string
  features: string[]
  code?: string
}

const offers: Offer[] = [
  {
    title: 'Early Bird Special',
    description: 'Book 30 days in advance and save big on your stay',
    discount: '25% OFF',
    validUntil: '2024-12-31',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
    features: ['Free breakfast', 'Late check-out', 'Room upgrade'],
    code: 'EARLY25',
  },
  {
    title: 'Weekend Getaway',
    description: 'Perfect weekend escape with special rates',
    discount: '20% OFF',
    validUntil: '2024-12-31',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1974&q=80',
    features: ['Weekend stays only', 'Complimentary spa access', 'Dining credit'],
    code: 'WEEKEND20',
  },
  {
    title: 'Family Package',
    description: 'Special rates for families with children',
    discount: '30% OFF',
    validUntil: '2024-12-31',
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=2089&q=80',
    features: ['Extra bed included', 'Kids activities', 'Family-friendly amenities'],
    code: 'FAMILY30',
  },
]

export function SpecialOffers() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden"
      id="offers"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 via-transparent to-gold-500/5 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
            <Sparkles className="h-10 w-10 text-white" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
            Special Offers & Promotions
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Take advantage of our exclusive deals and packages
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.title}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6, type: 'spring' }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative bg-card rounded-3xl overflow-hidden shadow-xl border-2 border-border hover:border-gold-500/50 transition-all group"
            >
              {/* Discount Badge */}
              <div className="absolute top-6 right-6 z-20">
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: 'easeInOut',
                  }}
                  className="bg-gradient-to-br from-gold-600 to-gold-500 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
                >
                  <Percent className="h-5 w-5" />
                  <span className="font-bold text-lg">{offer.discount}</span>
                </motion.div>
              </div>

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
                <p className="text-foreground/70 mb-4">{offer.description}</p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {offer.features.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: index * 0.2 + idx * 0.1 }}
                      className="flex items-center gap-2 text-sm"
                    >
                      <div className="w-1.5 h-1.5 bg-gold-600 rounded-full" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>

                {/* Code & Valid Until */}
                <div className="flex items-center justify-between mb-4 p-3 bg-muted/50 rounded-lg">
                  {offer.code && (
                    <div>
                      <span className="text-xs text-foreground/60">Promo Code:</span>
                      <span className="ml-2 font-mono font-bold text-gold-600">{offer.code}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1 text-xs text-foreground/60">
                    <Calendar className="h-3 w-3" />
                    <span>Valid until {new Date(offer.validUntil).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-gold-600 to-gold-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2 group/btn"
                >
                  <span>Book Now</span>
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

