"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function FloatingObjects() {
  const groupRef = useRef<THREE.Group>(null);

  // Parallax effect based on mouse movement
  useFrame((state) => {
    if (!groupRef.current) return;
    const { x, y } = state.pointer;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, (x * Math.PI) / 10, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, (y * Math.PI) / 10, 0.05);
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[2, 1, -3]}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#4f46e5" wireframe />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
        <mesh position={[-3, -1, -5]}>
          <icosahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial color="#818cf8" wireframe opacity={0.3} transparent />
        </mesh>
      </Float>
      {/* Cinematic Dust/Particles */}
      <Sparkles count={200} scale={12} size={2} speed={0.4} opacity={0.2} />
    </group>
  );
}

export default function Scene() {
  return (
    <div className="fixed inset-0 z-0 bg-black pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.2} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
        <spotLight position={[-10, -10, -5]} intensity={2} color="#4f46e5" />
        <FloatingObjects />
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}