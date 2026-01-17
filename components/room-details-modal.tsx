'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Users, Wifi, Car, Bed, UtensilsCrossed, Waves, Coffee, Shield, Tv, Wind, Bath, Square } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Room {
  name: string
  price: number
  image: string
  images: string[]
  features: string[]
  icons: any[]
  description: string
  size: string
  amenities: string[]
  maxGuests: number
}

interface RoomDetailsModalProps {
  room: Room | null
  isOpen: boolean
  onClose: () => void
}

const bookingOptions = [
  { id: 'standard', name: 'Standard Booking', price: 0, description: 'Standard check-in/check-out' },
  { id: 'early', name: 'Early Check-in', price: 4150, description: 'Check-in from 10 AM' },
  { id: 'late', name: 'Late Check-out', price: 4150, description: 'Check-out until 2 PM' },
  { id: 'both', name: 'Early + Late', price: 6640, description: 'Both early check-in and late check-out' },
]

export function RoomDetailsModal({ room, isOpen, onClose }: RoomDetailsModalProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [selectedOption, setSelectedOption] = useState('standard')
  const [specialRequests, setSpecialRequests] = useState('')
  const [nights, setNights] = useState(1)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!room) return null

  const selectedBookingOption = bookingOptions.find(opt => opt.id === selectedOption)
  const basePrice = room.price * nights
  const totalPrice = basePrice + (selectedBookingOption?.price || 0)

  const calculateNights = () => {
    if (checkIn && checkOut) {
      const start = new Date(checkIn)
      const end = new Date(checkOut)
      const diffTime = Math.abs(end.getTime() - start.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      setNights(diffDays || 1)
    }
  }

  const handleCheckOutChange = (value: string) => {
    setCheckOut(value)
    if (checkIn && value) {
      const start = new Date(checkIn)
      const end = new Date(value)
      const diffTime = Math.abs(end.getTime() - start.getTime())
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      setNights(diffDays || 1)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // WhatsApp number
    const whatsappNumber = '919130375375'
    
    // Format the booking message
    let message = `🏨 *Booking Request - Ashirwad Hotel*\n\n`
    message += `*Room Type:* ${room.name}\n`
    message += `*Price per Night:* ₹${room.price.toLocaleString('en-IN')}\n`
    
    if (checkIn) {
      message += `*Check-in Date:* ${checkIn}\n`
    }
    if (checkOut) {
      message += `*Check-out Date:* ${checkOut}\n`
    }
    if (checkIn && checkOut) {
      message += `*Number of Nights:* ${nights}\n`
    }
    
    message += `*Number of Guests:* ${guests}\n`
    
    if (selectedOption !== 'standard') {
      const option = bookingOptions.find(opt => opt.id === selectedOption)
      if (option) {
        message += `*Booking Option:* ${option.name}\n`
      }
    }
    
    message += `*Base Price:* ₹${basePrice.toLocaleString('en-IN')}\n`
    
    if (selectedBookingOption && selectedBookingOption.price > 0) {
      message += `*Additional Services:* ₹${selectedBookingOption.price.toLocaleString('en-IN')}\n`
    }
    
    message += `*Total Price:* ₹${totalPrice.toLocaleString('en-IN')}\n`
    
    if (specialRequests) {
      message += `\n*Special Requests:*\n${specialRequests}\n`
    }
    
    message += `\nPlease confirm availability and provide booking details.`
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message)
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`
    
    // Open WhatsApp in a new tab/window
    window.open(whatsappUrl, '_blank')
    
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-8 lg:inset-16 z-50 flex items-center justify-center"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose()
            }}
          >
            <div className="bg-background rounded-2xl sm:rounded-3xl shadow-2xl max-w-7xl w-full mx-auto overflow-y-auto max-h-[calc(100vh-1rem)] sm:max-h-[calc(100vh-2rem)] md:max-h-[calc(100vh-4rem)] lg:max-h-[calc(100vh-8rem)] flex flex-col">
              <div className="relative flex-shrink-0">
                <motion.button
                  onClick={onClose}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-3 right-3 sm:top-6 sm:right-6 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white dark:hover:bg-gray-800 transition-colors"
                >
                  <X className="h-5 w-5 sm:h-6 sm:w-6" />
                </motion.button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div className="relative h-48 sm:h-64 md:h-80 lg:h-[500px] flex-shrink-0">
                    <div className="relative w-full h-full">
                      <motion.img
                        key={selectedImage}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        src={room.images[selectedImage]}
                        alt={room.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                    <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4">
                      <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {room.images.map((img, idx) => (
                          <motion.button
                            key={idx}
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedImage(idx)
                            }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 ${
                              selectedImage === idx
                                ? 'border-gold-600'
                                : 'border-transparent'
                            }`}
                          >
                            <img
                              src={img}
                              alt={`${room.name} ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 sm:p-6 md:p-8 lg:p-10">
                    <div className="mb-4 sm:mb-6">
                      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{room.name}</h2>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-3 sm:mb-4">
                        <span className="text-2xl sm:text-3xl font-bold text-gold-600">
                          ₹{room.price.toLocaleString('en-IN')}
                          <span className="text-base sm:text-lg text-foreground/70">/night</span>
                        </span>
                        <span className="hidden sm:inline text-foreground/70">•</span>
                        <span className="flex items-center text-sm sm:text-base text-foreground/70">
                          <Square className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                          {room.size}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-foreground/80 leading-relaxed">{room.description}</p>
                    </div>

                    <div className="mb-4 sm:mb-6">
                      <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Room Features</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                        {room.features.map((feature, idx) => {
                          const Icon = room.icons[idx]
                          return (
                            <div
                              key={feature}
                              className="flex items-center p-2 sm:p-3 rounded-lg bg-muted/50"
                            >
                              <Icon className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-gold-600 flex-shrink-0" />
                              <span className="text-xs sm:text-sm">{feature}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    <div className="mb-4 sm:mb-6">
                      <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Amenities</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                        {room.amenities.map((amenity) => (
                          <div
                            key={amenity}
                            className="flex items-center text-xs sm:text-sm text-foreground/70"
                          >
                            <div className="w-1.5 h-1.5 bg-gold-600 rounded-full mr-2 flex-shrink-0" />
                            <span className="break-words">{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-border p-4 sm:p-6 md:p-8 lg:p-10 bg-muted/20 flex-shrink-0">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Book Your Stay</h3>
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        <Calendar className="inline h-4 w-4 mr-1" />
                        Check In
                      </label>
                      <input
                        type="date"
                        value={checkIn}
                        onChange={(e) => {
                          setCheckIn(e.target.value)
                          calculateNights()
                        }}
                        min={new Date().toISOString().split('T')[0]}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        <Calendar className="inline h-4 w-4 mr-1" />
                        Check Out
                      </label>
                      <input
                        type="date"
                        value={checkOut}
                        onChange={(e) => handleCheckOutChange(e.target.value)}
                        min={checkIn || new Date().toISOString().split('T')[0]}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-gold-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        <Users className="inline h-4 w-4 mr-1" />
                        Guests
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-gold-500"
                      >
                        {Array.from({ length: room.maxGuests }, (_, i) => i + 1).map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'Guest' : 'Guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-3">
                      Booking Options
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {bookingOptions.map((option) => (
                        <motion.button
                          key={option.id}
                          type="button"
                          onClick={() => setSelectedOption(option.id)}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`p-4 rounded-lg border-2 text-left transition-all ${
                            selectedOption === option.id
                              ? 'border-gold-600 bg-gold-50 dark:bg-gold-900/20'
                              : 'border-border bg-background hover:border-gold-300'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-semibold">{option.name}</span>
                            {option.price > 0 && (
                              <span className="text-gold-600 font-bold">+₹{option.price.toLocaleString('en-IN')}</span>
                            )}
                          </div>
                          <span className="text-sm text-foreground/70">
                            {option.description}
                          </span>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      rows={3}
                      placeholder="Any special requests or preferences..."
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-gold-500 resize-none"
                    />
                  </div>

                  <div className="bg-card p-6 rounded-xl border border-border">
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-foreground/70">
                        <span>
                          ₹{room.price.toLocaleString('en-IN')} × {nights} {nights === 1 ? 'night' : 'nights'}
                        </span>
                        <span>₹{basePrice.toLocaleString('en-IN')}</span>
                      </div>
                      {selectedBookingOption && selectedBookingOption.price > 0 && (
                        <div className="flex justify-between text-foreground/70">
                          <span>{selectedBookingOption.name}</span>
                          <span>+₹{selectedBookingOption.price.toLocaleString('en-IN')}</span>
                        </div>
                      )}
                      <div className="border-t border-border pt-2 mt-2">
                        <div className="flex justify-between text-xl font-bold">
                          <span>Total</span>
                          <span className="text-gold-600">₹{totalPrice.toLocaleString('en-IN')}</span>
                        </div>
                      </div>
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-gold-600 to-gold-500 text-white py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg shadow-lg hover:shadow-xl transition-shadow"
                    >
                      Confirm Booking
                    </motion.button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

