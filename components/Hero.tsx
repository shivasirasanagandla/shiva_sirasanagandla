'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ExternalLink, ChevronDown } from 'lucide-react'

export default function Hero() {
  const [text, setText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const roles = [
    'AI/ML Engineer',
    'Data Science Engineer', 
    'Computer Science Engineer',
    'Software Developer'
  ]

  useEffect(() => {
    const currentRole = roles[currentIndex]
    let charIndex = 0
    
    const typeInterval = setInterval(() => {
      if (charIndex < currentRole.length) {
        setText(currentRole.slice(0, charIndex + 1))
        charIndex++
      } else {
        clearInterval(typeInterval)
        setTimeout(() => {
          setText('')
          setCurrentIndex((prev) => (prev + 1) % roles.length)
        }, 2000)
      }
    }, 100)

    return () => clearInterval(typeInterval)
  }, [currentIndex])

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background morphological shapes */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-primary-500/15 to-primary-400/15 morph-blob animate-float" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-primary-600/15 to-primary-500/15 morph-blob animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary-500/8 to-primary-400/8 rounded-full blur-3xl animate-pulse-glow" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center lg:text-left"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-6"
            >
              <p className="text-2xl lg:text-3xl font-medium text-dark-300 mb-4">Hi, I'm</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 bg-clip-text text-transparent font-bold italic tracking-tight leading-tight mb-2" style={{ fontFamily: '"Dancing Script", cursive', fontWeight: '700' }}>
                Shiva Sirasanagandla
              </h1>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-2xl lg:text-3xl text-primary-400 mb-6 h-12 flex items-center justify-center lg:justify-start"
            >
              <span className="font-mono">{text}</span>
              <span className="animate-pulse ml-1">|</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-lg text-dark-300 mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              Passionate AI/ML Engineer and Data Scientist with expertise in machine learning, deep learning, and 
              Computer Science Engineer with experience in AI, machine learning, data analytics, and software development. 
              Proficient in Python, TensorFlow, AWS, and building scalable, secure applications that solve real-world problems.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mb-8"
            >
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 gradient-bg text-white rounded-xl font-semibold transition-all duration-300 inline-flex items-center gap-2 shadow-lg hover:shadow-xl hover:shadow-primary-500/25"
                >
                  View My Work
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 professional-card text-primary-400 hover:text-white rounded-xl font-semibold transition-all duration-300 inline-flex items-center gap-2"
                >
                  Get In Touch
                  <Mail className="w-4 h-4" />
                </motion.a>
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex gap-4 justify-center lg:justify-start"
            >
              {[
                { icon: Github, href: 'https://github.com/shivasirasanagandla', label: 'GitHub' },
                { icon: Linkedin, href: 'https://linkedin.com/in/shivasirasanagandla', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:shivasirasanagandla7900@gmail.com', label: 'Email' }
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-12 h-12 rounded-full bg-dark-800/50 border border-primary-400/30 flex items-center justify-center text-primary-400 hover:text-white hover:bg-primary-500/20 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right side - Profile image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-primary-400/50 shadow-2xl shadow-primary-500/30 hover-lift group">
                <img
                  src="/shive.jpg"
                  alt="Shiva Sirasanagandla"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 brightness-110 contrast-110"
                />
              </div>
              <div className="absolute -inset-6 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full opacity-20 animate-pulse-glow" />
              <div className="absolute -inset-2 bg-gradient-to-r from-primary-500/10 to-primary-400/10 rounded-full animate-bounce-subtle" />
              {/* Floating elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -right-4 w-8 h-8 bg-primary-400 rounded-full opacity-60"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-4 -left-4 w-6 h-6 bg-primary-500 rounded-full opacity-40"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.button
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-dark-400 hover:text-primary-400 transition-colors"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.button>
      </motion.div>
    </section>
  )
}
