'use client'

import { motion } from 'framer-motion'
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo/ashootelFinalLogo.png"
                alt="Ashirwad Hotel Logo"
                className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-md"
              />
              <h3 className="text-2xl font-bold text-foreground">
              Hotel Ashirwad
              </h3>
            </div>
            <p className="text-foreground/70 mb-4">
              Experience unparalleled luxury and comfort in the heart of the
              city.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-2 rounded-lg bg-muted hover:bg-gold-600 hover:text-white transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#rooms"
                  className="text-foreground/70 hover:text-gold-600 transition-colors"
                >
                  Rooms & Suites
                </a>
              </li>
              <li>
                <a
                  href="#amenities"
                  className="text-foreground/70 hover:text-gold-600 transition-colors"
                >
                  Amenities
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="text-foreground/70 hover:text-gold-600 transition-colors"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-foreground/70 hover:text-gold-600 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 text-gold-600 flex-shrink-0 mt-0.5" />
                <span className="text-foreground/70">
                  Ghodegaon, Pune
                  <br />
                  Near Manchar & Bhimashankar
                  <br />
                  Maharashtra, India
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-2 text-gold-600 flex-shrink-0" />
                <div className="flex flex-col">
                  <a href="tel:+919130375375" className="text-foreground/70 hover:text-gold-600 transition-colors">+91-9130375375</a>
                  <a href="tel:+919738375375" className="text-foreground/70 hover:text-gold-600 transition-colors">+91-9738375375</a>
                </div>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-2 text-gold-600 flex-shrink-0" />
                <a href="mailto:hotelashirwadlodging@gmail.com" className="text-foreground/70 hover:text-gold-600 transition-colors break-all">hotelashirwadlodging@gmail.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Newsletter</h4>
            <p className="text-xs sm:text-sm text-foreground/70 mb-3 sm:mb-4">
              Subscribe to get special offers and updates.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-3 sm:px-4 py-2 text-sm sm:text-base rounded-lg sm:rounded-l-lg sm:rounded-r-none border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-gold-500"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gold-600 text-white px-4 sm:px-6 py-2 rounded-lg sm:rounded-r-lg sm:rounded-l-none font-semibold text-sm sm:text-base whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <p className="text-foreground/70">
              © {new Date().getFullYear()} Ashirwad Hotel. All rights reserved.
            </p>
            <motion.div
              className="flex items-center gap-2 text-foreground/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span>Developed and maintained by</span>
              <motion.a
                href="https://naliniudyogsamuh.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-600 hover:text-gold-500 font-semibold transition-colors underline decoration-gold-600/30 hover:decoration-gold-500/50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Nalini Udyog Samuh
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  )
}

