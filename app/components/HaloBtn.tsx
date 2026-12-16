"use client";

import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function HaloRing({ hovered }: { hovered: boolean }) {
  const ringRef = useRef<THREE.Mesh>(null!);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null!);

  // Color interpolation refs for smooth transitions
  const currentColor = useRef(new THREE.Color("#FF5E93")); // Initial Pink
  const targetColor = useRef(new THREE.Color("#FF5E93"));

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (ringRef.current) {
      // Gentle floating rotation & scaling feedback on hover
      ringRef.current.rotation.z = t * 0.8;
      const targetScale = hovered ? 1.18 : 1.0;
      ringRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 8);
    }

    if (materialRef.current) {
      // Smooth color transition: Pink <-> Electric Cyan Blue
      targetColor.current.set(hovered ? "#00F2FE" : "#FF5E93");
      currentColor.current.lerp(targetColor.current, delta * 6);
      materialRef.current.color = currentColor.current;
      materialRef.current.emissive = currentColor.current;
    }
  });

  return (
    <group>
      <ambientLight intensity={1.5} />
      <directionalLight position={[2, 2, 2]} intensity={2.0} />
      
      {/* 3D Torus Halo Ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[1.3, 0.04, 16, 100]} />
        <meshStandardMaterial
          ref={materialRef}
          color="#FF5E93"
          emissive="#FF5E93"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.9}
        />
      </mesh>
    </group>
  );
}

interface HaloBtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function HaloBtn({ children, className = "", ...props }: HaloBtnProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      className={`relative group inline-flex items-center justify-center px-8 py-4 rounded-full overflow-hidden transition-all duration-500 cursor-pointer ${className}`}
      {...props}
    >
      {/* 3D R3F Background Canvas */}
      <div className="absolute inset-0 pointer-events-none z-0 scale-125">
        <Canvas
          camera={{ position: [0, 0, 3], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
        >
          <HaloRing hovered={hovered} />
        </Canvas>
      </div>

      {/* Glassmorphism Editorial Backdrop */}
      <div className="absolute inset-0 bg-[#F1F2EB]/80 backdrop-blur-md border border-white/40 rounded-full transition-all duration-500 group-hover:bg-[#F1F2EB]/95 group-hover:border-[#00F2FE]/50 shadow-lg shadow-black/5 z-0" />

      {/* Button Content (Graphite Typography) */}
      <span className="relative z-10 font-serif tracking-wide text-[#2A2B2A] text-sm uppercase font-medium flex items-center gap-2">
        {children}
      </span>
    </button>
  );
}