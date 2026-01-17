'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Abhijeet Nalawade',
    customer: 'Customer',
    review: 'Delicious and Affordable Lunch at Hotel Ashirwad! My wife and I had lunch at Hotel Ashirwad today and were thoroughly impressed. We ordered Masala Papad, Shev Bhaji, and Butter Roti, and every single dish was absolutely amazing and delicious. The flavors were incredible, and the quality of the food was top-notch. What truly surprised us was the incredibly affordable price point. For the quality and taste, it was an absolute steal. Highly recommend! If you\'re looking for a delicious and budget-friendly meal, Hotel Ashirwad is a must-try!',
    imgSrc: '/short/fr_as6.jpeg',
    alt: 'Abhijeet Nalawade',
    rating: 5,
  },
  {
    name: 'Mitesh Kharpude',
    customer: 'Customer',
    review: 'You will love the atmosphere more in monsoon, must try their misal it was served piping hot, spicy yet tasty!',
    imgSrc: '/short/fr_as6.jpeg',
    alt: 'Mitesh Kharpude',
    rating: 4,
  },
  {
    name: 'Swati B',
    customer: 'Customer',
    review: 'I recently had misal at Ashirwad, and it was a delightful experience! The spicy curry (kat) had a rich flavor that hit just the right notes. The combination of sprouts, farsan, and fresh garnishes like onions, coriander, and a squeeze of green lemon created a perfect balance of taste and texture. Service is quick and respectful.',
    imgSrc: '/short/fr_as6.jpeg',
    alt: 'Swati B',
    rating: 5,
  },
  {
    name: 'Dr. Mohina S Kulkarni',
    customer: 'Customer',
    review: 'Shraddha the owner along with son harshad welcomed us with a smile. Amol the attendant was superb. Palak paneer was super. Dal Khichdi tickled the taste buds. Humble atmosphere. Rotis service hot and prompt. Onion..lemon tasted fresh. Finger bowls provided..will recommend it to visitors of Bhimashankar temple.',
    imgSrc: '/short/fr_as6.jpeg',
    alt: 'Dr. Mohina S Kulkarni',
    rating: 5,
  },
  {
    name: 'Dinesh Kumar Gupta',
    customer: 'Customer',
    review: 'Nice tasty food with reasonable price, not any other restaurants like this in way to bheemashankar jyotirlinga... Thanks.',
    imgSrc: '/short/fr_as6.jpeg',
    alt: 'Dinesh Kumar Gupta',
    rating: 4,
  },
  {
    name: 'Yogeh Kale',
    customer: 'Customer',
    review: 'It\'s very good place at Ghodegaon for breakfast, lunch and dinner. They have speciality in Misal pav. You must try this once you visit Ghodegaon. I must tell you will actually love it. It\'s actually spicy so you will enjoy if you like spicy food. But don\'t worry if you don\'t eat spicy because they also serve curd with it. So the people who don\'t eat spicy can also enjoy this menu.',
    imgSrc: '/short/fr_as6.jpeg',
    alt: 'Yogeh Kale',
    rating: 4,
  },
  {
    name: 'Pavan Lilhare',
    customer: 'Customer',
    review: 'Pure veg. Dear tourist\'s visit this place for quality food if you want taste is good and price is also low as per my knowledge. This is the last place to eat good food while driving through bhimashankar way. Decision is your\'s. Happy journey. Har har mahadev.',
    imgSrc: '/short/fr_as6.jpeg',
    alt: 'Pavan Lilhare',
    rating: 5,
  },
  {
    name: 'Sachin Talekar',
    customer: 'Customer',
    review: 'Excellent Service, ample space for parking the vehicle, staff is too polite and supportive, minimal waiting time after order. Food is delicious and tasty. I would refer this hotel to enjoy delicious taste of misal paav.',
    imgSrc: '/short/fr_as6.jpeg',
    alt: 'Sachin Talekar',
    rating: 5,
  },
  {
    name: 'Varun Pandey',
    customer: 'Customer',
    review: 'Very good food and services. The staff is good in Behaviour. The restaurant is cleaned. I have ordered kaju panner masala and dal tadka both very tasty and the best part is very fast service. I will visit again. Good job.',
    imgSrc: '/short/fr_as6.jpeg',
    alt: 'Varun Pandey',
    rating: 4,
  },
  {
    name: 'Ganesh Gavhane',
    customer: 'Customer',
    review: 'You find fantastic dishes for Nashta, Lunch and Dinner... Special Dish in Nashta is Misal Paav, actually it\'s a great test here...and you find a Veg Dishes for Lunch and Dinner...You surely try here is Paneer Chilli and Veg Biryani...other dishes also fantastic...',
    imgSrc: '/short/fr_as6.jpeg',
    alt: 'Ganesh Gavhane',
    rating: 5,
  },
  {
    name: 'Tejas Pingale',
    customer: 'Customer',
    review: 'Great place to eat for vegetarians with family or friends. You can enjoy tasty \'Misal\' here. Must visit when you\'re passing.',
    imgSrc: '/short/fr_as6.jpeg',
    alt: 'Tejas Pingale',
    rating: 4,
  },
  {
    name: 'KETAN DAREKAR',
    customer: 'Customer',
    review: 'Greate quality food with affordable price, must visit if u r going to bhimashankar jyotirling temple.',
    imgSrc: '/short/fr_as6.jpeg',
    alt: 'KETAN DAREKAR',
    rating: 5,
  },
]

export function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-background"
      id="testimonials"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Guest Testimonials
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            See what our guests have to say about their experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-card p-6 md:p-8 rounded-2xl border border-border shadow-lg hover:shadow-xl transition-all relative group"
            >
              <Quote className="absolute top-4 right-4 md:top-6 md:right-6 h-10 w-10 md:h-12 md:w-12 text-gold-600/20 group-hover:text-gold-600/30 transition-colors" />
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 md:h-5 md:w-5 ${
                      i < testimonial.rating
                        ? 'fill-gold-600 text-gold-600'
                        : 'fill-gray-300 text-gray-300 dark:fill-gray-700 dark:text-gray-700'
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm md:text-base text-foreground/80 mb-6 leading-relaxed relative z-10 line-clamp-6">
                "{testimonial.review}"
              </p>
              <div className="flex items-center pt-4 border-t border-border">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden mr-3 md:mr-4 bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center flex-shrink-0">
                  <img
                    src={testimonial.imgSrc}
                    alt={testimonial.alt}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      target.parentElement!.innerHTML = `<span class="text-white font-bold text-lg">${testimonial.name.charAt(0)}</span>`
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm md:text-base truncate">{testimonial.name}</div>
                  <div className="text-xs md:text-sm text-foreground/70">
                    {testimonial.customer}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

