import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial, Float } from '@react-three/drei'
import * as random from 'maath/random/dist/maath-random.esm'

const StarField = ({ mouse }) => {
  const ref = useRef()
  
  const sphere = useMemo(() => {
    const data = new Float32Array(3000 * 3)
    for (let i = 0; i < 3000; i++) {
      const r = 3 + Math.random() * 2
      const theta = 2 * Math.PI * Math.random()
      const phi = Math.acos(2 * Math.random() - 1)
      data[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      data[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      data[i * 3 + 2] = r * Math.cos(phi)
    }
    return data
  }, [])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x -= 0.0005
      ref.current.rotation.y -= 0.001
      ref.current.rotation.x += mouse.current[0] * 0.0002
      ref.current.rotation.y += mouse.current[1] * 0.0002
    }
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00f3ff"
          size={0.015}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  )
}

const FloatingGeometricShapes = () => {
  const shapesRef = useRef([])
  const mouse = useRef([0, 0])

  useFrame((state) => {
    mouse.current = [
      (state.pointer.x * Math.PI) / 10,
      (state.pointer.y * Math.PI) / 10,
    ]
    
    shapesRef.current.forEach((shape, i) => {
      if (shape) {
        shape.rotation.x += 0.002 * (i + 1)
        shape.rotation.y += 0.003 * (i + 1)
        shape.position.y = Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.5
      }
    })
  })

  const shapes = [
    { position: [-3, 1, -5], geometry: 'torus' },
    { position: [3, -1, -8], geometry: 'icosahedron' },
    { position: [-2, -2, -6], geometry: 'octahedron' },
    { position: [2.5, 2, -7], geometry: 'dodecahedron' },
  ]

  return (
    <>
      {shapes.map((shape, i) => (
        <mesh
          key={i}
          ref={(el) => (shapesRef.current[i] = el)}
          position={shape.position}
        >
          {shape.geometry === 'torus' && <torusGeometry args={[0.5, 0.2, 16, 32]} />}
          {shape.geometry === 'icosahedron' && <icosahedronGeometry args={[0.5, 0]} />}
          {shape.geometry === 'octahedron' && <octahedronGeometry args={[0.5, 0]} />}
          {shape.geometry === 'dodecahedron' && <dodecahedronGeometry args={[0.4, 0]} />}
          <meshStandardMaterial
            color={i % 2 === 0 ? '#00f3ff' : '#7000ff'}
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>
      ))}
    </>
  )
}

const NetworkLines = () => {
  const linesRef = useRef()
  const mouse = useRef([0, 0])

  const points = useMemo(() => {
    const data = []
    for (let i = 0; i < 50; i++) {
      data.push([
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 10,
        (Math.random() - 0.5) * 5,
      ])
    }
    return data
  }, [])

  const lines = useMemo(() => {
    const data = []
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const distance = Math.sqrt(
          Math.pow(points[i][0] - points[j][0], 2) +
          Math.pow(points[i][1] - points[j][1], 2) +
          Math.pow(points[i][2] - points[j][2], 2)
        )
        if (distance < 3) {
          data.push([i, j])
        }
      }
    }
    return data
  }, [points])

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y += 0.001
    }
  })

  return (
    <group ref={linesRef}>
      {points.map((point, i) => (
        <mesh key={i} position={point}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color="#7000ff" />
        </mesh>
      ))}
      {lines.map((line, i) => (
        <line key={i}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([...points[line[0]], ...points[line[1]]])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#00f3ff" transparent opacity={0.2} />
        </line>
      ))}
    </group>
  )
}

const ThreeBackground = () => {
  const mouse = useRef([0, 0])

  return (
    <div className="three-canvas">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#7000ff" />
        
        <StarField mouse={mouse} />
        <FloatingGeometricShapes />
        <NetworkLines />
        
        <fog attach="fog" args={['#050505', 1, 15]} />
      </Canvas>
    </div>
  )
}

export default ThreeBackground
