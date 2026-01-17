'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import {
  MapPin,
  Navigation,
  Map,
  Download,
  Eye,
} from 'lucide-react'

const nearbyAttractions = [
  {
    name: 'Bhimashankar Jyotirlinga',
    distance: '~25-30 km',
    description: 'One of the 12 sacred Jyotirlingas of Lord Shiva, major pilgrimage and tourist spot.',
    category: 'Pilgrimage',
    icon: '🕉️',
    location: 'Bhimashankar, Maharashtra, India',
    query: 'Bhimashankar Jyotirlinga',
  },
  {
    name: 'Shivneri Fort',
    distance: '~35-40 km',
    description: 'Birthplace of Chhatrapati Shivaji Maharaj - Historic hill fort and important heritage site.',
    category: 'Heritage',
    icon: '🏰',
    location: 'Shivneri Fort, Junnar, Maharashtra, India',
    query: 'Shivneri Fort Junnar',
  },
  {
    name: 'Manchar',
    distance: '~15 km',
    description: 'Nearest major town with markets, schools, hospitals, and transport facilities.',
    category: 'Town',
    icon: '🏘️',
    location: 'Manchar, Pune, Maharashtra, India',
    query: 'Manchar Pune',
  },
  {
    name: 'Junnar',
    distance: '~35 km',
    description: 'Known for forts, caves, and historical significance.',
    category: 'Heritage',
    icon: '🏛️',
    location: 'Junnar, Pune, Maharashtra, India',
    query: 'Junnar Pune',
  },
  {
    name: 'Malshej Ghat',
    distance: '~45-50 km',
    description: 'Popular hill station famous for waterfalls and scenic views.',
    category: 'Nature',
    icon: '⛰️',
    location: 'Malshej Ghat, Maharashtra, India',
    query: 'Malshej Ghat',
  },
  {
    name: 'Ozar (Vigneshwar Ganpati)',
    distance: '~45 km',
    description: 'One of the Ashtavinayak temples.',
    category: 'Pilgrimage',
    icon: '🕉️',
    location: 'Ozar, Pune, Maharashtra, India',
    query: 'Ozar Vigneshwar Ganpati',
  },
]

