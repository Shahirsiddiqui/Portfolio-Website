import React, { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei'
import { motion } from 'framer-motion'
import { ArrowDown, Code, Database, Globe } from 'lucide-react'

// Hero section - this is the first thing people see, so it needs to be impressive
// The 3D sphere took forever to get the rotation speeds right

const AnimatedSphere = () => {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1.5, 64, 64]} position={[3, 0, 0]}>
        <MeshDistortMaterial
          color="#00f3ff"
          attach="material"
          distort={0.5}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.8}
        />
      </Sphere>
    </Float>
  )
}

const Hero = () => {
  // Simple scroll function - works well enough
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  return (
    <section id="home" className="section flex items-center justify-center relative overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 md:hidden">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#7000ff" />
          <AnimatedSphere />
          <fog attach="fog" args={['#050505', 1, 15]} />
        </Canvas>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col md:flex-row items-center justify-between gap-12"
        >
          {/* Text Content */}
          <motion.div variants={itemVariants} className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-2 mb-6 rounded-full glass text-sm font-medium text-primary"
            >
              👋 Welcome to my portfolio
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight mb-4"
            >
              Hi, I'm{' '}
              <span className="gradient-text">Shaheer</span>
              <br />
              Ahmed Siddiqui
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-gray-400 mb-8 font-light"
            >
              Full Stack Software Developer | UBIT'29
              <br />
              <span className="text-primary">Crafting Clean Code & User-Centered Experiences</span>
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 justify-center md:justify-start"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(0, 243, 255, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('projects')}
                className="btn-primary flex items-center gap-2"
              >
                <Code size={20} />
                View My Work
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(112, 0, 255, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="btn-secondary flex items-center gap-2"
              >
                <Globe size={20} />
                Contact Me
              </motion.button>
            </motion.div>

            {/* Tech Stack Badges */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3 mt-8 justify-center md:justify-start"
            >
              {['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JavaScript ES6+'].map((tech, index) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="px-4 py-2 glass rounded-full text-sm text-gray-300 flex items-center gap-2"
                >
                  <Database size={14} />
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* 3D Visual - Desktop */}
          <motion.div
            variants={itemVariants}
            className="hidden md:block flex-1 max-w-lg"
          >
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
              <pointLight position={[-10, -10, -10]} intensity={1} color="#7000ff" />
              <AnimatedSphere />
              <fog attach="fog" args={['#050505', 1, 15]} />
            </Canvas>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="cursor-pointer"
          onClick={() => scrollToSection('about')}
        >
          <ArrowDown size={32} className="text-primary" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
