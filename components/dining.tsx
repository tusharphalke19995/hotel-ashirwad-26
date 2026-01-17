'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { UtensilsCrossed, Clock, MapPin, Star, ChefHat } from 'lucide-react'

const restaurants = [
  {
    name: 'The Golden Terrace',
    type: 'Fine Dining',
    cuisine: 'Multi-cuisine',
    hours: '7:00 AM - 11:00 PM',
    rating: 4.8,
    image: '/dining/dining1.jpeg',
    description: 'Experience exquisite dining with panoramic views and award-winning cuisine.',
    specialties: ['Continental', 'Indian', 'Chinese', 'Italian'],
  },
  {
    name: 'Sunrise Café',
    type: 'Casual Dining',
    cuisine: 'Breakfast & Light Meals',
    hours: '6:00 AM - 10:00 PM',
    rating: 4.6,
    image: '/dining/dining2.jpeg',
    description: 'Perfect spot for breakfast, brunch, and light meals throughout the day.',
    specialties: ['Breakfast', 'Sandwiches', 'Salads', 'Beverages'],
  },
  // {
  //   name: 'The Royal Bar',
  //   type: 'Bar & Lounge',
  //   cuisine: 'Cocktails & Snacks',
  //   hours: '5:00 PM - 1:00 AM',
  //   rating: 4.7,
  //   image: '/dining/dining3.jpeg',
  //   description: 'Relax and unwind with premium cocktails and curated selection of spirits.',
  //   specialties: ['Cocktails', 'Wine', 'Beer', 'Appetizers'],
  // },
]

export function Dining() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-background via-muted/10 to-background"
      id="dining"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center justify-center w-20 h-20 bg-gold-100 dark:bg-gold-900/30 rounded-full mb-6"
          >
            <UtensilsCrossed className="h-10 w-10 text-gold-600" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Dining & Restaurants
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Savor exceptional cuisine at our award-winning restaurants and bars
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {restaurants.map((restaurant, index) => (
            <motion.div
              key={restaurant.name}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6, type: 'spring' }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-card rounded-3xl overflow-hidden border-2 border-border shadow-xl hover:shadow-2xl transition-all group"
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-gold-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {restaurant.type}
                  </span>
                </div>
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg">
                  <Star className="h-4 w-4 text-gold-400 fill-gold-400" />
                  <span className="text-white text-sm font-semibold">{restaurant.rating}</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-1">{restaurant.name}</h3>
                  <p className="text-white/90 text-sm">{restaurant.cuisine}</p>
                </div>
              </div>

              <div className="p-6">
                <p className="text-foreground/70 mb-4">{restaurant.description}</p>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-foreground/70">
                    <Clock className="h-4 w-4 text-gold-600" />
                    <span>{restaurant.hours}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground/70">
                    <ChefHat className="h-4 w-4 text-gold-600" />
                    <span>{restaurant.cuisine}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-semibold mb-2">Specialties:</p>
                  <div className="flex flex-wrap gap-2">
                    {restaurant.specialties.map((specialty, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-muted px-2 py-1 rounded-full text-foreground/70"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-gold-600 to-gold-500 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow"
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  Reserve a Table
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

