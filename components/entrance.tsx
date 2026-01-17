'use client'

import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Building2, X, ChevronLeft, ChevronRight, Sparkles, ArrowRight, Zap } from 'lucide-react'

const entranceImages = [
  {
    src: '/Entrnce/rec.jpg',
    alt: 'Hotel Entrance',
    description: 'Grand welcome to luxury',
    size: 'large' as const,
  },
  {
    src: '/Entrnce/rec1.jpeg',
    alt: 'Grand Entrance Lobby',
    description: 'Elegant first impression',
    size: 'medium' as const,
  },
  {
    src: '/Entrnce/rec2.jpeg',
    alt: 'Elegant Entrance Design',
    description: 'Sophisticated architecture',
    size: 'small' as const,
  },
  {
    src: '/Entrnce/rec3.jpg',
    alt: 'Luxury Entrance Hall',
    description: 'Opulent interior design',
    size: 'medium' as const,
  },
  {
    src: '/Entrnce/rec4.jpg',
    alt: 'Welcoming Entrance',
    description: 'Warm hospitality awaits',
    size: 'large' as const,
  },
  {
    src: '/Entrnce/rec5.jpg',
    alt: 'Modern Entrance Space',
    description: 'Contemporary elegance',
    size: 'small' as const,
  },
]

