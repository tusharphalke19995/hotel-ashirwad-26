'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Play, X, Clock, Eye, Share2, Download, Sparkles, Filter, Grid3x3, List, Volume2, VolumeX, Maximize2, Heart, Bookmark } from 'lucide-react'

const videos = [
  {
    id: 1,
    title: 'Hotel Tour',
    description: 'Take a virtual tour of our luxurious hotel and facilities',
    thumbnail: '/slider/banner-2.jpg',
    videoUrl: '/vidoes/as1.mp4',
    category: 'Tour',
    duration: '3:45',
    views: '12.5K',
  },
  {
    id: 2,
    title: 'Room Experience',
    description: 'Experience the comfort and luxury of our premium rooms',
    thumbnail: '/slider/abouthotel.jpeg',
    videoUrl: '/vidoes/as2.mp4',
    category: 'Rooms',
    duration: '2:30',
    views: '8.2K',
  },
  {
    id: 3,
    title: 'Dining Experience',
    description: 'Savor the flavors of our exquisite cuisine and dining ambiance',
    thumbnail: '/slider/abouthotel.jpeg',
    videoUrl: '/vidoes/as3.mp4',
    category: 'Dining',
    duration: '4:15',
    views: '15.3K',
  },
]

type ViewMode = 'grid' | 'list'
type FilterType = 'all' | string

