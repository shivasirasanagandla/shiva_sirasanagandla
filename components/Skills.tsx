'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Brain, 
  Code, 
  MessageSquare, 
  Database, 
  Cloud, 
  Globe,
  GitBranch,
  Cpu,
  Users,
  Target,
  Lightbulb
} from 'lucide-react'

const skillCategories = [
  {
    title: 'Technical Skills',
    icon: Code,
    skills: [
      'Python', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'React', 'Next.js', 'Node.js',
      'TensorFlow', 'Scikit-Learn', 'Keras', 'OpenCV', 'Pandas', 'NumPy', 'MySQL', 'MongoDB',
      'AWS', 'Docker', 'Git', 'Linux', 'Flask', 'Bootstrap', 'Tailwind CSS', 'Firebase',
      'Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP', 'Data Analytics'
    ]
  },
  {
    title: 'Soft Skills',
    icon: Users,
    skills: [
      'Leadership', 'Team Collaboration', 'Problem Solving', 'Critical Thinking',
      'Communication', 'Project Management', 'Adaptability', 'Time Management',
      'Creative Thinking', 'Analytical Skills', 'Research', 'Presentation Skills'
    ]
  }
]

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-gradient-to-r from-primary-500/10 to-primary-400/10 morph-blob animate-float" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-primary-600/10 to-primary-500/10 morph-blob animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-primary-500/5 to-primary-400/5 rounded-full blur-3xl" />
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
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-dark-400 max-w-3xl mx-auto">
            A comprehensive toolkit of technologies and expertise I use to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, x: -100 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              className="professional-card p-8 rounded-2xl"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-r from-primary-400 to-primary-600 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">{category.title}</h3>
              </div>

              {/* Skills flowing left to right */}
              <div className="overflow-hidden">
                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={inView ? { x: 0, opacity: 1 } : {}}
                  transition={{ duration: 1, delay: categoryIndex * 0.2 + 0.3 }}
                  className="flex flex-wrap gap-3"
                >
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ 
                        duration: 0.5, 
                        delay: categoryIndex * 0.2 + skillIndex * 0.05 + 0.5 
                      }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-4 py-2 bg-primary-500/10 border border-primary-400/30 rounded-full text-primary-300 hover:text-white hover:bg-primary-500/20 hover:border-primary-400/50 transition-all duration-300 cursor-default"
                    >
                      <span className="text-sm font-medium">{skill}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16"
        >
          <div className="professional-card p-8 rounded-2xl text-center">
            <h3 className="text-2xl font-bold mb-6 gradient-text">Continuous Learning</h3>
            <p className="text-dark-300 leading-relaxed max-w-3xl mx-auto">
              I believe in staying current with the latest technologies and best practices. 
              I regularly participate in online courses, attend tech conferences, and contribute to open-source projects 
              to keep my skills sharp and learn from the community.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
