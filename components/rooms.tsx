'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Bed, Users, Wifi, Car, Tv, Wind, Bath, UtensilsCrossed, Waves, Coffee, Shield, Sparkles, Star, Square, Filter, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { RoomDetailsModal } from './room-details-modal'

const rooms = [
  {
    name: 'Luxury Double Bed Room',
    price: 3700,
    image: '/rooms/room8.jpeg',
    images: [
      '/rooms/room8.jpeg',
      '/rooms/room3.jpeg',
      '/rooms/room1.jpeg',
      '/rooms/room5.jpeg',
    ],
    features: ['Double Bed', '2 Guests', 'Free WiFi', 'Parking'],
    icons: [Bed, Users, Wifi, Car],
    description: 'Spacious and elegantly designed, our Luxury Double Bed Room offers a perfect blend of comfort and luxury. Features a double bed, modern amenities, and stunning views.',
    size: '350 sq ft',
    amenities: [
      'Premium Double Bed',
      'Smart TV',
      'Mini Bar',
      'Coffee Maker',
      'Air Conditioning',
      'Luxury Bathroom',
      'Room Service',
      'Safe Deposit Box',
      'Work Desk',
    ],
    maxGuests: 2,
    rating: 4.9,
    badge: 'Popular',
    isPopular: true,
  },
  {
    name: 'VIP Single Bed Room',
    price: 3700,
    image: '/rooms/room4.jpeg',
    images: [
      '/rooms/room4.jpeg',
      '/rooms/room8.jpeg',
      '/rooms/room10.jpeg',
      '/rooms/room11.jpeg',
    ],
    features: ['Single Bed', '1 Guest', 'Free WiFi', 'Parking'],
    icons: [Bed, Users, Wifi, Car],
    description: 'Experience ultimate comfort in our VIP Single Bed Room. With premium furnishings and exclusive amenities, perfect for solo travelers seeking luxury.',
    size: '250 sq ft',
    amenities: [
      'Premium Single Bed',
      'Smart TV',
      'Mini Bar',
      'Coffee Maker',
      'Air Conditioning',
      'Luxury Bathroom',
      'Room Service',
      'Safe Deposit Box',
      'Work Desk',
    ],
    maxGuests: 1,
    rating: 4.8,
    badge: 'VIP',
    isPopular: false,
  },
  {
    name: 'Delux Single Bed Room',
    price: 3200,
    image: '/rooms/room7.jpeg',
    images: [
      '/rooms/room7.jpeg',
      '/rooms/room11.jpeg',
      '/rooms/room10.jpeg',
      '/rooms/room8.jpeg',
    ],
    features: ['Single Bed', '1 Guest', 'Free WiFi', 'Parking'],
    icons: [Bed, Users, Wifi, Car],
    description: 'Comfortable and well-appointed, our Delux Single Bed Room features modern amenities and a cozy atmosphere. Perfect for a relaxing stay.',
    size: '220 sq ft',
    amenities: [
      'Comfortable Single Bed',
      'Smart TV',
      'Coffee Maker',
      'Air Conditioning',
      'Modern Bathroom',
      'Room Service',
      'Safe Deposit Box',
    ],
    maxGuests: 1,
    rating: 4.7,
    badge: 'Best Value',
    isPopular: false,
  },
  {
    name: 'Single Bed Room',
    price: 2700,
    image: '/rooms/room5.jpeg',
    images: [
      '/rooms/room5.jpeg',
      '/rooms/room3.jpeg',
      '/rooms/room4.jpeg',
      '/rooms/room5.jpeg',
    ],
    features: ['Single Bed', '1 Guest', 'Free WiFi', 'Parking'],
    icons: [Bed, Users, Wifi, Car],
    description: 'A comfortable and affordable option for your stay. Our Single Bed Room offers all essential amenities for a pleasant experience.',
    size: '200 sq ft',
    amenities: [
      'Comfortable Single Bed',
      'TV',
      'Air Conditioning',
      'Bathroom',
      'Room Service',
    ],
    maxGuests: 1,
    rating: 4.6,
    badge: null,
    isPopular: false,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
}

const cardVariants = (index: number) => ({
  hidden: {
    opacity: 0,
    y: 50,
    x: index % 2 === 0 ? -30 : 30,
    rotateY: index % 2 === 0 ? -15 : 15,
    scale: 0.8,
  },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    rotateY: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15,
      duration: 0.8,
      delay: index * 0.15,
    },
  },
})

