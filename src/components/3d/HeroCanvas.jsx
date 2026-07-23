import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Icosahedron, MeshDistortMaterial } from '@react-three/drei'

function Shape() {
  const meshRef = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    function handleMove(e) {
      pointer.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', handleMove)
    return () => window.removeEventListener('pointermove', handleMove)
  }, [])

  useFrame((_, delta) => {
    const mesh = meshRef.current
    if (!mesh) return
    mesh.rotation.y += delta * 0.12
    mesh.rotation.x += (pointer.current.y * 0.25 - mesh.rotation.x) * 0.04
    mesh.rotation.z += (-pointer.current.x * 0.15 - mesh.rotation.z) * 0.04
  })

  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.7}>
      <Icosahedron ref={meshRef} args={[1.6, 1]}>
        <MeshDistortMaterial
          color="#6366f1"
          distort={0.25}
          speed={1.4}
          roughness={0.2}
          metalness={0.3}
          wireframe
        />
      </Icosahedron>
    </Float>
  )
}

function HeroCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.7} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#818cf8" />
      <Shape />
    </Canvas>
  )
}

export default HeroCanvas