export function Entrance() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHoverCapable, setIsHoverCapable] = useState(false)

  useEffect(() => {
    setIsHoverCapable(window.matchMedia('(hover: hover)').matches)
  }, [])

  useEffect(() => {
    if (selectedImage !== null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [selectedImage])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return
      if (e.key === 'Escape') {
        setSelectedImage(null)
      } else if (e.key === 'ArrowLeft') {
        handlePrevious()
      } else if (e.key === 'ArrowRight') {
        handleNext()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedImage])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % entranceImages.length)
    }
  }

  const handlePrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        selectedImage === 0 ? entranceImages.length - 1 : selectedImage - 1
      )
    }
  }

  const getSizeClasses = (size: string) => {
    switch (size) {
      case 'large':
        return 'md:col-span-2 md:row-span-2'
      case 'medium':
        return 'md:col-span-1 md:row-span-1'
      case 'small':
        return 'md:col-span-1 md:row-span-1'
      default:
        return ''
    }
  }

  const getHeightClasses = (size: string) => {
    switch (size) {
      case 'large':
        return 'h-[400px] md:h-[500px]'
      case 'medium':
        return 'h-[300px] md:h-[350px]'
      case 'small':
        return 'h-[250px] md:h-[300px]'
      default:
        return 'h-[300px]'
    }
  }

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-background via-muted/10 to-background relative overflow-hidden"
      id="entrance"
    >
      {/* Animated Background with Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 via-transparent to-gold-500/5" />
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gold-500/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'easeInOut',
            }}
          />
        ))}
        <motion.div
          className="absolute top-20 left-10 w-[500px] h-[500px] bg-gradient-radial from-gold-500/20 via-gold-500/5 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0.6, 0.3],
            x: [0, 150, 0],
            y: [0, 100, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-[400px] h-[400px] bg-gradient-radial from-gold-500/15 via-gold-500/5 to-transparent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, -120, 0],
            y: [0, -80, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Cursor follower glow */}
      {isHoverCapable && (
        <motion.div
          className="fixed w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none z-0"
          animate={{
            x: mousePosition.x - 192,
            y: mousePosition.y - 192,
          }}
          transition={{
            type: 'spring',
            stiffness: 50,
            damping: 20,
          }}
        />
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header with unique animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16 relative"
        >
          {/* Animated icon with multiple rings */}
          <div className="relative inline-block mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={isInView ? { scale: 1, rotate: 0 } : {}}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-gold-500 via-gold-600 to-gold-700 rounded-full shadow-2xl relative z-10"
            >
              <Building2 className="h-12 w-12 text-white z-10" />
              <motion.div
                className="absolute inset-0 bg-gold-500 rounded-full"
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.6, 0, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />
            </motion.div>
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute inset-0 border-2 border-gold-500/30 rounded-full"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={isInView ? {
                  scale: [1 + i * 0.3, 1.5 + i * 0.3, 1 + i * 0.3],
                  opacity: [0.3, 0, 0.3],
                } : {}}
                transition={{
                  duration: 2.5 + i * 0.5,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 30, clipPath: 'inset(0 100% 0 0)' }}
            animate={isInView ? {
              opacity: 1,
              y: 0,
              clipPath: 'inset(0 0% 0 0)',
            } : {}}
            transition={{ delay: 0.4, duration: 1.2, ease: 'easeOut' }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 relative"
          >
            <span className="bg-gradient-to-r from-foreground via-gold-600 to-foreground bg-clip-text text-transparent animate-gradient">
              Hotel Entrance
            </span>
            <motion.span
              className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r from-transparent via-gold-600 to-transparent"
              initial={{ width: 0 }}
              animate={isInView ? { width: '60%' } : {}}
              transition={{ delay: 0.8, duration: 1 }}
            />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto"
          >
            Experience the grandeur and elegance of our magnificent entrance
          </motion.p>
        </motion.div>

        {/* Unique Masonry/Asymmetric Grid Layout */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 auto-rows-[minmax(250px,auto)] gap-4 md:gap-6"
        >
          {entranceImages.map((image, index) => {
            const x = useMotionValue(0)
            const y = useMotionValue(0)
            const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [20, -20]), {
              stiffness: 300,
              damping: 30,
            })
            const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-20, 20]), {
              stiffness: 300,
              damping: 30,
            })

            const isHovered = hoveredIndex === index

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  scale: 0.5,
                  rotateX: index % 2 === 0 ? -90 : 90,
                  y: 200,
                }}
                animate={isInView ? {
                  opacity: 1,
                  scale: 1,
                  rotateX: 0,
                  y: 0,
                } : {}}
                transition={{
                  delay: index * 0.15,
                  duration: 0.8,
                  type: 'spring',
                  stiffness: 100,
                  damping: 15,
                }}
                onMouseMove={(e) => {
                  if (isHoverCapable) {
                    const rect = e.currentTarget.getBoundingClientRect()
                    const centerX = rect.left + rect.width / 2
                    const centerY = rect.top + rect.height / 2
                    x.set((e.clientX - centerX) / rect.width)
                    y.set((e.clientY - centerY) / rect.height)
                  }
                }}
                onMouseLeave={() => {
                  x.set(0)
                  y.set(0)
                  setHoveredIndex(null)
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                style={{
                  rotateX: isHoverCapable ? rotateX : 0,
                  rotateY: isHoverCapable ? rotateY : 0,
                  transformStyle: 'preserve-3d',
                }}
                whileHover={isHoverCapable ? {
                  y: -20,
                  scale: 1.05,
                  z: 50,
                  transition: { duration: 0.3 },
                } : {}}
                className={`relative overflow-hidden rounded-3xl shadow-2xl cursor-pointer group ${getSizeClasses(image.size)}`}
                onClick={() => setSelectedImage(index)}
              >
                {/* Animated border that follows mouse */}
                <motion.div
                  className="absolute inset-0 rounded-3xl pointer-events-none"
                  style={{
                    background: isHovered
                      ? `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(245, 158, 11, 0.3), transparent 40%)`
                      : 'transparent',
                  }}
                />

                {/* Glowing effect */}
                <motion.div
                  className="absolute -inset-1 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 rounded-3xl opacity-0 blur-xl"
                  animate={{
                    opacity: isHovered ? [0, 0.6, 0] : 0,
                    scale: isHovered ? [1, 1.1, 1] : 1,
                  }}
                  transition={{
                    duration: 2,
                    repeat: isHovered ? Infinity : 0,
                    ease: 'easeInOut',
                  }}
                />

                <motion.div className={`relative ${getHeightClasses(image.size)} overflow-hidden`}>
                  <motion.img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.2 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                  />

                  {/* Dynamic gradient overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent"
                    animate={{
                      opacity: isHovered ? 0.9 : 0.7,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Animated particles on hover */}
                  {isHovered && (
                    <>
                      {[...Array(8)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 bg-gold-400 rounded-full"
                          style={{
                            left: `${20 + i * 10}%`,
                            top: `${20 + (i % 3) * 20}%`,
                          }}
                          initial={{ opacity: 0, scale: 0, y: 0 }}
                          animate={{
                            opacity: [0, 1, 0],
                            scale: [0, 1.5, 0],
                            y: [-50, -100, -150],
                            x: [0, (Math.random() - 0.5) * 100],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.2,
                            ease: 'easeOut',
                          }}
                        />
                      ))}
                    </>
                  )}

                  {/* Content with unique reveal */}
                  <motion.div
                    className="absolute inset-0 flex flex-col justify-end p-6 md:p-8"
                    initial={{ y: 50, opacity: 0.5 }}
                    animate={{
                      y: isHovered ? 0 : 30,
                      opacity: isHovered ? 1 : 0.7,
                    }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  >
                    <motion.div
                      className="flex items-center gap-2 mb-3"
                      animate={{
                        x: isHovered ? 0 : -20,
                        opacity: isHovered ? 1 : 0.5,
                      }}
                    >
                      <Zap className="h-5 w-5 text-gold-400" />
                      <motion.span
                        className="text-gold-400 text-sm font-semibold uppercase tracking-wider"
                        animate={{
                          letterSpacing: isHovered ? '0.2em' : '0.1em',
                        }}
                      >
                        Featured
                      </motion.span>
                    </motion.div>

                    <motion.h3
                      className="text-white font-bold text-2xl md:text-3xl mb-3"
                      animate={{
                        scale: isHovered ? 1.05 : 1,
                        x: isHovered ? 0 : -10,
                      }}
                    >
                      {image.alt}
                    </motion.h3>

                    <motion.p
                      className="text-white/90 text-sm md:text-base mb-4"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{
                        opacity: isHovered ? 1 : 0,
                        y: isHovered ? 0 : 20,
                      }}
                    >
                      {image.description}
                    </motion.p>

                    <motion.div
                      className="flex items-center gap-3 text-gold-400 group/btn"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{
                        opacity: isHovered ? 1 : 0,
                        x: isHovered ? 0 : -20,
                      }}
                    >
                      <span className="text-sm font-bold uppercase tracking-wider">Explore</span>
                      <motion.div
                        animate={{
                          x: isHovered ? [0, 5, 0] : 0,
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: isHovered ? Infinity : 0,
                          ease: 'easeInOut',
                        }}
                      >
                        <ArrowRight className="h-5 w-5" />
                      </motion.div>
                    </motion.div>
                  </motion.div>

                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                    initial={{ x: '-200%' }}
                    animate={isHovered ? {
                      x: ['200%', '-200%'],
                    } : {}}
                    transition={{
                      duration: 2,
                      repeat: isHovered ? Infinity : 0,
                      ease: 'linear',
                    }}
                  />
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Enhanced Lightbox with unique transitions */}
      <AnimatePresence mode="wait">
        {selectedImage !== null && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/98 backdrop-blur-xl z-50"
              onClick={() => setSelectedImage(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotateY: 90 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-4 md:inset-8 lg:inset-16 z-50 flex items-center justify-center"
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  setSelectedImage(null)
                }
              }}
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <motion.button
                  onClick={() => setSelectedImage(null)}
                  whileHover={{ scale: 1.2, rotate: 180 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 w-14 h-14 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center shadow-2xl hover:shadow-gold-500/50 transition-all"
                >
                  <X className="h-7 w-7 text-white" />
                </motion.button>

                <motion.button
                  onClick={(e) => {
                    e.stopPropagation()
                    handlePrevious()
                  }}
                  whileHover={{ scale: 1.2, x: -10 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute left-2 sm:left-4 z-10 w-14 h-14 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center shadow-2xl hover:shadow-gold-500/50 transition-all"
                >
                  <ChevronLeft className="h-7 w-7 text-white" />
                </motion.button>

                <motion.button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleNext()
                  }}
                  whileHover={{ scale: 1.2, x: 10 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute right-2 sm:right-4 z-10 w-14 h-14 bg-gradient-to-br from-gold-500 to-gold-600 rounded-full flex items-center justify-center shadow-2xl hover:shadow-gold-500/50 transition-all"
                >
                  <ChevronRight className="h-7 w-7 text-white" />
                </motion.button>

                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0, scale: 0.5, rotateZ: -15 }}
                  animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
                  exit={{ opacity: 0, scale: 0.5, rotateZ: 15 }}
                  transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                  className="relative"
                >
                  <motion.img
                    src={entranceImages[selectedImage].src}
                    alt={entranceImages[selectedImage].alt}
                    className="max-w-7xl max-h-[85vh] object-contain rounded-3xl shadow-2xl border-4 border-gold-500/30"
                    onClick={(e) => e.stopPropagation()}
                  />
                  <motion.div
                    className="absolute -inset-8 bg-gradient-to-r from-gold-500/30 via-gold-400/40 to-gold-500/30 rounded-3xl blur-3xl -z-10"
                    animate={{
                      opacity: [0.4, 0.7, 0.4],
                      scale: [1, 1.15, 1],
                      rotate: [0, 5, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 bg-gradient-to-br from-white/95 to-gray-100/95 dark:from-gray-900/95 dark:to-gray-800/95 backdrop-blur-xl rounded-2xl px-8 py-5 shadow-2xl border-2 border-gold-500/30"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-xs text-foreground/60 mb-1">Image</p>
                      <p className="font-bold text-xl bg-gradient-to-r from-gold-600 to-gold-500 bg-clip-text text-transparent">
                        {selectedImage + 1} / {entranceImages.length}
                      </p>
                    </div>
                    <div className="h-12 w-px bg-gold-500/30" />
                    <div className="text-center">
                      <p className="text-xs text-foreground/60 mb-1">Title</p>
                      <p className="font-semibold text-base text-foreground/90">
                        {entranceImages[selectedImage].alt}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}