export function VideoSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedVideo, setSelectedVideo] = useState<typeof videos[0] | null>(null)
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [filter, setFilter] = useState<FilterType>('all')
  const [isMuted, setIsMuted] = useState(true)
  const [videoProgress, setVideoProgress] = useState<{ [key: number]: number }>({})
  const [isPlaying, setIsPlaying] = useState<{ [key: number]: boolean }>({})

  const categories = ['all', ...Array.from(new Set(videos.map(v => v.category)))]

  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isFullscreen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        closeVideo()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isFullscreen])

  const handleVideoClick = (video: typeof videos[0]) => {
    setSelectedVideo(video)
    setIsFullscreen(true)
  }

  const closeVideo = () => {
    setSelectedVideo(null)
    setIsFullscreen(false)
  }

  const handleShare = async (video: typeof videos[0]) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: video.title,
          text: video.description,
          url: window.location.href + '#videos',
        })
      } catch (error) {
        console.error('Share failed:', error)
      }
    } else {
      navigator.clipboard.writeText(window.location.href + '#videos')
      alert('Link copied to clipboard!')
    }
  }

  const filteredVideos = filter === 'all' 
    ? videos 
    : videos.filter(v => v.category === filter)

  const handleVideoHover = (videoId: number) => {
    setHoveredVideo(videoId)
  }

  const handleVideoLeave = (videoId: number) => {
    setHoveredVideo(null)
    setIsPlaying(prev => ({ ...prev, [videoId]: false }))
  }

  useEffect(() => {
    if (hoveredVideo) {
      const timer = setTimeout(() => {
        setIsPlaying(prev => ({ ...prev, [hoveredVideo]: true }))
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [hoveredVideo])

  return (
    <>
      <section
        ref={ref}
        className="py-20 md:py-32 bg-gradient-to-b from-background via-muted/10 to-background relative overflow-hidden"
        id="videos"
      >
        {/* Animated background elements */}
        <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 via-transparent to-gold-500/5 pointer-events-none" />
        <motion.div
          className="absolute top-20 right-10 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            repeat: Infinity,
            duration: 8,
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
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-gold-500 via-gold-600 to-gold-700 rounded-full mb-6 shadow-2xl relative"
            >
              <motion.div
                className="absolute inset-0 bg-gold-400 rounded-full blur-xl opacity-50"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: 'easeInOut',
                }}
              />
              <Play className="h-10 w-10 text-white fill-white ml-1 relative z-10" />
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Video Gallery
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Experience our hotel through immersive video tours and showcases
            </p>
          </motion.div>

          {/* Filter and View Mode Controls */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8"
          >
            {/* Category Filters */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <Filter className="h-4 w-4 text-foreground/60" />
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setFilter(category)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                    filter === category
                      ? 'bg-gradient-to-r from-gold-600 to-gold-500 text-white shadow-lg'
                      : 'bg-muted text-foreground/70 hover:bg-muted/80'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </motion.button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 bg-muted rounded-full p-1">
              <motion.button
                onClick={() => setViewMode('grid')}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`p-2 rounded-full transition-all ${
                  viewMode === 'grid'
                    ? 'bg-gold-600 text-white shadow-md'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                <Grid3x3 className="h-4 w-4" />
              </motion.button>
              <motion.button
                onClick={() => setViewMode('list')}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`p-2 rounded-full transition-all ${
                  viewMode === 'list'
                    ? 'bg-gold-600 text-white shadow-md'
                    : 'text-foreground/60 hover:text-foreground'
                }`}
              >
                <List className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>

          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
            : "flex flex-col gap-6"
          }>
            {filteredVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ 
                  delay: index * 0.1, 
                  duration: 0.6,
                  type: 'spring',
                  stiffness: 100,
                }}
                onMouseEnter={() => handleVideoHover(video.id)}
                onMouseLeave={() => handleVideoLeave(video.id)}
                onClick={() => handleVideoClick(video)}
                className={`group relative cursor-pointer rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all border border-border/50 backdrop-blur-sm bg-gradient-to-br from-card via-card to-card/95 ${
                  viewMode === 'list' ? 'flex flex-col sm:flex-row' : ''
                }`}
              >
                <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-full sm:w-1/3 aspect-video' : 'aspect-video'}`}>
                  {/* Video Preview on Hover */}
                  {hoveredVideo === video.id && isPlaying[video.id] && video.videoUrl.endsWith('.mp4') && (
                    <motion.video
                      src={video.videoUrl}
                      className="absolute inset-0 w-full h-full object-cover z-10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      muted={isMuted}
                      loop
                      playsInline
                      autoPlay
                      onTimeUpdate={(e) => {
                        const videoEl = e.currentTarget
                        if (videoEl.duration) {
                          const progress = (videoEl.currentTime / videoEl.duration) * 100
                          setVideoProgress(prev => ({ ...prev, [video.id]: progress }))
                        }
                      }}
                      onLoadedMetadata={(e) => {
                        const videoEl = e.currentTarget
                        if (videoEl.duration) {
                          videoEl.currentTime = Math.min(videoEl.duration * 0.1, 5) // Start at 10% or 5 seconds
                        }
                      }}
                    />
                  )}
                  
                  <motion.img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover"
                    animate={{
                      scale: hoveredVideo === video.id ? 1.15 : 1,
                      opacity: hoveredVideo === video.id && isPlaying[video.id] ? 0 : 1,
                    }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                  />
                  
                  {/* Animated gradient overlay */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"
                    animate={{
                      opacity: hoveredVideo === video.id ? 0.9 : 0.7,
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Shimmer effect on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent z-20"
                    initial={{ x: '-100%' }}
                    animate={{
                      x: hoveredVideo === video.id ? '100%' : '-100%',
                    }}
                    transition={{ 
                      duration: 0.8, 
                      ease: 'easeInOut',
                      repeat: hoveredVideo === video.id ? Infinity : 0,
                      repeatDelay: 1
                    }}
                  />

                  {/* Progress bar for video preview */}
                  {hoveredVideo === video.id && isPlaying[video.id] && (
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-1 bg-white/30 z-30"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                    >
                      <motion.div
                        className="h-full bg-gold-500"
                        style={{ width: `${videoProgress[video.id] || 0}%` }}
                        transition={{ duration: 0.1 }}
                      />
                    </motion.div>
                  )}

                  {/* Play Button with pulse animation */}
                  <div className="absolute inset-0 flex items-center justify-center z-20">
                    <motion.div
                      className="relative"
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {/* Pulsing rings */}
                      {hoveredVideo === video.id && (
                        <>
                          <motion.div
                            className="absolute inset-0 border-4 border-gold-500/40 rounded-full"
                            animate={{
                              scale: [1, 1.5, 1],
                              opacity: [0.6, 0, 0.6],
                            }}
                            transition={{
                              repeat: Infinity,
                              duration: 2,
                              ease: 'easeOut',
                            }}
                          />
                          <motion.div
                            className="absolute inset-0 border-4 border-gold-400/30 rounded-full"
                            animate={{
                              scale: [1, 1.8, 1],
                              opacity: [0.4, 0, 0.4],
                            }}
                            transition={{
                              repeat: Infinity,
                              duration: 2,
                              delay: 0.3,
                              ease: 'easeOut',
                            }}
                          />
                          <motion.div
                            className="absolute inset-0 border-4 border-gold-300/20 rounded-full"
                            animate={{
                              scale: [1, 2.1, 1],
                              opacity: [0.2, 0, 0.2],
                            }}
                            transition={{
                              repeat: Infinity,
                              duration: 2,
                              delay: 0.6,
                              ease: 'easeOut',
                            }}
                          />
                        </>
                      )}
                      <motion.div
                        className="w-20 h-20 bg-gradient-to-br from-white via-white/95 to-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-2xl relative z-10 border-2 border-gold-500/20"
                        animate={{
                          boxShadow: hoveredVideo === video.id
                            ? [
                                '0 0 0 0 rgba(245, 158, 11, 0.6)',
                                '0 0 0 25px rgba(245, 158, 11, 0)',
                              ]
                            : '0 20px 60px rgba(0, 0, 0, 0.5)',
                          scale: hoveredVideo === video.id ? [1, 1.05, 1] : 1,
                        }}
                        transition={{
                          boxShadow: {
                            repeat: hoveredVideo === video.id ? Infinity : 0,
                            duration: 1.5,
                            ease: 'easeOut',
                          },
                          scale: {
                            repeat: hoveredVideo === video.id ? Infinity : 0,
                            duration: 2,
                            ease: 'easeInOut',
                          },
                        }}
                      >
                        <Play className="h-10 w-10 text-gold-600 fill-gold-600 ml-1 drop-shadow-lg" />
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Category Badge */}
                  <motion.div
                    className="absolute top-4 left-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{ delay: index * 0.15 + 0.3 }}
                  >
                    <span className="bg-gradient-to-r from-gold-600 to-gold-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm">
                      {video.category}
                    </span>
                  </motion.div>

                  {/* Duration Badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg">
                    <Clock className="h-3 w-3 text-white" />
                    <span className="text-white text-xs font-semibold">
                      {video.duration}
                    </span>
                  </div>

                  {/* Video Info */}
                  <motion.div
                    className={`absolute bottom-0 left-0 right-0 p-6 z-20 ${
                      viewMode === 'list' ? 'relative bg-gradient-to-t from-black/95 to-transparent' : ''
                    }`}
                    animate={{
                      y: hoveredVideo === video.id ? 0 : 10,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="text-white font-bold text-lg mb-2 drop-shadow-lg">
                      {video.title}
                    </h3>
                    <p className="text-white/90 text-sm mb-3 line-clamp-2 drop-shadow-md">
                      {video.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-white/70 text-xs">
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          <span>{video.views}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          <span>{video.duration}</span>
                        </div>
                      </div>
                      {/* Action buttons on hover */}
                      <motion.div
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{
                          opacity: hoveredVideo === video.id ? 1 : 0,
                          x: hoveredVideo === video.id ? 0 : 20,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <motion.button
                          onClick={(e) => {
                            e.stopPropagation()
                            setIsMuted(!isMuted)
                          }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full transition-colors"
                        >
                          {isMuted ? (
                            <VolumeX className="h-3 w-3 text-white" />
                          ) : (
                            <Volume2 className="h-3 w-3 text-white" />
                          )}
                        </motion.button>
                        <motion.button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleShare(video)
                          }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-1.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full transition-colors"
                        >
                          <Share2 className="h-3 w-3 text-white" />
                        </motion.button>
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Fullscreen Video Modal */}
      <AnimatePresence>
        {isFullscreen && selectedVideo && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeVideo}
              className="fixed inset-0 bg-black/95 backdrop-blur-md z-[100]"
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-4 md:inset-8 lg:inset-16 z-[100] flex items-center justify-center"
              onClick={(e) => {
                if (e.target === e.currentTarget) closeVideo()
              }}
            >
              <div className="relative w-full h-full max-w-7xl mx-auto bg-black rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
                <motion.button
                  onClick={closeVideo}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="absolute top-3 right-3 sm:top-6 sm:right-6 z-20 w-10 h-10 sm:w-14 sm:h-14 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl hover:bg-white dark:hover:bg-gray-800 transition-colors"
                >
                  <X className="h-5 w-5 sm:h-7 sm:w-7" />
                </motion.button>

                <div className="relative w-full h-full aspect-video bg-black">
                  {selectedVideo.videoUrl.endsWith('.mp4') ? (
                    <video
                      key={selectedVideo.id}
                      src={selectedVideo.videoUrl}
                      className="w-full h-full"
                      controls
                      autoPlay
                      playsInline
                      muted={isMuted}
                    >
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <iframe
                      key={selectedVideo.id}
                      src={`${selectedVideo.videoUrl}?autoplay=1&rel=0&modestbranding=1&mute=${isMuted ? 1 : 0}`}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      title={selectedVideo.title}
                    />
                  )}
                  
                  {/* Video Controls Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute top-4 left-4 flex items-center gap-2 z-10"
                  >
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation()
                        setIsMuted(!isMuted)
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-black/60 hover:bg-black/80 backdrop-blur-sm rounded-full transition-colors"
                    >
                      {isMuted ? (
                        <VolumeX className="h-5 w-5 text-white" />
                      ) : (
                        <Volume2 className="h-5 w-5 text-white" />
                      )}
                    </motion.button>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent p-4 sm:p-6 md:p-8"
                >
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-1 sm:mb-2">
                        {selectedVideo.title}
                      </h3>
                      <p className="text-white/80 mb-2 sm:mb-4 text-sm sm:text-base">
                        {selectedVideo.description}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-white/70 text-xs sm:text-sm">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span>{selectedVideo.views} views</span>
                        </div>
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span>{selectedVideo.duration}</span>
                        </div>
                      </div>
                    </div>
                    <motion.button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleShare(selectedVideo)
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 sm:p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl transition-colors flex-shrink-0"
                      title="Share video"
                    >
                      <Share2 className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
