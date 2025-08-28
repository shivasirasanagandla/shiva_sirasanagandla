'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import BookOpening from '@/components/BookOpening'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Skills from '@/components/Skills'
import Experience from '@/components/Experience'
import Projects from '@/components/Projects'
import Certifications from '@/components/Certifications'
import Contact from '@/components/Contact'
import Navigation from '@/components/Navigation'
import LoadingScreen from '@/components/LoadingScreen'

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [showBook, setShowBook] = useState(false)
  const [showPortfolio, setShowPortfolio] = useState(false)

  useEffect(() => {
    // Initial loading
    const loadingTimer = setTimeout(() => {
      setIsLoading(false)
      setShowBook(true)
    }, 2000)

    // Book opening animation
    const bookTimer = setTimeout(() => {
      setShowBook(false)
      setShowPortfolio(true)
    }, 5000)

    return () => {
      clearTimeout(loadingTimer)
      clearTimeout(bookTimer)
    }
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loading" />}
        {showBook && <BookOpening key="book" />}
        {showPortfolio && (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <Navigation />
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Certifications />
            <Contact />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
