'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    title: 'Ethereal E-commerce',
    description: 'An immersive shopping experience with AR product preview',
    category: 'Web Development',
    image: '/api/placeholder/600/400',
    technologies: ['Next.js', 'Three.js', 'Stripe'],
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    title: 'Neo Financial Dashboard',
    description: 'Real-time financial analytics with beautiful data visualization',
    category: 'Web Design',
    image: '/api/placeholder/600/400',
    technologies: ['React', 'D3.js', 'Node.js'],
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    title: 'Cosmic Travel Platform',
    description: 'Booking platform with interactive destination exploration',
    category: 'Full Stack',
    image: '/api/placeholder/600/400',
    technologies: ['Vue.js', 'Express', 'MongoDB'],
    liveUrl: '#',
    githubUrl: '#'
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 font-playfair">
            <span className="text-gradient">Dream</span>
            <span className="text-white"> Portfolio</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Where imagination meets implementation. Each project tells a story of innovation and artistic vision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all duration-500"
            >
              {/* Project Image */}
              <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-pink-500/20 relative overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-500" />
                
                {/* Overlay Actions */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="flex space-x-4">
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.liveUrl}
                      className="p-3 bg-white rounded-full shadow-lg"
                    >
                      <ExternalLink className="w-5 h-5 text-purple-600" />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.githubUrl}
                      className="p-3 bg-white rounded-full shadow-lg"
                    >
                      <Github className="w-5 h-5 text-purple-600" />
                    </motion.a>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-gradient transition-colors duration-300">
                    {project.title}
                  </h3>
                  <span className="text-xs text-purple-400 bg-purple-400/10 px-2 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
                
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded-full"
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
    </section>
  )
}