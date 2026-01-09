import React, { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Text, Float, MeshDistortMaterial } from '@react-three/drei'
import { motion, useInView } from 'framer-motion'
import * as THREE from 'three'

const SkillBubble = ({ position, skill, color, mouse }) => {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)

  // 3D skill bubbles - these look cool but were tricky to position
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01
      
      // Mouse interaction
      const targetScale = hovered ? 1.3 : 1
      meshRef.current.scale.x += (targetScale - meshRef.current.scale.x) * 0.1
      meshRef.current.scale.y += (targetScale - meshRef.current.scale.y) * 0.1
      meshRef.current.scale.z += (targetScale - meshRef.current.scale.z) * 0.1
    }
  })

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.4, 32, 32]} />
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.3}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={hovered ? 1 : 0.7}
        />
      </mesh>
      <Text
        position={[position[0], position[1], position[2] + 0.6]}
        fontSize={0.12}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {skill}
      </Text>
    </Float>
  )
}

const Skills3D = () => {
  const skills = [
    { skill: 'React', color: '#00f3ff', position: [0, 0, 0] },
    { skill: 'Node.js', color: '#7000ff', position: [2, 1, -1] },
    { skill: 'MongoDB', color: '#00ff88', position: [-2, 1, -1] },
    { skill: 'Express', color: '#ff0066', position: [1.5, -1.5, 0] },
    { skill: 'JS ES6+', color: '#ffff00', position: [-1.5, -1.5, 0] },
  ]

  return (
    <group>
      {skills.map((item, index) => (
        <SkillBubble
          key={item.skill}
          position={item.position}
          skill={item.skill}
          color={item.color}
        />
      ))}
    </group>
  )
}

const Skills = () => {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", level: 90, icon: "🌐" },
        { name: "CSS3", level: 85, icon: "🎨" },
        { name: "JavaScript ES6+", level: 88, icon: "⚡" },
        { name: "React.js", level: 90, icon: "⚛️" },
        { name: "Tailwind CSS", level: 80, icon: "💨" },
      ],
      color: "#00f3ff"
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 85, icon: "🟢" },
        { name: "Express.js", level: 82, icon: "🚂" },
        { name: "RESTful APIs", level: 80, icon: "🔌" },
        { name: "MVC Architecture", level: 78, icon: "🏗️" },
      ],
      color: "#7000ff"
    },
    {
      title: "Database",
      skills: [
        { name: "MongoDB", level: 82, icon: "🍃" },
        { name: "Database Design", level: 75, icon: "📊" },
        { name: "Query Optimization", level: 70, icon: "⚡" },
      ],
      color: "#00ff88"
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git/GitHub", level: 85, icon: "📦" },
        { name: "Problem Solving", level: 80, icon: "🧩" },
        { name: "UI/UX Design", level: 75, icon: "🎯" },
        { name: "Responsive Design", level: 88, icon: "📱" },
      ],
      color: "#ff0066"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  }

  return (
    <section id="skills" className="section" ref={containerRef}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="section-title"
        >
          My <span>Skills</span>
        </motion.h2>

        <div className="flex flex-col xl:flex-row gap-12">
          {/* 3D Skill Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="xl:w-1/2 h-[400px] hidden lg:block"
          >
            <Canvas camera={{ position: [0, 0, 6], fov: 75 }}>
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
              <pointLight position={[-10, -10, -10]} intensity={1} color="#7000ff" />
              <Skills3D />
              <fog attach="fog" args={['#050505', 5, 15]} />
            </Canvas>
          </motion.div>

          {/* Skill Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="xl:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="glass-card p-6 rounded-2xl card-hover"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <h3 className="text-xl font-display font-semibold text-white">
                    {category.title}
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="flex items-center gap-2 text-gray-300">
                          <span>{skill.icon}</span>
                          {skill.name}
                        </span>
                        <span className="text-primary font-semibold">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : {}}
                          transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.3 }}
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${category.color}, ${category.color}88)`
                          }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Skills