interface RoomCardProps {
  room: typeof rooms[0]
  index: number
  isInView: boolean
  hoveredIndex: number | null
  isHoverCapable: boolean
  onRoomClick: (room: typeof rooms[0]) => void
  onMouseEnter: () => void
  onMouseLeave: () => void
}

type FilterType = 'all' | 'popular' | 'budget' | 'luxury'

function RoomCard({
  room,
  index,
  isInView,
  hoveredIndex,
  isHoverCapable,
  onRoomClick,
  onMouseEnter,
  onMouseLeave,
}: RoomCardProps) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [10, -10]), {
    stiffness: 300,
    damping: 30,
  })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), {
    stiffness: 300,
    damping: 30,
  })

  useEffect(() => {
    if (hoveredIndex === index && room.images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % room.images.length)
      }, 2000)
      return () => clearInterval(interval)
    } else {
      setCurrentImageIndex(0)
    }
  }, [hoveredIndex, index, room.images.length])

  return (
    <motion.div
      variants={cardVariants(index)}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      onMouseMove={(e) => {
        // Only apply 3D tilt on non-touch devices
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
        onMouseLeave()
      }}
      style={{
        rotateX: isHoverCapable ? rotateX : 0,
        rotateY: isHoverCapable ? rotateY : 0,
        transformStyle: 'preserve-3d',
      }}
      whileHover={isHoverCapable ? {
        y: -10,
        scale: 1.02,
        transition: { duration: 0.3 },
      } : {}}
      onClick={() => onRoomClick(room)}
      onMouseEnter={onMouseEnter}
      className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer relative border border-border/50 backdrop-blur-sm bg-gradient-to-br from-card via-card to-card/95"
    >
      <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden group/image">
        {/* Glassmorphism overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10"
          animate={{
            opacity: hoveredIndex === index ? 0.9 : 0.6,
          }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent z-20"
          animate={{
            x: hoveredIndex === index ? ['-100%', '200%'] : '-100%',
          }}
          transition={{
            duration: 1.5,
            repeat: hoveredIndex === index ? Infinity : 0,
            ease: 'linear',
          }}
        />

        {/* Image carousel */}
        <div className="relative w-full h-full">
          {room.images.map((img, imgIdx) => (
            <motion.img
              key={imgIdx}
              src={img}
              alt={`${room.name} ${imgIdx + 1}`}
              className="absolute inset-0 w-full h-full object-cover"
              initial={false}
              animate={{
                opacity: imgIdx === currentImageIndex ? 1 : 0,
                scale: imgIdx === currentImageIndex ? 1.1 : 1,
              }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            />
          ))}
        </div>

        {/* Image navigation dots */}
        {room.images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
            {room.images.map((_, imgIdx) => (
              <motion.button
                key={imgIdx}
                onClick={(e) => {
                  e.stopPropagation()
                  setCurrentImageIndex(imgIdx)
                }}
                className={`h-2 rounded-full transition-all ${
                  imgIdx === currentImageIndex
                    ? 'w-8 bg-gold-500'
                    : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
              />
            ))}
          </div>
        )}

        {/* Badge */}
        {room.badge && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{
              scale: 1,
              rotate: 0,
              y: hoveredIndex === index ? [0, -3, 0] : 0,
            }}
            transition={{
              scale: { delay: index * 0.1, type: 'spring', stiffness: 200 },
              y: {
                repeat: Infinity,
                duration: 2,
                ease: 'easeInOut',
              },
            }}
            className={`absolute top-2 left-2 sm:top-4 sm:left-4 px-3 py-1 rounded-full text-xs font-bold shadow-lg z-30 ${
              room.badge === 'Popular'
                ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white'
                : room.badge === 'VIP'
                ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white'
                : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
            }`}
          >
            {room.badge}
          </motion.div>
        )}

        {/* Rating stars - positioned to not overlap with badge */}
        {!room.badge && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: hoveredIndex === index ? 1 : 0,
              y: hoveredIndex === index ? 0 : 10,
            }}
            transition={{ duration: 0.3 }}
            className="absolute top-2 left-2 sm:top-4 sm:left-4 z-30 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full"
          >
            <Star className="h-3 w-3 fill-gold-500 text-gold-500" />
            <span className="text-xs font-semibold text-white">{room.rating}</span>
          </motion.div>
        )}
        {/* Price tag with enhanced animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{
            scale: 1,
            rotate: 0,
            y: hoveredIndex === index ? [0, -5, 0] : 0,
          }}
          transition={{
            scale: { delay: index * 0.1, type: 'spring', stiffness: 200 },
            y: {
              repeat: Infinity,
              duration: 2,
              ease: 'easeInOut',
            },
          }}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-gradient-to-br from-gold-500 via-gold-600 to-gold-700 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-xl font-bold text-xs sm:text-sm shadow-2xl z-30 backdrop-blur-sm border border-gold-400/30"
        >
          <motion.span
            animate={{
              textShadow: [
                '0 0 0px rgba(255,255,255,0)',
                '0 0 15px rgba(255,255,255,0.8)',
                '0 0 0px rgba(255,255,255,0)',
              ],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: 'easeInOut',
            }}
            className="block"
          >
            ₹{room.price.toLocaleString('en-IN')}
            <span className="text-[10px] font-normal opacity-90">/night</span>
          </motion.span>
        </motion.div>
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-gold-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
          animate={{
            x: hoveredIndex === index ? [0, 100, 0] : 0,
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
            ease: 'linear',
          }}
        />
      </div>
      <div className="p-4 sm:p-6 relative bg-gradient-to-b from-card to-card/95">
        {/* Room size badge */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: index * 0.15 + 0.2, duration: 0.5 }}
          className="flex items-center gap-2 mb-2"
        >
          <div className="flex items-center gap-1 text-xs text-foreground/60">
            <Square className="h-3 w-3" />
            <span>{room.size}</span>
          </div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < Math.floor(room.rating || 0)
                    ? 'fill-gold-500 text-gold-500'
                    : 'fill-transparent text-foreground/20'
                }`}
              />
            ))}
            <span className="text-xs text-foreground/60 ml-1">({room.rating})</span>
          </div>
        </motion.div>

        <motion.h3
          className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 transition-all duration-300 ${
            hoveredIndex === index
              ? 'bg-gradient-to-r from-gold-600 to-gold-500 bg-clip-text text-transparent'
              : 'text-foreground'
          }`}
        >
          {room.name}
        </motion.h3>
        <div className="space-y-3 mb-6">
          {room.features.map((feature, idx) => {
            const Icon = room.icons[idx]
            return (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  delay: index * 0.15 + idx * 0.1,
                  duration: 0.5,
                }}
                whileHover={{
                  x: 5,
                  scale: 1.05,
                  transition: { duration: 0.2 },
                }}
                className="flex items-center text-foreground/70 group/feature"
              >
                <motion.div
                  whileHover={{
                    rotate: [0, -10, 10, -10, 0],
                    scale: 1.2,
                  }}
                  transition={{ duration: 0.5 }}
                  className="mr-3"
                >
                  <Icon className="h-5 w-5 text-gold-600" />
                </motion.div>
                <span className="group-hover/feature:text-foreground transition-colors">
                  {feature}
                </span>
              </motion.div>
            )
          })}
        </div>
        <motion.button
          onClick={(e) => {
            e.stopPropagation()
            onRoomClick(room)
          }}
          whileHover={{
            scale: 1.05,
            boxShadow: '0 10px 30px rgba(245, 158, 11, 0.4)',
          }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-gold-600 to-gold-500 text-white py-3 rounded-lg font-semibold shadow-lg relative overflow-hidden group/btn"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: 'linear',
            }}
          />
          <span className="relative z-10 flex items-center justify-center">
            <motion.span
              animate={{
                x: hoveredIndex === index ? [0, 5, 0] : 0,
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                ease: 'easeInOut',
              }}
            >
              View Details & Book
            </motion.span>
          </span>
        </motion.button>
      </div>
      {/* Animated border glow */}
      <motion.div
        className="absolute inset-0 border-2 border-gold-500/0 rounded-2xl pointer-events-none"
        animate={{
          borderColor:
            hoveredIndex === index
              ? ['rgba(245, 158, 11, 0)', 'rgba(245, 158, 11, 0.5)', 'rgba(245, 158, 11, 0)']
              : 'rgba(245, 158, 11, 0)',
          boxShadow: hoveredIndex === index
            ? ['0 0 0px rgba(245, 158, 11, 0)', '0 0 30px rgba(245, 158, 11, 0.3)', '0 0 0px rgba(245, 158, 11, 0)']
            : '0 0 0px rgba(245, 158, 11, 0)',
        }}
        transition={{
          repeat: hoveredIndex === index ? Infinity : 0,
          duration: 2,
          ease: 'easeInOut',
        }}
      />

      {/* Floating particles effect */}
      {hoveredIndex === index && (
        <>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-gold-500/40 rounded-full pointer-events-none"
              initial={{
                x: '50%',
                y: '50%',
                scale: 0,
              }}
              animate={{
                x: `${50 + (Math.random() - 0.5) * 100}%`,
                y: `${50 + (Math.random() - 0.5) * 100}%`,
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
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
    </motion.div>
  )
}

export function Rooms() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedRoom, setSelectedRoom] = useState<typeof rooms[0] | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [isHoverCapable, setIsHoverCapable] = useState(false)
  const [filter, setFilter] = useState<FilterType>('all')

  useEffect(() => {
    setIsHoverCapable(window.matchMedia('(hover: hover)').matches)
  }, [])

  const handleRoomClick = (room: typeof rooms[0]) => {
    setSelectedRoom(room)
    setIsModalOpen(true)
  }

  const filteredRooms = rooms.filter((room) => {
    if (filter === 'all') return true
    if (filter === 'popular') return room.isPopular
    if (filter === 'budget') return room.price <= 3000
    if (filter === 'luxury') return room.price > 3000
    return true
  })

  const filters: { label: string; value: FilterType }[] = [
    { label: 'All Rooms', value: 'all' },
    { label: 'Popular', value: 'popular' },
    { label: 'Budget', value: 'budget' },
    { label: 'Luxury', value: 'luxury' },
  ]

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-background via-muted/10 to-background relative overflow-hidden"
      id="rooms"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 via-transparent to-gold-500/5 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, type: 'spring' }}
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
            Rooms & Suites
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg text-foreground/70 max-w-2xl mx-auto"
          >
            Choose from our selection of luxurious rooms and suites, each
            designed for comfort and elegance.
          </motion.p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filterOption) => (
            <motion.button
              key={filterOption.value}
              onClick={() => setFilter(filterOption.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                filter === filterOption.value
                  ? 'bg-gradient-to-r from-gold-600 to-gold-500 text-white shadow-lg'
                  : 'bg-muted text-foreground/70 hover:bg-muted/80'
              }`}
            >
              {filterOption.label}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredRooms.map((room, index) => (
            <RoomCard
              key={room.name}
              room={room}
              index={index}
              isInView={isInView}
              hoveredIndex={hoveredIndex}
              isHoverCapable={isHoverCapable}
              onRoomClick={handleRoomClick}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          ))}
        </motion.div>
      </div>
      <RoomDetailsModal
        room={selectedRoom}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  )
}
