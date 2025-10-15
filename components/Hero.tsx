'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'
import { useState, useEffect } from 'react'

// Predefined positions to avoid random values during hydration
const predefinedPositions = [
  { x: -20, y: -15 },
  { x: 25, y: -10 },
  { x: -35, y: 20 },
  { x: 15, y: 25 }
]

const floatingShapes = [
  { delay: 0, duration: 6, size: 'w-4 h-4' },
  { delay: 1, duration: 8, size: 'w-6 h-6' },
  { delay: 2, duration: 10, size: 'w-3 h-3' },
  { delay: 3, duration: 7, size: 'w-5 h-5' },
]

export default function Hero() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0">
        {floatingShapes.map((shape, index) => (
          <motion.div
            key={index}
            className={`absolute ${shape.size} bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-xl`}
            initial={{
              x: predefinedPositions[index].x,
              y: predefinedPositions[index].y,
            }}
            animate={isClient ? {
              x: [predefinedPositions[index].x, predefinedPositions[index].x + 30, predefinedPositions[index].x - 20],
              y: [predefinedPositions[index].y, predefinedPositions[index].y + 20, predefinedPositions[index].y - 15],
            } : undefined}
            transition={{
              duration: shape.duration,
              delay: shape.delay,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
            className="inline-flex items-center space-x-2 mb-6"
          >
            <Sparkles className="w-6 h-6 text-purple-400" />
            <span className="text-sm uppercase tracking-widest text-purple-400">
              Creative Agency
            </span>
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="text-gradient font-playfair block">
              Bringing
            </span>
            <span className="text-white font-playfair block">
              Dreams to Life
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            We transform visionary ideas into extraordinary digital experiences. 
            Where creativity meets technology, magic happens.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white shadow-2xl hover:shadow-purple-500/25 transition-all duration-300"
            >
              Start Your Project
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass-effect rounded-full font-semibold text-white hover:bg-white/20 transition-all duration-300"
            >
              View Our Work
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="w-6 h-6 text-gray-400" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}