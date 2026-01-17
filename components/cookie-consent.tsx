'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { X, Cookie } from 'lucide-react'

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent')
    if (!consent) {
      setTimeout(() => setShowBanner(true), 1000)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted')
    setShowBanner(false)
  }

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined')
    setShowBanner(false)
  }

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-0 left-0 right-0 z-[100] p-4 sm:p-6"
        >
          <div className="max-w-6xl mx-auto bg-card border-2 border-border rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 backdrop-blur-xl">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="flex-shrink-0 w-12 h-12 bg-gold-100 dark:bg-gold-900/30 rounded-full flex items-center justify-center">
                  <Cookie className="h-6 w-6 text-gold-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-2">Cookie Consent</h3>
                  <p className="text-sm text-foreground/70 mb-2">
                    We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. 
                    By clicking "Accept All", you consent to our use of cookies.
                  </p>
                  <a
                    href="#"
                    className="text-sm text-gold-600 hover:underline"
                    onClick={(e) => {
                      e.preventDefault()
                      // Add privacy policy link here
                    }}
                  >
                    Learn more about our Cookie Policy
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto">
                <motion.button
                  onClick={handleDecline}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-sm font-medium"
                >
                  Decline
                </motion.button>
                <motion.button
                  onClick={handleAccept}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 bg-gradient-to-r from-gold-600 to-gold-500 text-white rounded-lg font-semibold text-sm shadow-lg hover:shadow-xl transition-shadow"
                >
                  Accept All
                </motion.button>
                <motion.button
                  onClick={handleAccept}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

