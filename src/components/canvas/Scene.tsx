"use client"

import { Canvas } from "@react-three/fiber"
import Particles from "./Fluid/Particles"
import { OrbitControls } from "@react-three/drei"

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5] }}
      style={{
        background: "black",
      }}
    >
      <axesHelper args={[5]} />

      <Particles />
      <OrbitControls />
    </Canvas>
  )
}
