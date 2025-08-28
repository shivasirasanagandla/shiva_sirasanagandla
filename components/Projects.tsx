'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, Eye, Brain, Globe, Database, Smartphone } from 'lucide-react'

const projects = [
  {
    title: '3D Object Detection For Autonomous Vehicles',
    description: 'International research project with University of Taiwan using multi-sensor fusion for real-time object detection in challenging conditions.',
    image: '/Object-detection-Real-world-applications-and-benefits.png',
    technologies: ['CNN', 'LiDAR', 'Radar', 'XGBoost', 'BERT', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy', 'SHAP'],
    features: [
      'Multi-sensor fusion combining LiDAR, radar, and cameras',
      'CNN-based deep learning models for real-time object detection',
      'Extended Kalman Filters for precise 3D object tracking',
      'Robust performance in urban environments'
    ],
    github: 'https://github.com/shivasirasanagandla/3d-object-detection',
    demo: 'https://3d-object-detection-demo.vercel.app',
    category: 'AI/ML',
    icon: Brain
  },
  {
    title: 'Dysfluency Detection in Stuttered Speech',
    description: 'Advanced stuttering detection system integrating acoustic features and lexical inputs across diverse datasets.',
    image: '/download.jpeg',
    technologies: ['OpenCV', 'NumPy', 'Pandas', 'Scikit-learn', 'MySQL', 'Haar Cascade', 'KNN', 'wav2vec2.0', 'Whisper ASR'],
    features: [
      'Advanced stuttering detection using acoustic features (wav2vec2.0)',
      'Lexical input processing with Whisper ASR',
      'Fine-tuned language models with 30% improved dysfluency detection',
      'Multi-label classification with LoRA adaptation'
    ],
    github: 'https://github.com/shivasirasanagandla/dysfluency-detection',
    demo: 'https://dysfluency-detection-demo.vercel.app',
    category: 'AI/ML',
    icon: Brain
  },
  {
    title: 'Weather Dashboard',
    description: 'A responsive weather application with location-based forecasts, interactive maps, and weather alerts.',
    image: '/weather.jpeg',
    technologies: ['React', 'JavaScript', 'CSS3', 'Weather API', 'Chart.js'],
    features: [
      'Real-time weather data',
      'Location-based forecasts',
      'Interactive weather maps',
      'Weather alerts and notifications'
    ],
    github: 'https://github.com/shivasirasanagandla/weather-dashboard',
    demo: 'https://weather-dashboard-demo.vercel.app',
    category: 'Frontend',
    icon: Database
  },
  {
    title: 'Portfolio Website',
    description: 'A modern, responsive portfolio website with smooth animations and interactive elements.',
    image: '/portfolio.jpeg',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    features: [
      'Responsive design',
      'Smooth animations',
      'Contact form integration',
      'SEO optimized'
    ],
    github: 'https://github.com/shivasirasanagandla/portfolio',
    demo: 'https://shivasirasanagandla.vercel.app',
    category: 'Frontend',
    icon: Globe
  },
  {
    title: 'Blog Platform',
    description: 'A full-stack blog platform with content management, user authentication, and comment system.',
    image: '/blog.avif',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    features: [
      'Content management system',
      'User authentication',
      'Comment and like system',
      'Admin dashboard'
    ],
    github: 'https://github.com/shivasirasanagandla/blog-platform',
    demo: 'https://blog-platform-demo.vercel.app',
    category: 'Full Stack',
    icon: Database
  },
  {
    title: 'Recipe Finder App',
    description: 'A recipe discovery application with ingredient-based search and meal planning features.',
    image: '/portfolio.jpeg',
    technologies: ['React', 'JavaScript', 'Recipe API', 'Local Storage'],
    features: [
      'Ingredient-based recipe search',
      'Meal planning calendar',
      'Favorite recipes collection',
      'Nutritional information'
    ],
    github: 'https://github.com/shivasirasanagandla/recipe-finder',
    demo: 'https://recipe-finder-demo.vercel.app',
    category: 'Frontend',
    icon: Smartphone
  }
]

const categories = ['All', 'AI/ML', 'Research', 'Development']

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary-500/5 morph-blob animate-float" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-primary-400/5 morph-blob animate-float" style={{ animationDelay: '3s' }} />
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
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-dark-400 max-w-3xl mx-auto">
            A showcase of my work spanning AI/ML, full-stack development, and innovative solutions
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white'
                  : 'glass text-dark-300 hover:text-white'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="professional-card p-8 rounded-2xl hover-lift group"
            >
              {/* Project Image */}
              <div className="relative h-48 rounded-xl mb-6 overflow-hidden bg-gradient-to-br from-primary-500/10 to-primary-600/5">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  width={400}
                  height={300}
                  onLoad={(e) => {
                    const target = e.target as HTMLImageElement;
                    const fallback = target.parentElement?.querySelector('.fallback-icon') as HTMLElement;
                    if (fallback) fallback.style.display = 'none';
                  }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    console.log(`Failed to load image: ${project.image}`);
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/20 to-transparent" />
                <div className="absolute top-4 right-4">
                  <project.icon className="w-8 h-8 text-primary-400 bg-dark-900/50 backdrop-blur-sm rounded-lg p-1.5" />
                </div>
                {/* Fallback icon when image fails to load */}
                <div className="fallback-icon absolute inset-0 flex items-center justify-center">
                  <project.icon className="w-16 h-16 text-primary-400/50" />
                </div>
              </div>

              {/* Project Content */}
              <div>
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold gradient-text group-hover:animate-pulse">
                    {project.title}
                  </h3>
                  <span className="px-3 py-1 gradient-bg text-white text-sm rounded-full font-medium">
                    {project.category}
                  </span>
                </div>
                
                <p className="text-dark-300 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-primary-400 mb-2">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.slice(0, 3).map((feature, i) => (
                      <li key={i} className="text-dark-400 text-xs flex items-start gap-2">
                        <div className="w-1 h-1 bg-primary-400 rounded-full mt-1.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.slice(0, 4).map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-primary-500/10 text-primary-400 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-1 bg-dark-700/50 text-dark-400 rounded-full text-xs">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-4 py-2 professional-card text-primary-400 hover:text-white rounded-lg font-medium transition-all duration-300 inline-flex items-center justify-center gap-2"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-4 py-2 gradient-bg text-white rounded-lg font-medium transition-all duration-300 inline-flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/shivasirasanagandla"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 gradient-bg text-white rounded-xl font-semibold hover-lift shadow-lg hover:shadow-xl hover:shadow-primary-500/25"
          >
            <Github className="w-5 h-5" />
            View More on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
