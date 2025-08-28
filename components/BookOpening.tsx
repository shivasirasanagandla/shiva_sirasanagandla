'use client'

import { motion } from 'framer-motion'
import { BookOpen, Sparkles } from 'lucide-react'

export default function BookOpening() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 overflow-hidden"
      style={{ perspective: '1000px' }}
    >
      {/* Background particles */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Realistic 3D Book */}
      <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
        {/* Book Base/Spine */}
        <div className="absolute w-96 h-64 bg-gradient-to-r from-primary-800 to-primary-700 rounded-r-lg shadow-2xl"
             style={{ transform: 'rotateY(-5deg) translateZ(-10px)' }} />
        
        {/* Left Page (Back Cover) */}
        <motion.div
          className="absolute w-96 h-64 bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg shadow-xl border border-primary-200"
          style={{ 
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden'
          }}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: -180 }}
          transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg opacity-50" />
        </motion.div>

        {/* Right Page (Front Cover) */}
        <motion.div
          className="relative w-96 h-64 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg shadow-2xl border border-primary-500"
          style={{ 
            transformOrigin: 'right center',
            transformStyle: 'preserve-3d'
          }}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: 180 }}
          transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
        >
          {/* Book Cover Content */}
          <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
            <div className="text-center">
              <motion.div
                initial={{ scale: 0, rotateY: 180 }}
                animate={{ scale: 1, rotateY: 180 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="w-20 h-20 mx-auto mb-6 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30"
              >
                <BookOpen className="w-10 h-10 text-white" />
              </motion.div>
              
              <motion.h1
                initial={{ y: 20, opacity: 0, rotateY: 180 }}
                animate={{ y: 0, opacity: 1, rotateY: 180 }}
                transition={{ delay: 1.3, duration: 0.8 }}
                className="text-3xl font-bold mb-3 text-white drop-shadow-lg"
              >
                AI Portfolio
              </motion.h1>
              
              <motion.div
                initial={{ y: 20, opacity: 0, rotateY: 180 }}
                animate={{ y: 0, opacity: 1, rotateY: 180 }}
                transition={{ delay: 1.6, duration: 0.8 }}
                className="text-primary-100"
              >
                <p className="text-xl font-semibold mb-1">Shiva Sirasanagandla</p>
                <p className="text-sm opacity-90">AI/ML Engineer</p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, rotateY: 180 }}
              animate={{ opacity: 1, rotateY: 180 }}
              transition={{ delay: 2, duration: 0.8 }}
              className="flex justify-center"
            >
              <div className="flex gap-2">
                <Sparkles className="w-5 h-5 text-primary-200 animate-pulse" />
                <Sparkles className="w-4 h-4 text-primary-300 animate-pulse" style={{ animationDelay: '0.5s' }} />
                <Sparkles className="w-5 h-5 text-primary-200 animate-pulse" style={{ animationDelay: '1s' }} />
              </div>
            </motion.div>
          </div>

          {/* Book spine shadow */}
          <div className="absolute right-0 top-0 w-2 h-full bg-gradient-to-r from-primary-900/50 to-transparent rounded-r-lg" />
        </motion.div>

        {/* Pages effect */}
        <div className="absolute top-1 right-1 w-94 h-62 bg-white/90 rounded-lg shadow-lg -z-10"
             style={{ transform: 'translateZ(-5px)' }} />
        <div className="absolute top-2 right-2 w-92 h-60 bg-white/70 rounded-lg shadow-md -z-20"
             style={{ transform: 'translateZ(-10px)' }} />

        {/* Opening text */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 text-center"
        >
          <motion.p 
            className="text-primary-400 text-xl font-semibold"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Opening Portfolio...
          </motion.p>
        </motion.div>
      </div>
    </motion.div>
  )
}
