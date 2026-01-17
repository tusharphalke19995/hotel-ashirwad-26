'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
  category: string
}

const faqs: FAQItem[] = [
  {
    question: 'What are your check-in and check-out times?',
    answer: 'Check-in time is from 2:00 PM onwards, and check-out time is until 12:00 PM. Early check-in and late check-out can be arranged subject to availability and may incur additional charges.',
    category: 'Booking',
  },
  {
    question: 'Do you offer free cancellation?',
    answer: 'Yes, we offer free cancellation up to 48 hours before your scheduled arrival date. Cancellations made within 48 hours may be subject to charges. Please refer to your booking confirmation for specific terms.',
    category: 'Booking',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, MasterCard, American Express), debit cards, UPI, net banking, and cash payments. A valid credit card may be required at check-in for incidentals.',
    category: 'Payment',
  },
  {
    question: 'Is parking available?',
    answer: 'Yes, we provide complimentary valet parking for all our guests. The parking area is secure and monitored 24/7.',
    category: 'Amenities',
  },
  {
    question: 'Do you have WiFi?',
    answer: 'Yes, we provide free high-speed WiFi throughout the hotel, including all rooms, lobby, and common areas. The WiFi password will be provided at check-in.',
    category: 'Amenities',
  },
  {
    question: 'Are pets allowed?',
    answer: 'We welcome well-behaved pets. Please inform us in advance, and there may be additional charges. Pets must be kept on a leash in public areas.',
    category: 'Policies',
  },
  {
    question: 'Do you have a restaurant?',
    answer: 'Yes, we have an award-winning restaurant serving local and international cuisine. We also offer 24/7 room service. Restaurant hours and menu details are available at the front desk.',
    category: 'Dining',
  },
  {
    question: 'Is the hotel accessible for guests with disabilities?',
    answer: 'Yes, our hotel is fully accessible with wheelchair ramps, accessible rooms, and facilities designed to accommodate guests with disabilities. Please inform us of any special requirements when booking.',
    category: 'Accessibility',
  },
  {
    question: 'How far is the hotel from Bhimashankar?',
    answer: 'Ashirwad Hotel is located approximately 25-30 km from Bhimashankar Jyotirlinga. We can arrange transportation for our guests upon request.',
    category: 'Location',
  },
  {
    question: 'Do you offer airport transfers?',
    answer: 'Yes, we can arrange airport transfers and local transportation services. Please contact our concierge in advance to make arrangements. Charges may apply.',
    category: 'Services',
  },
  {
    question: 'Is there a spa or wellness center?',
    answer: 'Yes, we have a full-service spa and wellness center offering various treatments, massages, and relaxation services. Appointments can be made through our front desk or concierge.',
    category: 'Amenities',
  },
  {
    question: 'Can I host events or weddings at the hotel?',
    answer: 'Absolutely! We have event spaces and banquet halls suitable for weddings, conferences, and other events. Please contact our events team for packages and availability.',
    category: 'Events',
  },
]

const categories = ['All', 'Booking', 'Payment', 'Amenities', 'Policies', 'Dining', 'Location', 'Services', 'Events', 'Accessibility']

export function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredFAQs = selectedCategory === 'All' 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory)

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-background via-muted/10 to-background"
      id="faq"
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
            <HelpCircle className="h-10 w-10 text-gold-600" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Find answers to common questions about your stay at Ashirwad Hotel
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => {
                setSelectedCategory(category)
                setOpenIndex(null)
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-full font-semibold text-sm transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-gold-600 to-gold-500 text-white shadow-lg'
                  : 'bg-card text-foreground/70 hover:bg-muted border border-border'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFAQs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.05, duration: 0.6 }}
                className="bg-card rounded-2xl border border-border shadow-lg overflow-hidden"
              >
                <motion.button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                  whileHover={{ x: 4 }}
                >
                  <div className="flex items-start gap-4 flex-1">
                    <span className="text-xs font-semibold text-gold-600 bg-gold-100 dark:bg-gold-900/30 px-3 py-1 rounded-full whitespace-nowrap">
                      {faq.category}
                    </span>
                    <h3 className="text-lg font-semibold flex-1">{faq.question}</h3>
                  </div>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 ml-4"
                  >
                    <ChevronDown className="h-5 w-5 text-foreground/70" />
                  </motion.div>
                </motion.button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-0 text-foreground/80 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

