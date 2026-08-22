"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Environment, ContactShadows, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function Tree({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  return (
    <group position={position} scale={scale}>
      {/* Trunk */}
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.4]} />
        <meshStandardMaterial color="#4E342E" />
      </mesh>
      {/* Leaves */}
      <mesh position={[0, 0.6, 0]} castShadow>
        <coneGeometry args={[0.3, 0.8, 5]} />
        <meshStandardMaterial color="#2E7D32" />
      </mesh>
    </group>
  );
}

function House({ position, rotation = [0, 0, 0], scale = 1 }: { position: [number, number, number], rotation?: [number, number, number], scale?: number }) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Main body */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.5, 0.6]} />
        <meshStandardMaterial color="#FFFDFB" />
      </mesh>
      {/* Roof */}
      <mesh position={[0, 0.65, 0]} castShadow>
        <coneGeometry args={[0.6, 0.3, 4]} />
        <meshStandardMaterial color="#37474F" />
      </mesh>
      {/* Glowing Window */}
      <mesh position={[0, 0.25, 0.31]}>
        <planeGeometry args={[0.3, 0.2]} />
        <meshBasicMaterial color="#FFE082" />
      </mesh>
    </group>
  );
}

function LocationPin({ position }: { position: [number, number, number] }) {
  const pinRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (pinRef.current) {
      pinRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <group ref={pinRef} position={position} scale={1.5}>
      <mesh position={[0, 0.6, 0]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshPhysicalMaterial 
          color="#66BB6A"
          emissive="#1B5E20"
          emissiveIntensity={0.5}
          transmission={0.9}
          opacity={1}
          metalness={0.1}
          roughness={0.1}
          ior={1.5}
          thickness={0.5}
        />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <coneGeometry args={[0.3, 0.8, 32]} />
        <meshPhysicalMaterial 
          color="#66BB6A"
          emissive="#1B5E20"
          emissiveIntensity={0.5}
          transmission={0.9}
          opacity={1}
          metalness={0.1}
          roughness={0.1}
          ior={1.5}
          thickness={0.5}
        />
      </mesh>
      {/* Inner glowing core */}
      <mesh position={[0, 0.6, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshBasicMaterial color="#FFE082" />
      </mesh>
    </group>
  );
}

function FloatingIsland() {
  const groupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  
  const isMobile = viewport.width < 5;
  const targetPosition = isMobile ? [0, -1.5, -2] : [2.5, -0.5, -1];
  const targetScale = isMobile ? 0.6 : 1;

  useFrame((state) => {
    if (groupRef.current) {
      // Very slow rotation of the entire island
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      
      // Subtle tilt based on mouse
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        (state.pointer.x * Math.PI) / 20,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        (state.pointer.y * Math.PI) / 20,
        0.05
      );
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.5}>
      <group ref={groupRef} position={new THREE.Vector3(...targetPosition)} scale={targetScale} rotation={[0.2, -0.4, 0]}>
        
        {/* Island Base (Earth/Rock) */}
        <mesh position={[0, -0.5, 0]} receiveShadow>
          <cylinderGeometry args={[2.5, 1.5, 1, 6]} />
          <meshStandardMaterial color="#3E2723" roughness={0.9} />
        </mesh>
        
        {/* Grass Top */}
        <mesh position={[0, 0.01, 0]} receiveShadow>
          <cylinderGeometry args={[2.5, 2.5, 0.05, 6]} />
          <meshStandardMaterial color="#2E7D32" roughness={0.8} />
        </mesh>

        {/* Roads */}
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[5, 0.6]} />
          <meshStandardMaterial color="#424242" />
        </mesh>
        <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} receiveShadow>
          <planeGeometry args={[5, 0.6]} />
          <meshStandardMaterial color="#424242" />
        </mesh>

        {/* Center Pin */}
        <LocationPin position={[0, 0.1, 0]} />

        {/* Houses */}
        <House position={[-1.2, 0, -1.2]} rotation={[0, Math.PI / 4, 0]} scale={0.8} />
        <House position={[1.2, 0, 1.2]} rotation={[0, -Math.PI / 4, 0]} scale={0.6} />
        <House position={[-1.2, 0, 1.2]} rotation={[0, Math.PI / 2, 0]} scale={0.7} />

        {/* Trees */}
        <Tree position={[-1.8, 0, -0.5]} scale={1.2} />
        <Tree position={[-2.0, 0, 0.5]} scale={0.8} />
        <Tree position={[1.5, 0, -1.5]} scale={1} />
        <Tree position={[2.0, 0, -0.8]} scale={0.9} />
        <Tree position={[0.8, 0, 1.8]} scale={1.1} />
        <Tree position={[-0.5, 0, -1.8]} scale={0.8} />

        {/* Floating Rings */}
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[3.2, 0.02, 16, 100]} />
          <meshBasicMaterial color="#A5D6A7" transparent opacity={0.5} />
        </mesh>
        <mesh rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
          <torusGeometry args={[3.8, 0.015, 16, 100]} />
          <meshBasicMaterial color="#66BB6A" transparent opacity={0.3} />
        </mesh>

        {/* Glass Spheres (Emerald colored) */}
        {[
          [-3, 1, 2], [3, 2, -1], [-2, 2.5, -2], [2, 0.5, 3]
        ].map((pos, i) => (
          <Float key={i} speed={2} floatIntensity={2} position={new THREE.Vector3(...pos)}>
            <mesh>
              <sphereGeometry args={[0.15 + Math.random() * 0.1, 32, 32]} />
              <meshPhysicalMaterial 
                color="#66BB6A"
                transmission={0.9}
                opacity={1}
                metalness={0.2}
                roughness={0.1}
                ior={1.5}
              />
            </mesh>
          </Float>
        ))}

        <Sparkles count={50} scale={6} size={2} speed={0.4} color="#A5D6A7" />
      </group>
    </Float>
  );
}

export default function Hero3DScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas 
        camera={{ position: [0, 2, 8], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
        shadows
      >
        <color attach="background" args={["#0F3812"]} />
        <ambientLight intensity={0.6} />
        
        {/* Warm sunlight */}
        <directionalLight 
          position={[5, 5, 5]} 
          intensity={1.5} 
          color="#FFE082" 
          castShadow 
          shadow-mapSize={[1024, 1024]}
        />
        
        {/* Soft fill light */}
        <directionalLight 
          position={[-5, 5, -5]} 
          intensity={0.5} 
          color="#A5D6A7" 
        />

        <FloatingIsland />
        
        <Environment preset="city" />
        
        <ContactShadows position={[1, -2, 0]} opacity={0.5} scale={15} blur={2} far={4} color="#000000" />
      </Canvas>
    </div>
  );
}
