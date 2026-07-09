import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, RoundedBox, Float } from '@react-three/drei'
import { useRef } from 'react'

function ShowcaseBlock() {
  const ref = useRef()

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.5
    }
  })

  return (
    <group ref={ref}>
      <RoundedBox args={[1.8, 1.8, 1.8]} radius={0.16} smoothness={8}>
        <meshPhysicalMaterial color="#8dd6ff" roughness={0.2} metalness={0.65} clearcoat={1} transmission={0.05} />
      </RoundedBox>
      <mesh position={[0, -0.24, 0]}>
        <boxGeometry args={[2.4, 0.2, 2.4]} />
        <meshStandardMaterial color="#4c6d9b" />
      </mesh>
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[0.4, 0.18, 0.4]} />
        <meshStandardMaterial color="#ffd16d" emissive="#7b4d00" emissiveIntensity={0.4} />
      </mesh>
    </group>
  )
}

function RedstoneSorter() {
  const ref = useRef()

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.25
    }
  })

  return (
    <group ref={ref}>
      <Float speed={1.6} floatIntensity={0.25} rotationIntensity={0.1}>
        <mesh position={[0, 0.7, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 1.2, 1.0]} />
          <meshStandardMaterial color="#6f7b8d" roughness={0.45} metalness={0.25} />
        </mesh>
        <mesh position={[-0.55, 1.12, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.35, 0.2, 0.3]} />
          <meshStandardMaterial color="#b54f2e" emissive="#7a2410" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0.5, 1.12, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.35, 0.2, 0.3]} />
          <meshStandardMaterial color="#3e7d2a" emissive="#1d4a13" emissiveIntensity={0.4} />
        </mesh>
      </Float>
    </group>
  )
}

export function ModelViewer({ mode = 'block' }) {
  return (
    <div className="h-64 overflow-hidden rounded-3xl border border-white/20 bg-slate-950/50 shadow-2xl shadow-slate-950/40">
      <Canvas camera={{ position: [0, 1.8, 4.2], fov: 45 }}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 4]} intensity={1.6} />
        <pointLight position={[-3, 3, -2]} intensity={1.1} color="#7ce8ff" />
        <OrbitControls enableZoom enablePan={false} autoRotate autoRotateSpeed={0.8} />
        {mode === 'sorter' ? <RedstoneSorter /> : <ShowcaseBlock />}
      </Canvas>
    </div>
  )
}
