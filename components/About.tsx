'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Brain, Code2, Rocket, Award } from 'lucide-react'

const stats = [
  { label: 'Research Papers', value: '5+', icon: Brain },
  { label: 'Projects Completed', value: '25+', icon: Code2 },
  { label: 'Technologies', value: '15+', icon: Rocket },
  { label: 'Certifications', value: '8+', icon: Award },
]

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 morph-blob animate-float" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-accent-500/10 to-primary-400/10 morph-blob animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary-500/5 to-secondary-500/5 rounded-full blur-3xl" />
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
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-dark-400 max-w-3xl mx-auto">
            I'm a Computer Science Engineer with experience in AI, machine learning, data analytics, and software development. 
            Skilled in building scalable, secure, and efficient applications with hands-on experience solving real-world problems.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass p-8 rounded-2xl hover-lift">
              <h3 className="text-2xl font-bold mb-4 text-primary-400">My Journey</h3>
              <p className="text-dark-300 leading-relaxed mb-4">
                My journey in technology began with a fascination for artificial intelligence and machine learning. 
                Currently pursuing B.Tech in Computer Science & Engineering (AI-ML) from Sir Padampat Singhania University, 
                I've gained hands-on experience through internships and research projects.
              </p>
              <p className="text-dark-300 leading-relaxed mb-4">
                I specialize in AI/ML engineering, data science, and computer vision. My experience includes building 
                AI-powered applications, developing machine learning models, and working with frameworks like TensorFlow, 
                Python, and AWS. I've worked on projects ranging from autonomous vehicle systems to speech analysis.
              </p>
              <p className="text-dark-300 leading-relaxed">
                I'm passionate about leveraging AI to solve real-world problems and am eager to contribute to innovative 
                teams in software, data, and AI-driven solutions.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="glass p-6 rounded-xl"
            >
              <h4 className="text-lg font-semibold mb-3 text-primary-400">What I Do</h4>
              <ul className="space-y-2 text-dark-300">
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-400 rounded-full" />
                  AI/ML Model Development & Deployment
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-400 rounded-full" />
                  Data Science & Analytics
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-400 rounded-full" />
                  Computer Vision & NLP
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary-400 rounded-full" />
                  Software Development & Research
                </li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Right side - Stats */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="professional-card p-6 rounded-2xl text-center hover-lift group"
                  >
                    <div className="text-3xl font-bold gradient-text mb-2 group-hover:animate-pulse">
                      {stat.value}
                    </div>
                    <div className="text-dark-300 text-sm font-medium group-hover:text-primary-400 transition-colors">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Philosophy section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="professional-card p-10 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-6 gradient-text">My Philosophy</h3>
            <p className="text-dark-200 text-lg leading-relaxed">
              "Technology should solve real problems and make life better. I believe in creating AI solutions 
              that are not just technically impressive, but genuinely useful and accessible to everyone."
            </p>
            <div className="mt-6 flex justify-center">
              <div className="w-20 h-1 bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 rounded-full"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
