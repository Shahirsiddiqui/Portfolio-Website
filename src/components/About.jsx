import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, TorusKnot, Float } from '@react-three/drei'
import { motion, useInView } from 'framer-motion'

const AnimatedTorusKnot = () => {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
      <TorusKnot ref={meshRef} args={[1, 0.3, 128, 16]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#7000ff"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.3}
          metalness={0.7}
          transparent
          opacity={0.7}
        />
      </TorusKnot>
    </Float>
  )
}

const About = () => {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  // This useInView hook is super useful for triggering animations

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  const strengths = [
    {
      icon: "💻",
      title: "Full Stack Development",
      description: "Proficient in MERN stack with hands-on experience in building responsive web applications"
    },
    {
      icon: "🎯",
      title: "Clean Code",
      description: "Passionate about writing maintainable, scalable, and well-documented code"
    },
    {
      icon: "🎨",
      title: "User-Centered Design",
      description: "Focused on creating intuitive and engaging user experiences"
    },
    {
      icon: "🔧",
      title: "Problem Solving",
      description: "Strong analytical skills for debugging and optimizing performance"
    }
  ]

  return (
    <section id="about" className="section flex items-center" ref={containerRef}>
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-col lg:flex-row items-center gap-16"
        >
          {/* 3D Visual */}
          <motion.div variants={itemVariants} className="flex-1 w-full h-[400px] hidden lg:block">
            <Canvas camera={{ position: [0, 0, 4], fov: 75 }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
              <pointLight position={[-10, -10, -10]} intensity={1} color="#7000ff" />
              <AnimatedTorusKnot />
            </Canvas>
          </motion.div>

          {/* Content */}
          <motion.div variants={itemVariants} className="flex-1">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="section-title text-left"
            >
              About <span>Me</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-300 text-lg leading-relaxed mb-8"
            >
              I am <span className="text-primary font-semibold">Shaheer Ahmed Siddiqui</span>, 
              a passionate and detail-oriented <span className="text-secondary font-semibold">Full Stack Software Developer</span> 
              with a strong foundation in Computer Science and Engineering. Currently pursuing my 
              Bachelor's in Software Engineering at Karachi University (UBIT'29).
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-gray-300 text-lg leading-relaxed mb-8"
            >
              Specializing in modern technologies like <span className="text-primary">React.js</span>, 
              <span className="text-primary"> Node.js</span>, and <span className="text-primary">MongoDB</span>, 
              I develop responsive, user-centric, and performance-optimized web applications. 
              I have a keen interest in problem-solving, UI/UX enhancement, and API integration.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-gray-300 text-lg leading-relaxed mb-8"
            >
              While I may not have formal industry experience yet, I've successfully built several 
              personal and academic projects that reflect my technical proficiency, creativity, 
              and collaborative mindset. I'm eager to contribute to a dynamic development team 
              and grow into a professional software engineer who delivers meaningful digital solutions.
            </motion.p>

            {/* Strengths Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {strengths.map((strength, index) => (
                <motion.div
                  key={strength.title}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="glass-card p-4 rounded-xl card-hover cursor-pointer"
                >
                  <div className="text-2xl mb-2">{strength.icon}</div>
                  <h3 className="text-white font-semibold mb-1">{strength.title}</h3>
                  <p className="text-gray-400 text-sm">{strength.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
