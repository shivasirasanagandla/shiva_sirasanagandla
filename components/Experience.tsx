'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, MapPin, ExternalLink } from 'lucide-react'

const experiences = [
  {
    title: 'Artificial Intelligence and Machine Learning Engineer',
    company: 'Stag Innovations Pvt. Ltd',
    location: 'Onsite',
    period: 'January 2025 - June 2025',
    description: 'Built an AI-powered job portal with resume parsing, job recommendations, and live interview simulation.',
    achievements: [
      'Built AI-powered job portal with resume parsing and job recommendations using BERT + GNN',
      'Developed live interview simulation with speech analysis capabilities',
      'Integrated fairness dashboards and explainable AI (SHAP) to ensure unbiased hiring',
      'Achieved 85% accuracy in job matching and reduced recruiter screening time by 70%'
    ],
    technologies: ['Python', 'BERT', 'GNN', 'SHAP', 'AI/ML', 'Speech Analysis']
  },
  {
    title: 'Data Science Intern',
    company: 'Xebia IT Architects Pvt. Ltd',
    location: 'Remote',
    period: 'May 2024 - July 2024',
    description: 'Developed k-NN-based extension of ConPaC for efficient large-scale face image clustering.',
    achievements: [
      'Developed k-NN-based extension of ConPaC for large-scale face image clustering',
      'Applied ResNet deep neural networks to extract robust facial features',
      'Achieved state-of-the-art clustering accuracy on LFW and IJB-B datasets',
      'Improved clustering efficiency by 30% in dynamic environments like surveillance'
    ],
    technologies: ['Python', 'ResNet', 'k-NN', 'Computer Vision', 'Deep Learning', 'ConPaC']
  }
]

const education = [
  {
    degree: 'B.Tech in Computer Science & Engineering (AI-ML)',
    institution: 'Sir Padampat Singhania University',
    location: 'Udaipur, Rajasthan',
    period: '2021 - 2025',
    grade: 'CGPA: 8.1/10',
    description: 'Specialized in Artificial Intelligence and Machine Learning with focus on practical applications and research.'
  },
  {
    degree: 'Pre-University Education',
    institution: 'Narayana Junior Kalasala',
    location: 'Hyderabad, Telangana',
    period: '2019 - 2021',
    grade: 'GPA: 96.8%',
    description: 'Completed intermediate education with focus on Mathematics, Physics, and Chemistry.'
  }
]

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-80 h-80 bg-primary-500/5 morph-blob animate-float" />
        <div className="absolute bottom-1/3 right-0 w-64 h-64 bg-primary-400/5 morph-blob animate-float" style={{ animationDelay: '2s' }} />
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
            My <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-xl text-dark-400 max-w-3xl mx-auto">
            A journey through my professional career and educational background
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold mb-12 text-center gradient-text">Professional Experience</h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-400 to-primary-600 hidden md:block" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex items-start gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-6 w-4 h-4 bg-primary-400 rounded-full border-4 border-dark-900 z-10" />

                  {/* Content */}
                  <div className="flex-1 glass p-8 rounded-2xl hover-lift group">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-white group-hover:text-primary-400 transition-colors">
                          {exp.title}
                        </h4>
                        <p className="text-primary-400 font-semibold">{exp.company}</p>
                      </div>
                      <div className="text-right text-sm text-dark-400 mt-2 sm:mt-0">
                        <div className="flex items-center gap-1 justify-end">
                          <Calendar className="w-4 h-4" />
                          {exp.period}
                        </div>
                        <div className="flex items-center gap-1 justify-end mt-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </div>
                      </div>
                    </div>

                    <p className="text-dark-300 mb-4">{exp.description}</p>

                    <div className="mb-6">
                      <h5 className="text-sm font-semibold text-primary-400 mb-2">Key Achievements:</h5>
                      <ul className="space-y-1">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="text-dark-300 text-sm flex items-start gap-2">
                            <div className="w-1.5 h-1.5 bg-primary-400 rounded-full mt-2 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-primary-500/10 text-primary-400 rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center gradient-text">Education</h3>
          <div className="max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="glass p-8 rounded-2xl hover-lift"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">{edu.degree}</h4>
                    <p className="text-primary-400 font-semibold">{edu.institution}</p>
                  </div>
                  <div className="text-right text-sm text-dark-400 mt-2 lg:mt-0">
                    <div className="flex items-center gap-1 justify-end">
                      <Calendar className="w-4 h-4" />
                      {edu.period}
                    </div>
                    <div className="flex items-center gap-1 justify-end mt-1">
                      <MapPin className="w-4 h-4" />
                      {edu.location}
                    </div>
                  </div>
                </div>
                
                <p className="text-dark-300 mb-2">{edu.description}</p>
                <p className="text-primary-400 font-semibold text-sm">{edu.grade}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
