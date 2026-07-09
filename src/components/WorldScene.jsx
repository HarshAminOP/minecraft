import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Stars } from '@react-three/drei'
import { useMemo, useRef } from 'react'

function Terrain() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]} receiveShadow>
        <circleGeometry args={[9.5, 64]} />
        <meshStandardMaterial color="#2e6f40" roughness={0.95} metalness={0.03} />
      </mesh>
      <mesh rotation={[-Math.PI / 2 + 0.15, 0, 0]} position={[0, -0.18, 0]} receiveShadow>
        <circleGeometry args={[9.7, 64]} />
        <meshStandardMaterial color="#4db6a0" transparent opacity={0.25} />
      </mesh>
    </group>
  )
}

function River() {
  return (
    <mesh rotation={[-Math.PI / 2 + 0.05, 0, 0]} position={[0, -0.04, 0.3]} receiveShadow>
      <planeGeometry args={[8.5, 4.2]} />
      <meshPhysicalMaterial color="#4bc0ff" transparent opacity={0.72} roughness={0.12} metalness={0.2} transmission={0.8} />
    </mesh>
  )
}

function Tree({ position, color }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.16, 0.2, 1.4, 16]} />
        <meshStandardMaterial color="#7b4d2b" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.1, 0]} castShadow receiveShadow>
        <coneGeometry args={[0.75, 1.6, 10]} />
        <meshStandardMaterial color={color} roughness={0.75} />
      </mesh>
      <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
        <coneGeometry args={[0.55, 1.2, 10]} />
        <meshStandardMaterial color={color} roughness={0.75} />
      </mesh>
    </group>
  )
}

function GlowStone({ position, scale }) {
  const meshRef = useRef()

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.08
    }
  })

  return (
    <mesh ref={meshRef} position={position} scale={scale} castShadow receiveShadow>
      <boxGeometry args={[0.65, 0.65, 0.65]} />
      <meshPhysicalMaterial color="#ffcf72" emissive="#ff8d4d" emissiveIntensity={0.7} roughness={0.2} metalness={0.3} />
    </mesh>
  )
}

function SceneContent() {
  const lightPositions = useMemo(
    () => [
      [3.2, 2.6, 1.2],
      [-3.8, 2.1, -2.3],
      [0.8, 1.6, -3.2],
    ],
    [],
  )

  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[7, 10, 5]} intensity={2.2} castShadow />
      <directionalLight position={[-6, 4, -2]} intensity={0.8} color="#7ce8ff" />
      {lightPositions.map((position) => (
        <pointLight key={position.join('-')} position={position} intensity={1.1} color="#ffe2a4" />
      ))}
      <Stars radius={80} depth={50} count={400} factor={5} saturation={0} fade speed={0.7} />
      <Terrain />
      <River />
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh position={[0, 0.45, -0.3]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 0.9, 2.2]} />
          <meshStandardMaterial color="#6f8c5b" roughness={0.74} metalness={0.08} />
        </mesh>
        <mesh position={[0, 1.2, -0.3]} castShadow receiveShadow>
          <boxGeometry args={[1.8, 0.7, 1.4]} />
          <meshStandardMaterial color="#4f7a4d" roughness={0.7} metalness={0.03} />
        </mesh>
      </Float>
      <Tree position={[-3.2, 0, -1.7]} color="#4f8f4f" />
      <Tree position={[3.1, 0, -2.4]} color="#6fb264" />
      <Tree position={[2.6, 0, 2.4]} color="#4f8f4f" />
      <GlowStone position={[-1.6, 0.55, 1.4]} scale={1} />
      <GlowStone position={[1.7, 0.45, 1.1]} scale={0.8} />
      <mesh position={[0, 0.1, 2.3]} castShadow receiveShadow>
        <boxGeometry args={[0.85, 0.3, 0.3]} />
        <meshStandardMaterial color="#d9b978" roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.1, -2.45]} castShadow receiveShadow>
        <boxGeometry args={[0.85, 0.3, 0.3]} />
        <meshStandardMaterial color="#d9b978" roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh position={[-2.7, 0.08, 0.8]} castShadow receiveShadow>
        <cylinderGeometry args={[0.18, 0.25, 0.55, 14]} />
        <meshStandardMaterial color="#7c5b3a" roughness={0.7} />
      </mesh>
    </>
  )
}

export function WorldScene() {
  return (
    <Canvas shadows camera={{ position: [0, 3, 7], fov: 42 }}>
      <fog attach="fog" args={["#0d1525", 8, 23]} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
      <SceneContent />
    </Canvas>
  )
}
