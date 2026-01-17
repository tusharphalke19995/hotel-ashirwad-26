'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Award, Users, Calendar } from 'lucide-react'

const stats = [
  { icon: Award, value: '5-Star', label: 'Rating' },
  { icon: Users, value: '10K+', label: 'Happy Guests' },
  { icon: Calendar, value: '25+', label: 'Years Experience' },
]

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-background"
      id="about"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About Our Hotel
          </h2>
          <p className="text-lg text-foreground/70 leading-relaxed">
            Nestled in the heart of the city, our luxury hotel offers an
            unparalleled experience of comfort and elegance. With over 25 years
            of excellence, we have been serving guests with world-class
            amenities and exceptional service.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="text-center p-8 rounded-2xl bg-card border border-border shadow-lg hover:shadow-xl transition-shadow"
            >
              <stat.icon className="h-12 w-12 mx-auto mb-4 text-gold-600" />
              <div className="text-4xl font-bold mb-2 text-gold-600">
                {stat.value}
              </div>
              <div className="text-foreground/70">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl order-2 md:order-1">
            <motion.img
              src="/slider/aboutus.jpg"
              alt="Hotel interior"
              className="w-full h-[300px] sm:h-[350px] md:h-[400px] object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="order-1 md:order-2">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
              A Legacy of Excellence
            </h3>
            <p className="text-sm sm:text-base text-foreground/70 mb-3 sm:mb-4 leading-relaxed">
              Our hotel combines timeless elegance with modern luxury. Each room
              is meticulously designed to provide the ultimate comfort and
              relaxation experience.
            </p>
            <p className="text-sm sm:text-base text-foreground/70 mb-4 sm:mb-6 leading-relaxed">
              From our award-winning spa to our world-class restaurants, every
              aspect of your stay is crafted to perfection. We pride ourselves
              on creating unforgettable memories for our guests.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gold-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl transition-shadow w-full sm:w-auto"
            >
              Learn More
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

