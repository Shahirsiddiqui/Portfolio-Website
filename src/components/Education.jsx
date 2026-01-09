import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Icosahedron } from '@react-three/drei'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, Calendar, MapPin } from 'lucide-react'

const AnimatedIcosahedron = () => {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.2
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <Icosahedron ref={meshRef} args={[1.2, 0]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#00f3ff"
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.9}
          transparent
          opacity={0.6}
        />
      </Icosahedron>
    </Float>
  )
}

const Education = () => {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  // Education timeline - the alternating layout was fun to implement

  const educationData = [
    {
      type: 'university',
      institution: 'Karachi University',
      degree: "Bachelor's in Software Engineering",
      duration: 'January 2026 - January 2029',
      location: 'Karachi, Pakistan',
      description: 'Focused on Computer Science fundamentals, software engineering principles, and modern development practices. Building a strong foundation in algorithms, data structures, and software architecture.',
      current: true,
      icon: '🎓'
    },
    {
      type: 'course',
      institution: 'Saylani Mass I.T Training (S.M.I.T)',
      degree: 'Full Stack Developer',
      duration: 'Ongoing',
      location: 'Karachi, Pakistan',
      description: 'Intensive training program covering web development from frontend to backend. Gaining hands-on experience with industry-standard technologies and real-world project development.',
      current: true,
      icon: '💻'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  return (
    <section id="education" className="section" ref={containerRef}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          Education <span>& Training</span>
        </motion.h2>

        <div className="flex flex-col xl:flex-row gap-12 items-start">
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
              <AnimatedIcosahedron />
            </Canvas>
          </motion.div>

          {/* Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="xl:w-2/3 w-full"
          >
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary md:left-1/2 md:-ml-px" />

              {educationData.map((edu, index) => (
                <motion.div
                  key={edu.institution}
                  variants={itemVariants}
                  className={`relative mb-8 ${
                    index % 2 === 0 ? 'md:flex' : 'md:flex md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div
                    className="absolute left-6 top-8 w-4 h-4 rounded-full border-2 border-primary bg-background z-10 md:left-1/2 md:-ml-2"
                    style={{
                      boxShadow: `0 0 20px ${edu.current ? '#00f3ff' : '#7000ff'}`
                    }}
                  />

                  {/* Content Card */}
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="glass-card p-6 rounded-xl card-hover"
                    >
                      {/* Status Badge */}
                      {edu.current && (
                        <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-sm rounded-full mb-3">
                          Currently Pursuing
                        </span>
                      )}

                      {/* Institution Header */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="text-3xl">{edu.icon}</div>
                        <div>
                          <h3 className="text-xl font-display font-bold text-white">
                            {edu.institution}
                          </h3>
                          <p className="text-primary font-medium">{edu.degree}</p>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                          <Calendar size={16} />
                          {edu.duration}
                        </div>
                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                          <MapPin size={16} />
                          {edu.location}
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {edu.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Mobile-spacer for alternating layout */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats/Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '2026', label: 'Start Year', icon: '📅' },
            { value: '3+', label: 'Years to Graduate', icon: '⏳' },
            { value: 'MERN', label: 'Tech Stack', icon: '🛠️' },
            { value: '10+', label: 'Projects Built', icon: '🚀' },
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

export default Education
