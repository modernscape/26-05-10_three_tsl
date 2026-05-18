"use client"

import { useMemo, useRef } from "react"

import { useFrame } from "@react-three/fiber"

import * as THREE from "three"

export default function Particles() {
  const count = 1000

  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      array[i * 3 + 0] = (Math.random() - 0.5) * 5

      array[i * 3 + 1] = (Math.random() - 0.5) * 5

      array[i * 3 + 2] = (Math.random() - 0.5) * 5
    }

    return array
  }, [])

  useFrame((state) => {
    const time = state.clock.elapsedTime

    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] += Math.sin(time + i) * 0.001
    }

    const geometry = pointsRef.current?.geometry

    if (!geometry) return

    geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>

      <pointsMaterial size={0.01} />
    </points>
  )
}
