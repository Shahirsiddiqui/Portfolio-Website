import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Box } from '@react-three/drei'
import { motion, useInView } from 'framer-motion'
import { Github, ExternalLink, Code, Database, Globe } from 'lucide-react'

const AnimatedCube = () => {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <Box ref={meshRef} args={[1, 1, 1]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#7000ff"
          attach="material"
          distort={0.2}
          speed={3}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.7}
        />
      </Box>
    </Float>
  )
}

const ProjectCard = ({ project, index, isInView }) => {
  const cardRef = useRef(null)
  const [isHovered, setIsHovered] = React.useState(false)

  // Project cards - the hover effects make them feel interactive

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ y: -10 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="glass-card rounded-2xl overflow-hidden card-hover"
    >
      {/* Project Image/Preview */}
      <div className="relative h-48 bg-gradient-to-br from-surface to-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        
        {/* Tech Stack Tags */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="px-2 py-1 glass rounded-full text-xs text-white"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 3D Decorative Element */}
        <div className="absolute right-4 bottom-4 w-20 h-20 opacity-30">
          <Canvas camera={{ position: [0, 0, 3], fov: 75 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[5, 5, 5]} intensity={1} color="#00f3ff" />
            <Float speed={2} rotationIntensity={2} floatIntensity={1}>
              <Box args={[0.5, 0.5, 0.5]}>
                <MeshDistortMaterial
                  color="#00f3ff"
                  attach="material"
                  distort={0.3}
                  speed={2}
                  transparent
                  opacity={0.5}
                />
              </Box>
            </Float>
          </Canvas>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6">
        <h3 className="text-xl font-display font-bold text-white mb-2">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tech Icons */}
        <div className="flex items-center gap-3 mb-4">
          {project.technologies.map((tech, i) => (
            <span key={i} className="text-gray-500 text-sm">
              {tech === 'React' && '⚛️'}
              {tech === 'Node' && '🟢'}
              {tech === 'MongoDB' && '🍃'}
              {tech === 'Express' && '🚂'}
              {tech === 'JS' && '⚡'}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 glass rounded-lg text-sm text-gray-300 hover:text-primary transition-colors"
          >
            <Github size={16} />
            Code
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-lg text-sm text-primary hover:bg-primary/30 transition-colors"
          >
            <ExternalLink size={16} />
            Live Demo
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

const Projects = () => {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce application with user authentication, product management, shopping cart, and payment integration using Stripe.',
      tags: ['Full Stack', 'E-Commerce', 'Payment'],
      technologies: ['React', 'Node', 'MongoDB', 'Express'],
      github: 'https://github.com/Shahirsiddiqui',
      demo: '#'
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, team features, and progress tracking dashboard.',
      tags: ['Productivity', 'Real-time', 'Dashboard'],
      technologies: ['React', 'Node', 'MongoDB'],
      github: 'https://github.com/Shahirsiddiqui',
      demo: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'A stunning 3D portfolio website built with Three.js, GSAP, and Framer Motion showcasing modern web development skills.',
      tags: ['3D', 'Animation', 'Portfolio'],
      technologies: ['React', 'Three.js', 'GSAP'],
      github: 'https://github.com/Shahirsiddiqui',
      demo: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'A beautiful weather application with location-based forecasts, interactive charts, and beautiful 3D weather visualizations.',
      tags: ['API', 'Visualization', 'Real-time'],
      technologies: ['React', 'API', 'Chart.js'],
      github: 'https://github.com/Shahirsiddiqui',
      demo: '#'
    },
    {
      title: 'Social Media App',
      description: 'A social media platform with posts, comments, likes, followers, and real-time notifications using WebSockets.',
      tags: ['Social', 'Real-time', 'WebSockets'],
      technologies: ['React', 'Node', 'MongoDB', 'Express'],
      github: 'https://github.com/Shahirsiddiqui',
      demo: '#'
    },
    {
      title: 'Blog Platform',
      description: 'A modern blog platform with rich text editor, categories, tags, and SEO optimization for better content management.',
      tags: ['CMS', 'Blog', 'SEO'],
      technologies: ['React', 'Node', 'MongoDB'],
      github: 'https://github.com/Shahirsiddiqui',
      demo: '#'
    }
  ]

  return (
    <section id="projects" className="section" ref={containerRef}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          Featured <span>Projects</span>
        </motion.h2>

        <div className="flex flex-col xl:flex-row gap-12">
          {/* 3D Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="xl:w-1/3 h-[400px] hidden lg:block w-full"
          >
            <Canvas camera={{ position: [0, 0, 4], fov: 75 }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
              <pointLight position={[-10, -10, -10]} intensity={1} color="#7000ff" />
              <AnimatedCube />
            </Canvas>
          </motion.div>

          {/* Project Grid */}
          <div className="xl:w-2/3 w-full">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {projects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} isInView={isInView} />
              ))}
            </motion.div>

            {/* View More Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-center mt-10"
            >
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://github.com/Shahirsiddiqui"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 btn-primary"
              >
                <Code size={20} />
                View All Projects on GitHub
              </motion.a>
            </motion.div>
          </div>
        </div>

        {/* Project Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '10+', label: 'Projects Completed', icon: '🚀' },
            { value: '5+', label: 'Technologies Mastered', icon: '🛠️' },
            { value: '100%', label: 'Client Satisfaction', icon: '😊' },
            { value: '24/7', label: 'Learning & Growing', icon: '📚' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card p-6 rounded-xl text-center card-hover"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-display font-bold gradient-text">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
