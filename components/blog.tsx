'use client'

// Blog & Travel Guides Section
// This component displays blog posts and travel guides related to Ghodegaon, Bhimashankar, and surrounding areas.
// It features animated cards with travel tips, local insights, and tourism information to help visitors plan their stay.

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react'

interface BlogPost {
  id: number
  title: string
  excerpt: string
  author: string
  date: string
  image: string
  category: string
  readTime: string
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Top 10 Things to Do Near Bhimashankar',
    excerpt: 'Discover the best attractions and activities near our hotel, including the famous Bhimashankar Jyotirlinga and other hidden gems.',
    author: 'Ashirwad Hotel',
    date: '2024-01-15',
    image: '/blog/blog-1.jpg',
    category: 'Travel Guide',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'A Complete Guide to Ghodegaon Tourism',
    excerpt: 'Explore the scenic beauty and rich heritage of Ghodegaon, from historic forts to natural wonders that make this region special.',
    author: 'Ashirwad Hotel',
    date: '2024-01-10',
    image: '/blog/blog-2.jpg',
    category: 'Local Guide',
    readTime: '7 min read',
  },
  {
    id: 3,
    title: 'Best Time to Visit Pune and Surrounding Areas',
    excerpt: 'Learn about the ideal seasons to visit, weather patterns, and what to expect during different times of the year for the perfect stay.',
    author: 'Ashirwad Hotel',
    date: '2024-01-05',
    image: '/blog/blog-3.jpg',
    category: 'Travel Tips',
    readTime: '4 min read',
  },
]

export function Blog() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 bg-gradient-to-b from-background via-muted/10 to-background"
      id="blog"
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
            <BookOpen className="h-10 w-10 text-gold-600" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Blog & Travel Guides
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Discover travel tips, local insights, and stories from Ghodegaon and surrounding areas
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6, type: 'spring' }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-card rounded-3xl overflow-hidden border-2 border-border shadow-xl hover:shadow-2xl transition-all group cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-gold-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {post.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-foreground/70 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between text-sm text-foreground/60 mb-4 pb-4 border-b border-border">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(post.date)}</span>
                    </div>
                  </div>
                  <span>{post.readTime}</span>
                </div>

                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-gold-600 font-semibold group/btn"
                >
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

