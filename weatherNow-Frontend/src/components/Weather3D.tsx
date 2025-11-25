import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

interface Weather3DProps {
  weatherType: string;
}

function AnimatedSphere({ weatherType }: { weatherType: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const colors = useMemo(() => {
    const type = weatherType.toLowerCase();
    if (type.includes('clear') || type.includes('sun')) {
      return { primary: '#fbbf24', secondary: '#f59e0b' };
    }
    if (type.includes('rain')) {
      return { primary: '#3b82f6', secondary: '#60a5fa' };
    }
    if (type.includes('cloud')) {
      return { primary: '#9ca3af', secondary: '#d1d5db' };
    }
    if (type.includes('snow')) {
      return { primary: '#e0f2fe', secondary: '#bae6fd' };
    }
    if (type.includes('thunder') || type.includes('storm')) {
      return { primary: '#8b5cf6', secondary: '#a78bfa' };
    }
    return { primary: '#60a5fa', secondary: '#93c5fd' };
  }, [weatherType]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Sphere ref={meshRef} args={[1, 100, 100]} scale={2}>
      <MeshDistortMaterial
        color={colors.primary}
        attach="material"
        distort={0.3}
        speed={1.5}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  );
}

function Particles() {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 500; i++) {
      const x = (Math.random() - 0.5) * 10;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 10;
      temp.push(x, y, z);
    }
    return new Float32Array(temp);
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#60a5fa"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export const Weather3D = ({ weatherType }: Weather3DProps) => {
  return (
    <div className="w-full h-[400px] rounded-2xl overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        <AnimatedSphere weatherType={weatherType} />
        <Particles />
        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.5}
          enablePan={false}
        />
      </Canvas>
    </div>
  );
};