export function LocationDirections() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [mapView, setMapView] = useState<'map' | 'satellite' | 'street'>('map')
  const [selectedPlace, setSelectedPlace] = useState<string | null>(null)

  const hotelAddress = 'Ghodegaon, Pune, Near Manchar & Bhimashankar, Maharashtra, India'
  const hotelQuery = 'Ghodegaon Pune Maharashtra'
  
  const getMapUrl = (placeQuery?: string) => {
    const query = encodeURIComponent(placeQuery || hotelQuery)
    // Using Google Maps embed without API key
    return `https://maps.google.com/maps?q=${query}&t=${mapView === 'satellite' ? 'k' : 'm'}&z=${placeQuery ? '12' : '11'}&ie=UTF8&iwloc=&output=embed`
  }

  const getStreetViewUrl = (placeQuery?: string) => {
    const query = placeQuery || hotelQuery
    return `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${encodeURIComponent(query)}`
  }

  const handleGetDirections = (destination?: string) => {
    const dest = destination || hotelAddress
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`,
      '_blank'
    )
  }

  const handlePlaceClick = (attraction: typeof nearbyAttractions[0]) => {
    setSelectedPlace(attraction.name)
    // Update map to show the selected place
    const iframe = document.querySelector('iframe[title="Hotel Location Map"]') as HTMLIFrameElement
    if (iframe) {
      iframe.src = getMapUrl(attraction.query)
    }
  }

  const handleResetMap = () => {
    setSelectedPlace(null)
    const iframe = document.querySelector('iframe[title="Hotel Location Map"]') as HTMLIFrameElement
    if (iframe) {
      iframe.src = getMapUrl()
    }
  }



  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-background via-muted/10 to-background"
      id="location"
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
            <MapPin className="h-10 w-10 text-gold-600" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Location & Directions
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Ghodegaon is a scenic town in Pune district, well connected and close to several popular destinations.
          </p>
        </motion.div>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative"
          >
            <div className="bg-card rounded-3xl overflow-hidden border-2 border-gold-200/50 dark:border-gold-800/50 shadow-2xl">
              <div className="relative h-[500px] md:h-[650px] lg:h-[700px] group">
                <iframe
                  key={`${selectedPlace || 'hotel'}-${mapView}`}
                  src={getMapUrl(selectedPlace ? nearbyAttractions.find(a => a.name === selectedPlace)?.query : undefined)}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full transition-opacity"
                  title="Hotel Location Map"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-3 left-3 right-3 sm:top-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
                  {selectedPlace && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-gradient-to-r from-gold-600 to-gold-500 text-white px-3 py-2 sm:px-5 sm:py-3 rounded-lg sm:rounded-xl shadow-xl flex items-center gap-2 sm:gap-3 backdrop-blur-sm max-w-full sm:max-w-none"
                    >
                      <MapPin className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                      <span className="font-semibold text-xs sm:text-sm md:text-base truncate">
                        {selectedPlace}
                      </span>
                      <motion.button
                        onClick={handleResetMap}
                        whileHover={{ scale: 1.1, rotate: 180 }}
                        whileTap={{ scale: 0.9 }}
                        className="ml-1 sm:ml-2 p-1 sm:p-1.5 rounded-lg hover:bg-white/20 transition-colors flex-shrink-0"
                        title="Reset to hotel location"
                      >
                        <Navigation className="h-3 w-3 sm:h-4 sm:w-4" />
                      </motion.button>
                    </motion.div>
                  )}
                  <div className="flex gap-1.5 sm:gap-2 ml-auto sm:ml-auto">
                    <motion.button
                      onClick={() => setMapView('map')}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className={`p-2 sm:p-3 rounded-lg sm:rounded-xl transition-all ${
                        mapView === 'map'
                          ? 'bg-gold-600 text-white shadow-lg'
                          : 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800'
                      } shadow-lg`}
                      title="Map view"
                    >
                      <Map className="h-4 w-4 sm:h-5 sm:w-5" />
                    </motion.button>
                    <motion.button
                      onClick={() => setMapView('satellite')}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className={`p-2 sm:p-3 rounded-lg sm:rounded-xl transition-all ${
                        mapView === 'satellite'
                          ? 'bg-gold-600 text-white shadow-lg'
                          : 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-800'
                      } shadow-lg`}
                      title="Satellite view"
                    >
                      <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
                    </motion.button>
                    <motion.a
                      href={getStreetViewUrl(selectedPlace ? nearbyAttractions.find(a => a.name === selectedPlace)?.query : undefined)}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 sm:p-3 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-lg sm:rounded-xl shadow-lg hover:bg-white dark:hover:bg-gray-800 transition-colors"
                      title="Street View"
                    >
                      <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
                    </motion.a>
                    <motion.button
                      onClick={() => handleGetDirections(selectedPlace ? nearbyAttractions.find(a => a.name === selectedPlace)?.location : undefined)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 sm:p-3 bg-gradient-to-r from-gold-600 to-gold-500 text-white rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl transition-all"
                      title="Get Directions"
                    >
                      <Download className="h-4 w-4 sm:h-5 sm:w-5" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="bg-card p-8 rounded-3xl border-2 border-gold-200/30 dark:border-gold-800/30 shadow-xl">
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.5, type: 'spring' }}
                  className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-gold-500 to-gold-600 rounded-2xl mb-4 shadow-lg"
                >
                  <MapPin className="h-8 w-8 text-white" />
                </motion.div>
                <h3 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  Nearby Tourist & Important Places
                </h3>
                <p className="text-foreground/70 max-w-2xl mx-auto">
                  Click on any place to explore it on the map above
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {nearbyAttractions.map((attraction, index) => (
                  <motion.div
                    key={attraction.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.05, duration: 0.5 }}
                    onClick={() => handlePlaceClick(attraction)}
                    className={`relative p-4 sm:p-6 rounded-xl sm:rounded-2xl transition-all cursor-pointer group overflow-hidden ${
                      selectedPlace === attraction.name
                        ? 'bg-gradient-to-br from-gold-50 via-gold-100/50 to-gold-50 dark:from-gold-900/40 dark:via-gold-800/30 dark:to-gold-900/40 border-2 border-gold-500 shadow-xl scale-105'
                        : 'bg-gradient-to-br from-card to-muted/30 hover:from-muted/50 hover:to-muted/80 border-2 border-transparent hover:border-gold-300 dark:hover:border-gold-700 shadow-lg hover:shadow-xl'
                    }`}
                    whileHover={{ scale: selectedPlace === attraction.name ? 1.05 : 1.03, y: -4 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-gold-500/10 to-transparent rounded-bl-full" />
                    <div className="relative">
                      <div className="flex items-start gap-2 sm:gap-4 mb-2 sm:mb-3">
                        <div className="text-3xl sm:text-4xl flex-shrink-0 filter drop-shadow-lg">
                          {attraction.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-2 mb-1 sm:mb-2">
                            <h4 className={`font-bold text-sm sm:text-base group-hover:text-gold-600 transition-colors ${
                              selectedPlace === attraction.name ? 'text-gold-700 dark:text-gold-400' : ''
                            }`}>
                              {attraction.name}
                            </h4>
                            <span className="text-xs font-bold text-white bg-gradient-to-r from-gold-600 to-gold-500 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full whitespace-nowrap flex-shrink-0 shadow-md self-start sm:self-auto">
                              {attraction.distance}
                            </span>
                          </div>
                          <span className="inline-block text-xs font-semibold text-gold-600 bg-gold-100 dark:bg-gold-900/30 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full mb-2 sm:mb-3">
                            {attraction.category}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed mb-3 sm:mb-4 line-clamp-3">
                        {attraction.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <motion.button
                          onClick={(e) => {
                            e.stopPropagation()
                            handlePlaceClick(attraction)
                          }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 bg-gradient-to-r from-gold-600 to-gold-500 text-white py-2 sm:py-2.5 px-3 sm:px-4 rounded-lg font-semibold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-1.5 sm:gap-2"
                        >
                          <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span className="hidden sm:inline">View on Map</span>
                          <span className="sm:hidden">Map</span>
                        </motion.button>
                        <motion.button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleGetDirections(attraction.location)
                          }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 sm:p-2.5 bg-muted hover:bg-gold-600 hover:text-white rounded-lg transition-colors flex-shrink-0"
                          title="Get Directions"
                        >
                          <Navigation className="h-3 w-3 sm:h-4 sm:w-4" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}
