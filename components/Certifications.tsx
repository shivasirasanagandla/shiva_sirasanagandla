'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Trophy, Star, Shield } from 'lucide-react'

const certifications = [
  {
    title: 'AI Security & Governance',
    issuer: 'Securiti AI',
    date: 'June 2025',
    icon: Shield,
    color: 'from-blue-400 to-blue-600'
  },
  {
    title: 'Advanced AI-ML in Data Science',
    issuer: 'Udacity',
    date: 'November 2024',
    icon: Star,
    color: 'from-purple-400 to-purple-600'
  },
  {
    title: 'Data Science with Machine Learning',
    issuer: 'IBM Product',
    date: 'April 2023',
    icon: Award,
    color: 'from-green-400 to-green-600'
  },
  {
    title: 'Advanced Software Design and Data Munging',
    issuer: 'WalMart',
    date: 'February 2023',
    icon: Trophy,
    color: 'from-orange-400 to-orange-600'
  }
]

const achievements = [
  {
    title: 'Fellow Member - Amazon AWS DeepRacer Scholarship',
    description: 'Selected as a fellow member for the prestigious AWS DeepRacer Scholarship program',
    icon: Trophy,
    highlight: true
  },
  {
    title: 'Ex-Fellow Member - International Research Organisation',
    description: 'University of Kaohsiung (Taiwan) - Contributed to international research projects',
    icon: Star,
    highlight: true
  },
  {
    title: 'Research Publication',
    description: '3D Object Detection research with University of Taiwan - International collaboration',
    icon: Award,
    highlight: false
  },
  {
    title: 'Academic Excellence',
    description: 'CGPA: 8.1/10 in B.Tech CSE (AI-ML) and 96.8% in Pre-University',
    icon: Star,
    highlight: false
  }
]

export default function Certifications() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="certifications" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-500/5 morph-blob animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary-400/5 morph-blob animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Certifications & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-xl text-dark-400 max-w-3xl mx-auto">
            Professional certifications and notable achievements in AI, machine learning, and research
          </p>
        </motion.div>

        {/* Certifications */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold mb-12 text-center gradient-text">Professional Certifications</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="glass p-6 rounded-2xl hover-lift text-center group"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${cert.color} flex items-center justify-center group-hover:animate-pulse`}>
                  <cert.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                  {cert.title}
                </h4>
                <p className="text-primary-400 font-semibold mb-1">{cert.issuer}</p>
                <p className="text-dark-400 text-sm">{cert.date}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-12 text-center gradient-text">Notable Achievements</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`glass p-8 rounded-2xl hover-lift group ${
                  achievement.highlight ? 'border border-primary-400/30' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${
                    achievement.highlight 
                      ? 'from-primary-400 to-primary-600' 
                      : 'from-dark-600 to-dark-700'
                  } flex items-center justify-center group-hover:animate-pulse flex-shrink-0`}>
                    <achievement.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className={`text-lg font-bold mb-2 group-hover:text-primary-400 transition-colors ${
                      achievement.highlight ? 'text-primary-400' : 'text-white'
                    }`}>
                      {achievement.title}
                    </h4>
                    <p className="text-dark-300 leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Core Subjects */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20"
        >
          <div className="glass p-8 rounded-2xl text-center">
            <h3 className="text-2xl font-bold mb-6 gradient-text">Core Subjects</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {['Data Structures & Algorithms', 'Computer Networks', 'DBMS', 'Artificial Intelligence', 'Machine Learning'].map((subject, index) => (
                <motion.span
                  key={subject}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                  className="px-4 py-2 bg-primary-500/10 text-primary-400 rounded-full text-sm font-medium hover:bg-primary-500/20 transition-colors"
                >
                  {subject}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
