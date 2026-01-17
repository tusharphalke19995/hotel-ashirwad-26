'use client'

import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect, useMemo } from 'react'
import {
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Grid3x3,
  Sparkles,
  Image as ImageIcon,
} from 'lucide-react'

type Category = 'All' | 'Rooms' | 'Amenities' | 'Dining' | 'Spa' | 'Pool' | 'Promotions' | 'Entrance'

interface GalleryImage {
  src: string
  alt: string
  category: Category
  featured?: boolean
}

const images: GalleryImage[] = [
  {
    src: '/rooms/room1.jpeg',
    alt: 'Luxury Room 1',
    category: 'Rooms',
    featured: true,
  },
  {
    src: '/rooms/room3.jpeg',
    alt: 'Luxury Room 3',
    category: 'Rooms',
    featured: true,
  },
  {
    src: '/rooms/room4.jpeg',
    alt: 'Luxury Room 4',
    category: 'Rooms',
  },
  {
    src: '/rooms/room5.jpeg',
    alt: 'Luxury Room 5',
    category: 'Rooms',
    featured: true,
  },
  {
    src: '/rooms/room7.jpeg',
    alt: 'Luxury Room 7',
    category: 'Rooms',
  },
  {
    src: '/rooms/room8.jpeg',
    alt: 'Luxury Room 8',
    category: 'Rooms',
  },
  {
    src: '/rooms/room10.jpeg',
    alt: 'Early Bird Special Offer',
    category: 'Promotions',
    featured: true,
  },
  {
    src: '/rooms/room11.jpeg',
    alt: 'Weekend Getaway Promotion',
    category: 'Promotions',
  },
  {
    src: '/rooms/room12.jpeg',
    alt: 'Family Package Deal',
    category: 'Promotions',
  },
  {
    src: '/dining/dining1.jpeg',
    alt: 'Fine Dining Restaurant',
    category: 'Dining',
    featured: true,
  },
  {
    src: '/dining/dining2.jpeg',
    alt: 'Elegant Dining Experience',
    category: 'Dining',
  },
  {
    src: '/dining/dining3.jpeg',
    alt: 'Gourmet Cuisine',
    category: 'Dining',
  },
  {
    src: '/dining/dining4.jpeg',
    alt: 'Luxury Restaurant Ambiance',
    category: 'Dining',
  },
  {
    src: '/dining/dining6.jpeg',
    alt: 'Exquisite Dining Space',
    category: 'Dining',
  },
  {
    src: '/Entrnce/rec.jpg',
    alt: 'Hotel Entrance',
    category: 'Entrance',
    featured: true,
  },
  {
    src: '/Entrnce/rec1.jpeg',
    alt: 'Grand Entrance Lobby',
    category: 'Entrance',
  },
  {
    src: '/Entrnce/rec2.jpeg',
    alt: 'Elegant Entrance Design',
    category: 'Entrance',
  },
  {
    src: '/Entrnce/rec3.jpg',
    alt: 'Luxury Entrance Hall',
    category: 'Entrance',
  },
  {
    src: '/Entrnce/rec4.jpg',
    alt: 'Welcoming Entrance',
    category: 'Entrance',
  },
  {
    src: '/Entrnce/rec5.jpg',
    alt: 'Modern Entrance Space',
    category: 'Entrance',
  },
]

const categories: Category[] = ['All', 'Rooms', 'Dining', 'Promotions', 'Entrance']

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const cardVariants = (index: number) => ({
  hidden: {
    opacity: 0,
    y: 100,
    x: index % 2 === 0 ? -50 : 50,
    rotateY: index % 2 === 0 ? -25 : 25,
    scale: 0.7,
    filter: 'blur(10px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    rotateY: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 20,
      duration: 0.8,
      delay: index * 0.05,
    },
  },
})

