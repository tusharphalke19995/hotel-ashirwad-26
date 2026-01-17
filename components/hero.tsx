'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, MapPin, ChevronLeft, ChevronRight, ArrowUp, MessageCircle, Phone } from 'lucide-react'
import { useState, useEffect } from 'react'

export function Hero() {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showScrollTop, setShowScrollTop] = useState(false)
  
  // WhatsApp number - update this with your actual number
  const whatsappNumber = '919130375375' // Format: country code + number (no + or spaces)
  const phoneNumber = '+919130375375' // Format: +country code + number
  
  // Multiple hero images from public folder
  const heroImages = [
    {
      url: '/slider/banner-1.jpg',
      title: 'Luxury Pool Area',
    },
    // {
    //   url: '/slider/banner-3.jpg',
    //   title: 'About Our Hotel',
    // },
    {
      url: '/slider/banner-2.jpg',
      title: 'Premium Experience',
    },
  ]
  
  // Floating side images from public folder
  const floatingImages = [
    '/shapes/f1.jpeg',
    '/shapes/f5.jpeg',
    '/shapes/f4.jpeg',
  ]
  
  // Auto-rotate images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Show/hide scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Hello! I would like to know more about Ashirwad Hotel.')
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank')
  }

  const handleCallClick = () => {
    window.open(`tel:${phoneNumber}`, '_self')
  }
  
  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % heroImages.length)
  }
  
  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }
  
  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not selected'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }
  
  const handleBookNow = () => {
    // Validate required fields
    if (!checkIn || !checkOut) {
      alert('Please select both Check-in and Check-out dates')
      return
    }
    
    // Format the booking message
    const message = `🏨 *Booking Request - Ashirwad Hotel*

📅 *Check-in Date:* ${formatDate(checkIn)}
📅 *Check-out Date:* ${formatDate(checkOut)}
👥 *Number of Guests:* ${guests} ${guests === '1' ? 'Guest' : 'Guests'}

📍 *Location:* Ghodegaon, Pune – Near Manchar & Bhimashankar

Please confirm availability and provide booking details.`
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message)
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`
    
    // Open WhatsApp in a new tab/window
    window.open(whatsappUrl, '_blank')
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Main Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 z-10" />
            <motion.img
              src={heroImages[currentImageIndex].url}
              alt={heroImages[currentImageIndex].title}
              className="w-full h-full object-cover"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Floating Side Images */}
      {floatingImages.map((img, index) => {
        // Calculate positions for each image
        const positions = [
          { left: '2%', top: '25%' }, // Left side
          { right: '2%', top: '60%' }, // Right side
          { left: '50%', top: '10%', transform: 'translateX(-50%)' }, // Top center
        ]
        const pos = positions[index]

        return (
          <motion.div
            key={index}
            className="absolute z-10 hidden lg:block"
            initial={{
              opacity: 0,
              scale: 0.8,
              x: index === 0 ? -100 : index === 1 ? 100 : 0,
              y: index === 2 ? -50 : 0,
            }}
            animate={{
              opacity: [0.7, 0.9, 0.7],
              scale: [0.85, 0.95, 0.85],
              y: index === 2 
                ? [0, -20, 0] 
                : index === 0 
                ? [0, 30, 0] 
                : [0, -30, 0],
              x: index === 2 ? 0 : undefined,
              rotate: [0, 3, -3, 0],
            }}
            transition={{
              duration: 6 + index * 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.3,
            }}
            style={{
              ...pos,
            }}
          >
            <div className="relative w-44 h-56 md:w-48 md:h-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30 backdrop-blur-md">
              <motion.img
                src={img}
                alt={`Floating image ${index + 1}`}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              {/* Glow effect */}
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-gold-500/20 to-gold-400/20 rounded-2xl blur-xl"
                animate={{
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </div>
          </motion.div>
        )
      })}

      {/* Image Navigation Controls */}
      <div className="absolute top-1/2 left-4 z-30 hidden lg:flex">
        <motion.button
          onClick={prevImage}
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/30 hover:bg-white/30 transition-colors"
        >
          <ChevronLeft className="h-6 w-6 text-white" />
        </motion.button>
      </div>
      <div className="absolute top-1/2 right-4 z-30 hidden lg:flex">
        <motion.button
          onClick={nextImage}
          whileHover={{ scale: 1.1, x: 5 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/30 hover:bg-white/30 transition-colors"
        >
          <ChevronRight className="h-6 w-6 text-white" />
        </motion.button>
      </div>

      {/* Image Indicators */}
      <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 z-30 flex gap-2">
        {heroImages.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentImageIndex
                ? 'w-8 bg-gold-500'
                : 'w-2 bg-white/50 hover:bg-white/70'
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>

      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 px-4"
          >
            Welcome to Ashirwad Hotel
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-8 sm:mb-12 px-4"
          >
            Ghodegaon, Pune – Near Manchar & Bhimashankar
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="sm:col-span-1">
                <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
                  <Calendar className="inline h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  Check In
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-2 text-sm sm:text-base rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
                  <Calendar className="inline h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  Check Out
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-2 text-sm sm:text-base rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-gold-500"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="block text-xs sm:text-sm font-medium text-foreground mb-2">
                  Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-2 text-sm sm:text-base rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-gold-500"
                >
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-1 lg:col-span-1 flex items-end">
                <motion.button
                  onClick={handleBookNow}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-gold-600 to-gold-500 text-white py-2.5 sm:py-2 px-4 sm:px-6 rounded-lg font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl transition-shadow"
                >
                  Book Now
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </motion.div>
      </motion.div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        {/* Scroll to Top Button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0, y: 20 }}
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              className="w-14 h-14 bg-gradient-to-br from-gold-600 to-gold-500 text-white rounded-full shadow-2xl flex items-center justify-center border-2 border-white/20 backdrop-blur-sm"
              title="Scroll to top"
            >
              <ArrowUp className="h-6 w-6" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* WhatsApp Button */}
        <motion.a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          whileHover={{ scale: 1.1, y: -5 }}
          whileTap={{ scale: 0.9 }}
          className="relative w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-full shadow-2xl flex items-center justify-center border-2 border-white/20 backdrop-blur-sm group"
          title="Contact us on WhatsApp"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: 'easeInOut',
            }}
            className="absolute inset-0 bg-green-400 rounded-full opacity-50 blur-md"
          />
          <MessageCircle className="h-7 w-7 relative z-10" />
        </motion.a>

        {/* Call Button */}
        <motion.a
          href={`tel:${phoneNumber}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.1, y: -5 }}
          whileTap={{ scale: 0.9 }}
          className="relative w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center border-2 border-white/20 backdrop-blur-sm group"
          title="Call us"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: 'easeInOut',
              delay: 0.3,
            }}
            className="absolute inset-0 bg-blue-400 rounded-full opacity-50 blur-md"
          />
          <Phone className="h-6 w-6 relative z-10" />
        </motion.a>
      </div>
    </section>
  )
}

