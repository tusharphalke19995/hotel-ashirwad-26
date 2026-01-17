'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import {
  Wifi,
  UtensilsCrossed,
  Car,
  Coffee,
  Shield,
  Sparkles,
  Droplet,
  Baby,
  PartyPopper,
} from 'lucide-react'

const amenities = [
  { icon: Wifi, name: 'Free WiFi', description: 'High-speed internet access', color: 'from-blue-500 to-cyan-500' },
  {
    icon: UtensilsCrossed,
    name: 'Fine Dining',
    description: 'Award-winning restaurants',
    color: 'from-red-500 to-orange-500',
  },
  { icon: Car, name: 'Valet Parking', description: 'Complimentary service', color: 'from-green-500 to-emerald-500' },
  { icon: Coffee, name: 'Coffee', description: 'Premium coffee service', color: 'from-amber-500 to-yellow-500' },
  { icon: Droplet, name: 'Bath', description: 'Luxury bath facilities', color: 'from-teal-500 to-blue-500' },
  { icon: Baby, name: 'Kids Play Area', description: 'Safe and fun play space', color: 'from-pink-500 to-rose-500' },
  { icon: PartyPopper, name: 'Party Hall', description: 'Perfect for celebrations', color: 'from-purple-500 to-indigo-500' },
  { icon: Shield, name: 'Security', description: '24/7 surveillance', color: 'from-gray-500 to-slate-500' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.8,
    rotateY: -15,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateY: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
      duration: 0.6,
    },
  },
}

export function Amenities() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-background via-muted/10 to-background relative overflow-hidden"
      id="amenities"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 via-transparent to-gold-500/5 pointer-events-none" />
      <motion.div
        className="absolute top-20 right-10 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
          x: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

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
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent"
          >
            Premium Amenities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg text-foreground/70 max-w-2xl mx-auto"
          >
            Everything you need for a perfect stay, all in one place.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon
            const isHovered = hoveredIndex === index
            
            return (
              <motion.div
                key={amenity.name}
                variants={cardVariants}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative group"
              >
                {/* Glowing Background Effect */}
                <motion.div
                  className={`absolute -inset-0.5 bg-gradient-to-r ${amenity.color} rounded-3xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
                  animate={{
                    opacity: isHovered ? 0.3 : 0,
                    scale: isHovered ? 1.05 : 1,
                  }}
                />
                
                <motion.div
                  whileHover={{
                    y: -10,
                    scale: 1.03,
                    rotateY: 5,
                    transition: { duration: 0.3 },
                  }}
                  className="relative bg-card p-6 rounded-3xl border-2 border-border shadow-lg hover:shadow-2xl transition-all duration-300 text-center overflow-hidden"
                  style={{
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Shimmer Effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                    animate={{
                      x: isHovered ? ['-100%', '100%'] : '-100%',
                    }}
                    transition={{
                      duration: 1.5,
                      ease: 'easeInOut',
                    }}
                  />

                  {/* Icon Container with Multiple Animations */}
                  <motion.div
                    className="relative inline-flex items-center justify-center mb-4"
                    animate={{
                      scale: isHovered ? [1, 1.15, 1.1] : 1,
                    }}
                    transition={{
                      duration: 0.5,
                      ease: 'easeOut',
                    }}
                  >
                    {/* Pulsing Ring */}
                    {isHovered && (
                      <>
                        <motion.div
                          className={`absolute inset-0 bg-gradient-to-br ${amenity.color} rounded-full`}
                          animate={{
                            scale: [1, 1.5, 1],
                            opacity: [0.5, 0, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeOut',
                          }}
                        />
                        <motion.div
                          className={`absolute inset-0 bg-gradient-to-br ${amenity.color} rounded-full`}
                          animate={{
                            scale: [1, 1.8, 1],
                            opacity: [0.3, 0, 0.3],
                          }}
                          transition={{
                            duration: 2,
                            delay: 0.3,
                            repeat: Infinity,
                            ease: 'easeOut',
                          }}
                        />
                      </>
                    )}
                    
                    <motion.div
                      className={`relative w-20 h-20 bg-gradient-to-br ${amenity.color} rounded-2xl flex items-center justify-center shadow-xl`}
                      animate={{
                        rotate: isHovered ? [0, -5, 5, -5, 0] : 0,
                        boxShadow: isHovered
                          ? [
                              '0 10px 30px rgba(0,0,0,0.2)',
                              '0 20px 40px rgba(245, 158, 11, 0.4)',
                              '0 10px 30px rgba(0,0,0,0.2)',
                            ]
                          : '0 10px 30px rgba(0,0,0,0.2)',
                      }}
                      transition={{
                        rotate: { duration: 0.6 },
                        boxShadow: { duration: 0.3 },
                      }}
                    >
                      <motion.div
                        animate={{
                          scale: isHovered ? [1, 1.2, 1] : 1,
                          rotate: isHovered ? [0, 360] : 0,
                        }}
                        transition={{
                          scale: { duration: 0.5 },
                          rotate: { duration: 0.8, ease: 'easeInOut' },
                        }}
                      >
                        <Icon className="h-10 w-10 text-white" />
                      </motion.div>
                    </motion.div>
                  </motion.div>

                  {/* Title with Animation */}
                  <motion.h3
                    className="text-xl font-bold mb-2"
                    animate={{
                      color: isHovered ? '#f59e0b' : undefined,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {amenity.name}
                  </motion.h3>

                  {/* Description with Fade Animation */}
                  <motion.p
                    className="text-sm text-foreground/70"
                    animate={{
                      opacity: isHovered ? 1 : 0.7,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {amenity.description}
                  </motion.p>

                  {/* Animated Border */}
                  <motion.div
                    className="absolute inset-0 border-2 border-gold-500/0 rounded-3xl pointer-events-none"
                    animate={{
                      borderColor: isHovered
                        ? ['rgba(245, 158, 11, 0)', 'rgba(245, 158, 11, 0.5)', 'rgba(245, 158, 11, 0)']
                        : 'rgba(245, 158, 11, 0)',
                    }}
                    transition={{
                      duration: 2,
                      repeat: isHovered ? Infinity : 0,
                      ease: 'easeInOut',
                    }}
                  />
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