export function Gallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedCategory, setSelectedCategory] = useState<Category>('All')
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [isZoomed, setIsZoomed] = useState(false)
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHoverCapable, setIsHoverCapable] = useState(false)

  const filteredImages = useMemo(
    () =>
      selectedCategory === 'All'
        ? images
        : images.filter((img) => img.category === selectedCategory),
    [selectedCategory]
  )

  const featuredImages = useMemo(
    () => filteredImages.filter((img) => img.featured),
    [filteredImages]
  )
  const regularImages = useMemo(
    () => filteredImages.filter((img) => !img.featured),
    [filteredImages]
  )

  useEffect(() => {
    setIsHoverCapable(window.matchMedia('(hover: hover)').matches)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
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
        setIsZoomed(false)
      } else if (e.key === 'ArrowLeft') {
        if (selectedImage !== null) {
          setSelectedImage(
            selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1
          )
          setIsZoomed(false)
          setImagePosition({ x: 0, y: 0 })
        }
      } else if (e.key === 'ArrowRight') {
        if (selectedImage !== null) {
          setSelectedImage((selectedImage + 1) % filteredImages.length)
          setIsZoomed(false)
          setImagePosition({ x: 0, y: 0 })
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedImage, filteredImages])

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % filteredImages.length)
      setIsZoomed(false)
      setImagePosition({ x: 0, y: 0 })
    }
  }

  const handlePrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        selectedImage === 0 ? filteredImages.length - 1 : selectedImage - 1
      )
      setIsZoomed(false)
      setImagePosition({ x: 0, y: 0 })
    }
  }

  const handleDownload = async (src: string, alt: string) => {
    try {
      const response = await fetch(src)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${alt.replace(/\s+/g, '-')}.jpg`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Download failed:', error)
    }
  }

  const handleShare = async (image: GalleryImage) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: image.alt,
          text: `Check out this ${image.alt} at Luxury Hotel`,
          url: image.src,
        })
      } catch (error) {
        console.error('Share failed:', error)
      }
    } else {
      navigator.clipboard.writeText(image.src)
      alert('Image URL copied to clipboard!')
    }
  }

  const handleImageClick = (index: number) => {
    setSelectedImage(index)
  }

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-muted/20 to-background relative overflow-hidden"
      id="gallery"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 via-transparent to-gold-500/5" />
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gold-500/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.random() * 30 - 15, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.8, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: 'easeInOut',
            }}
          />
        ))}
        <motion.div
          className="absolute top-20 left-10 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(245, 158, 11, 0.15) 0%, rgba(245, 158, 11, 0.05) 50%, transparent 100%)',
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.5, 0.2],
            x: [0, 200, 0],
            y: [0, 150, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(245, 158, 11, 0.12) 0%, rgba(245, 158, 11, 0.05) 50%, transparent 100%)',
          }}
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, -150, 0],
            y: [0, -100, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Cursor follower glow */}
      {isHoverCapable && (
        <motion.div
          className="fixed w-[400px] h-[400px] bg-gold-500/8 rounded-full blur-3xl pointer-events-none z-0"
          animate={{
            x: mousePosition.x - 200,
            y: mousePosition.y - 200,
          }}
          transition={{
            type: 'spring',
            stiffness: 50,
            damping: 25,
          }}
        />
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, type: 'spring', stiffness: 100 }}
          className="text-center mb-16 relative"
        >
          <div className="relative inline-block mb-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={isInView ? { scale: 1, rotate: 0 } : {}}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-gold-500 via-gold-600 to-gold-700 rounded-full shadow-2xl relative z-10"
            >
              <Grid3x3 className="h-12 w-12 text-white z-10" />
              <motion.div
                className="absolute inset-0 bg-gold-500 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.6, 0, 0.6],
                }}
                transition={{
                  duration: 2.5,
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
                  scale: [1 + i * 0.3, 1.6 + i * 0.3, 1 + i * 0.3],
                  opacity: [0.3, 0, 0.3],
                } : {}}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  delay: i * 0.4,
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
            <span className="bg-gradient-to-r from-foreground via-gold-600 to-foreground bg-clip-text text-transparent">
            Photo Gallery
            </span>
            <motion.span
              className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 h-1 bg-gradient-to-r from-transparent via-gold-600 to-transparent"
              initial={{ width: 0 }}
              animate={isInView ? { width: '60%' } : {}}
              transition={{ delay: 0.9, duration: 1 }}
            />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto"
          >
            Explore our beautiful hotel through stunning photography
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.5, type: 'spring' }}
              onClick={() => {
                setSelectedCategory(category)
                setSelectedImage(null)
              }}
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className={`relative px-6 py-3 rounded-full font-semibold transition-all overflow-hidden ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-gold-600 to-gold-500 text-white shadow-xl'
                  : 'bg-card text-foreground/70 hover:bg-muted border border-border'
              }`}
            >
              {selectedCategory === category && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                  initial={{ x: '-200%' }}
                  animate={{ x: ['200%', '-200%'] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
              {category}
              {category !== 'All' && (
                  <motion.span
                    className="text-xs opacity-75"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                  ({images.filter((img) => img.category === category).length})
                  </motion.span>
                )}
                </span>
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="space-y-8"
        >
          {featuredImages.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredImages.map((image, index) => {
                const actualIndex = filteredImages.indexOf(image)
                const x = useMotionValue(0)
                const y = useMotionValue(0)
                const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), {
                  stiffness: 300,
                  damping: 30,
                })
                const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), {
                  stiffness: 300,
                  damping: 30,
                })
                const isHovered = hoveredIndex === actualIndex

                return (
                  <motion.div
                    key={`featured-${actualIndex}`}
                    variants={cardVariants(index)}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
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
                    onMouseEnter={() => setHoveredIndex(actualIndex)}
                    style={{
                      rotateX: isHoverCapable ? rotateX : 0,
                      rotateY: isHoverCapable ? rotateY : 0,
                      transformStyle: 'preserve-3d',
                      aspectRatio: index === 0 ? '16/10' : index === 1 ? '4/5' : '1',
                    }}
                    whileHover={isHoverCapable ? {
                      y: -15,
                      scale: 1.03,
                      z: 50,
                      transition: { duration: 0.3 },
                    } : {}}
                    className={`relative overflow-hidden rounded-3xl group cursor-pointer shadow-2xl ${
                      index === 0
                        ? 'md:col-span-2 md:row-span-2'
                        : index === 1
                        ? 'lg:row-span-2'
                        : ''
                    }`}
                    onClick={() => handleImageClick(actualIndex)}
                  >
                    {/* Glowing border */}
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

                    {/* Content overlay */}
                    <motion.div
                      className="absolute inset-0 flex flex-col justify-end p-6 md:p-8"
                      initial={{ y: 30, opacity: 0.8 }}
                      animate={{
                        y: isHovered ? 0 : 20,
                        opacity: isHovered ? 1 : 0.8,
                      }}
                      transition={{ duration: 0.4, ease: 'easeOut' }}
                    >
                      <div className="w-full">
                        <div className="flex items-center justify-between mb-3">
                          <motion.span
                            className="text-xs bg-gradient-to-r from-gold-600 to-gold-500 text-white px-4 py-2 rounded-full font-bold shadow-lg"
                            animate={{
                              scale: isHovered ? 1.1 : 1,
                            }}
                          >
                            {image.category}
                          </motion.span>
                          <motion.div
                            animate={{
                              rotate: isHovered ? 180 : 0,
                              scale: isHovered ? 1.2 : 1,
                            }}
                          >
                            <Maximize2 className="h-6 w-6 text-white" />
                          </motion.div>
                        </div>
                        <motion.p
                          className="text-white font-bold text-xl md:text-2xl"
                          animate={{
                            scale: isHovered ? 1.05 : 1,
                          }}
                        >
                          {image.alt}
                        </motion.p>
                      </div>
                    </motion.div>

                    {/* Sparkles on hover */}
                    {isHovered && (
                      <motion.div
                        className="absolute top-4 right-4"
                        initial={{ opacity: 0, scale: 0, rotate: -180 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0, rotate: 180 }}
                      >
                        <Sparkles className="h-6 w-6 text-gold-400" />
                      </motion.div>
                    )}
                  </motion.div>
                )
              })}
            </div>
          )}

          {regularImages.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {regularImages.map((image, index) => {
                const actualIndex = filteredImages.indexOf(image)
                const x = useMotionValue(0)
                const y = useMotionValue(0)
                const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
                  stiffness: 300,
                  damping: 30,
                })
                const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
                  stiffness: 300,
                  damping: 30,
                })
                const isHovered = hoveredIndex === actualIndex

                return (
                  <motion.div
                    key={`regular-${actualIndex}`}
                    variants={cardVariants(featuredImages.length + index)}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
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
                    onMouseEnter={() => setHoveredIndex(actualIndex)}
                    style={{
                      rotateX: isHoverCapable ? rotateX : 0,
                      rotateY: isHoverCapable ? rotateY : 0,
                      transformStyle: 'preserve-3d',
                    }}
                    whileHover={isHoverCapable ? {
                      y: -10,
                      scale: 1.05,
                      z: 30,
                      transition: { duration: 0.3 },
                    } : {}}
                    className="relative overflow-hidden rounded-2xl aspect-square group cursor-pointer shadow-xl"
                    onClick={() => handleImageClick(actualIndex)}
                  >
                    {/* Glowing border */}
                    <motion.div
                      className="absolute -inset-0.5 bg-gradient-to-r from-gold-500/50 via-gold-400/50 to-gold-500/50 rounded-2xl opacity-0 blur-md"
                      animate={{
                        opacity: isHovered ? [0, 0.5, 0] : 0,
                        scale: isHovered ? [1, 1.05, 1] : 1,
                      }}
                      transition={{
                        duration: 2,
                        repeat: isHovered ? Infinity : 0,
                        ease: 'easeInOut',
                      }}
                    />

                    <motion.img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.15 }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                    />

                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"
                      animate={{
                        opacity: isHovered ? 0.85 : 0.6,
                      }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Shine effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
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

                    <motion.div
                      initial={{ opacity: 0.7, y: 20 }}
                      animate={{
                        opacity: isHovered ? 1 : 0.7,
                        y: isHovered ? 0 : 15,
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 flex flex-col items-center justify-center p-4"
                    >
                      <motion.span
                        className="text-xs bg-gradient-to-r from-gold-600 to-gold-500 text-white px-3 py-1.5 rounded-full font-bold mb-3 shadow-lg"
                        animate={{
                          scale: isHovered ? 1.1 : 1,
                        }}
                      >
                        {image.category}
                      </motion.span>
                      <motion.p
                        className="text-white font-bold text-sm text-center"
                        animate={{
                          scale: isHovered ? 1.05 : 1,
                        }}
                      >
                        {image.alt}
                      </motion.p>
                    </motion.div>
                  </motion.div>
                )
              })}
            </div>
          )}
        </motion.div>
      </div>

      <AnimatePresence mode="wait">
        {selectedImage !== null && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSelectedImage(null)
                setIsZoomed(false)
                setImagePosition({ x: 0, y: 0 })
              }}
              className="fixed inset-0 bg-black/98 backdrop-blur-xl z-50"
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
                  setIsZoomed(false)
                  setImagePosition({ x: 0, y: 0 })
                }
              }}
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <motion.button
                  onClick={() => {
                    setSelectedImage(null)
                    setIsZoomed(false)
                    setImagePosition({ x: 0, y: 0 })
                  }}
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
                  className="relative max-w-7xl max-h-full w-full h-full flex items-center justify-center p-4"
                  drag={isZoomed}
                  dragConstraints={{ left: -200, right: 200, top: -200, bottom: 200 }}
                  onDrag={(e, info) => {
                    setImagePosition({ x: info.offset.x, y: info.offset.y })
                  }}
                >
                  <motion.div
                    key={selectedImage}
                    initial={{ opacity: 0, scale: 0.5, rotateZ: -15 }}
                    animate={{
                      opacity: 1,
                      scale: isZoomed ? 2 : 1,
                      rotateZ: 0,
                      x: imagePosition.x,
                      y: imagePosition.y,
                    }}
                    exit={{ opacity: 0, scale: 0.5, rotateZ: 15 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                    className="relative"
                  >
                    <motion.img
                      src={filteredImages[selectedImage].src}
                      alt={filteredImages[selectedImage].alt}
                      className="max-w-full max-h-[85vh] object-contain rounded-3xl shadow-2xl border-4 border-gold-500/30"
                      onClick={(e) => {
                        e.stopPropagation()
                        if (!isZoomed) {
                          setIsZoomed(true)
                        }
                      }}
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
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-1/2 sm:right-auto sm:transform sm:-translate-x-1/2 z-10 bg-gradient-to-br from-white/95 to-gray-100/95 dark:from-gray-900/95 dark:to-gray-800/95 backdrop-blur-xl rounded-2xl px-4 py-3 sm:px-8 sm:py-5 shadow-2xl border-2 border-gold-500/30 flex flex-col sm:flex-row items-center gap-3 sm:gap-6"
                >
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-foreground/70 mb-0.5 sm:mb-1">Image</p>
                    <p className="font-semibold text-sm sm:text-base">
                      {selectedImage + 1} / {filteredImages.length}
                    </p>
                  </div>
                  <div className="hidden sm:block h-8 w-px bg-border" />
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-foreground/70 mb-0.5 sm:mb-1">Category</p>
                    <p className="font-semibold text-sm sm:text-base">
                      {filteredImages[selectedImage].category}
                    </p>
                  </div>
                  <div className="hidden sm:block h-8 w-px bg-border" />
                  <div className="flex gap-1.5 sm:gap-2">
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation()
                        setIsZoomed(!isZoomed)
                        if (!isZoomed) {
                          setImagePosition({ x: 0, y: 0 })
                        }
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 rounded-lg hover:bg-muted transition-colors"
                      title={isZoomed ? 'Zoom Out' : 'Zoom In'}
                    >
                      {isZoomed ? (
                        <ZoomOut className="h-5 w-5" />
                      ) : (
                        <ZoomIn className="h-5 w-5" />
                      )}
                    </motion.button>
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDownload(
                          filteredImages[selectedImage].src,
                          filteredImages[selectedImage].alt
                        )
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 rounded-lg hover:bg-muted transition-colors"
                      title="Download"
                    >
                      <Download className="h-5 w-5" />
                    </motion.button>
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleShare(filteredImages[selectedImage])
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 rounded-lg hover:bg-muted transition-colors"
                      title="Share"
                    >
                      <Share2 className="h-5 w-5" />
                    </motion.button>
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
