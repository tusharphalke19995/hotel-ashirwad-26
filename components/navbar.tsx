'use client'

import { useState, useEffect } from 'react'
import { Moon, Sun, Menu, X, Sparkles, MessageCircle, Calendar, ArrowRight, Zap } from 'lucide-react'
import { useTheme } from 'next-themes'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Rooms', href: '#rooms' },
  { name: 'Amenities', href: '#amenities' },
  // { name: 'Offers', href: '#offers' },
  // { name: 'Dining', href: '#dining' },
  // { name: 'Events', href: '#events' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Videos', href: '#videos' },
  { name: 'Location', href: '#location' },
  // { name: 'FAQ', href: '#faq' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const { theme, setTheme } = useTheme()
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 50)
  })

  useEffect(() => {
    setMounted(true)
    
    // Update active section on scroll
    const handleScroll = () => {
      const sections = navItems.map(item => item.href.substring(1))
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      setActiveSection(current ? `#${current}` : '')
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!mounted) return null

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-background/80 dark:bg-background/90 backdrop-blur-xl shadow-2xl border-b border-border/50'
          : 'bg-transparent'
      )}
    >
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-foreground/5 via-transparent to-foreground/5 pointer-events-none"
        animate={{
          opacity: scrolled ? 0.2 : 0.05,
        }}
        transition={{ duration: 0.5 }}
      />

      {/* Mountain Silhouette Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <svg
          className="absolute bottom-0 left-0 w-full h-32 md:h-40"
          viewBox="0 0 1200 200"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Mountain Range 1 */}
          <motion.path
            d="M0,200 L0,120 Q150,80 300,120 T600,100 T900,110 T1200,90 L1200,200 Z"
            fill="url(#mountainGradient1)"
            animate={{
              d: [
                "M0,200 L0,120 Q150,80 300,120 T600,100 T900,110 T1200,90 L1200,200 Z",
                "M0,200 L0,125 Q150,85 300,125 T600,105 T900,115 T1200,95 L1200,200 Z",
                "M0,200 L0,120 Q150,80 300,120 T600,100 T900,110 T1200,90 L1200,200 Z",
              ],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          {/* Mountain Range 2 (behind) */}
          <motion.path
            d="M0,200 L0,140 Q200,100 400,140 T800,120 T1200,130 L1200,200 Z"
            fill="url(#mountainGradient2)"
            opacity="0.6"
            animate={{
              d: [
                "M0,200 L0,140 Q200,100 400,140 T800,120 T1200,130 L1200,200 Z",
                "M0,200 L0,145 Q200,105 400,145 T800,125 T1200,135 L1200,200 Z",
                "M0,200 L0,140 Q200,100 400,140 T800,120 T1200,130 L1200,200 Z",
              ],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />
          {/* Mountain Range 3 (far back) */}
          <motion.path
            d="M0,200 L0,160 Q250,120 500,160 T1000,140 T1200,150 L1200,200 Z"
            fill="url(#mountainGradient3)"
            opacity="0.4"
            animate={{
              d: [
                "M0,200 L0,160 Q250,120 500,160 T1000,140 T1200,150 L1200,200 Z",
                "M0,200 L0,165 Q250,125 500,165 T1000,145 T1200,155 L1200,200 Z",
                "M0,200 L0,160 Q250,120 500,160 T1000,140 T1200,150 L1200,200 Z",
              ],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
          />
          <defs>
            <linearGradient id="mountainGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="mountainGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="mountainGradient3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.15" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <motion.a
            href="#"
            className="relative group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <div className="flex items-center gap-3">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative w-12 h-12 md:w-16 md:h-16 flex items-center justify-center">
                  <img
                    src="/logo/ashootelFinalLogo.png"
                    alt="Ashirwad Hotel Logo"
                    className="w-full h-full object-contain drop-shadow-lg"
                  />
                </div>
              </motion.div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-bold text-foreground leading-tight">
                Hotel Ashirwad
                </span>
              </div>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item, index) => {
              const isActive = activeSection === item.href
              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'relative px-4 py-2 rounded-lg font-medium transition-all duration-300',
                    isActive
                      ? 'text-gold-600 dark:text-gold-400'
                      : 'text-foreground/70 hover:text-foreground'
                  )}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -2 }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 bg-gradient-to-r from-gold-500/20 to-gold-600/20 rounded-lg border border-gold-500/30"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                  {isActive && (
                    <motion.div
                      className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-gold-600 rounded-full"
                      layoutId="activeDot"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </motion.a>
              )
            })}
            
            {/* Book Your Stay Button */}
            <a
              href="#rooms"
              className="ml-4"
            >
              <button
                className="px-5 py-2.5 rounded-lg font-medium text-sm md:text-base bg-gold-600 hover:bg-gold-700 text-white shadow-md hover:shadow-lg transition-colors duration-200 flex items-center gap-2"
              >
                <Calendar className="h-4 w-4 md:h-5 md:w-5" />
                <span className="hidden sm:inline">Book Your Stay</span>
                <span className="sm:hidden">Book Now</span>
                <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
              </button>
            </a>

            {/* WhatsApp & Theme Toggle */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="ml-2 pl-2 border-l border-border flex items-center gap-3"
            >
              {/* WhatsApp Button */}
              <motion.a
                href="https://wa.me/919130375375"
                target="_blank"
                rel="noopener noreferrer"
                className="relative p-2.5 rounded-xl bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 transition-all border border-green-400/30 shadow-lg hover:shadow-xl group"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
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
                  className="absolute inset-0 bg-green-400 rounded-xl opacity-50 blur-md"
                />
                <MessageCircle className="h-5 w-5 text-white relative z-10" />
              </motion.a>

              {/* Theme Toggle */}
              <motion.button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="relative p-2.5 rounded-xl bg-gradient-to-br from-muted to-muted/50 hover:from-gold-500/10 hover:to-gold-600/10 transition-all border border-border hover:border-gold-500/30"
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
              >
                <AnimatePresence mode="wait">
                  {theme === 'dark' ? (
                    <motion.div
                      key="sun"
                      initial={{ opacity: 0, rotate: -90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: 90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Sun className="h-5 w-5 text-gold-600" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ opacity: 0, rotate: 90 }}
                      animate={{ opacity: 1, rotate: 0 }}
                      exit={{ opacity: 0, rotate: -90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Moon className="h-5 w-5 text-foreground/70" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            {/* Book Your Stay Button - Mobile */}
            <a
              href="#rooms"
              className="relative"
            >
              <button
                className="px-3 py-2 rounded-lg font-medium text-xs bg-gold-600 hover:bg-gold-700 text-white shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-1.5"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Book</span>
              </button>
            </a>

            {/* WhatsApp Button */}
            <motion.a
              href="https://wa.me/919130375375"
              target="_blank"
              rel="noopener noreferrer"
              className="relative p-2.5 rounded-xl bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 transition-all border border-green-400/30 shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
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
                className="absolute inset-0 bg-green-400 rounded-xl opacity-50 blur-md"
              />
              <MessageCircle className="h-5 w-5 text-white relative z-10" />
            </motion.a>

            <motion.button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2.5 rounded-xl bg-muted/50 hover:bg-gold-500/10 transition-colors border border-border"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5 text-gold-600" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </motion.button>
            <motion.button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-muted/50 hover:bg-gold-500/10 transition-colors border border-border relative"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <AnimatePresence mode="wait">
                {mobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="h-6 w-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="h-6 w-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-20 right-0 bottom-0 w-80 max-w-[85vw] bg-background/95 backdrop-blur-xl border-l border-gold-500/20 shadow-2xl z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6 space-y-2">
                {/* Book Your Stay Button in Mobile Menu */}
                <a
                  href="#rooms"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block mb-4"
                >
                  <button
                    className="w-full px-6 py-3.5 rounded-lg font-medium text-base bg-gold-600 hover:bg-gold-700 text-white shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
                  >
                    <Calendar className="h-5 w-5" />
                    <span>Book Your Stay</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </a>

                {navItems.map((item, index) => {
                  const isActive = activeSection === item.href
                  return (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (index + 1) * 0.1 }}
                      className={cn(
                        'block px-4 py-3 rounded-xl font-medium transition-all relative group',
                        isActive
                          ? 'bg-gradient-to-r from-gold-500/20 to-gold-600/20 text-gold-600 border border-gold-500/30'
                          : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                      )}
                      whileHover={{ x: 4 }}
                    >
                      <span className="relative z-10 flex items-center justify-between">
                        <span>{item.name}</span>
                        {isActive && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-2 h-2 bg-gold-600 rounded-full"
                          />
                        )}
                      </span>
                    </motion.a>
                  )
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
