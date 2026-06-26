"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Stars, Trail } from "@react-three/drei";
import * as THREE from "three";

function Globe() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y -= 0.001;
      wireRef.current.rotation.z += 0.0005;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <sphereGeometry args={[2.2, 64, 64]} />
        <MeshDistortMaterial
          color="#1a2a4a"
          distort={0.1}
          speed={0.8}
          roughness={0.4}
          metalness={0.8}
          emissive="#0a1a3a"
          emissiveIntensity={0.2}
        />
      </mesh>
      <mesh ref={wireRef}>
        <sphereGeometry args={[2.25, 32, 32]} />
        <meshBasicMaterial
          color="#4f8ef7"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>
    </group>
  );
}

function ConnectionLines() {
  const points = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      const theta = (i / 8) * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      return new THREE.Vector3(
        2.25 * Math.sin(phi) * Math.cos(theta),
        2.25 * Math.cos(phi),
        2.25 * Math.sin(phi) * Math.sin(theta)
      );
    });
  }, []);

  const lineGeometries = useMemo(() => {
    const geos = [];
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < Math.min(i + 3, points.length); j++) {
        const curve = new THREE.QuadraticBezierCurve3(
          points[i],
          new THREE.Vector3(
            (points[i].x + points[j].x) * 0.5 * 1.4,
            (points[i].y + points[j].y) * 0.5 * 1.4,
            (points[i].z + points[j].z) * 0.5 * 1.4
          ),
          points[j]
        );
        geos.push(curve.getPoints(20));
      }
    }
    return geos;
  }, [points]);

  const linePrimitives = useMemo(() => {
    return lineGeometries.map((pts) => {
      const geometry = new THREE.BufferGeometry().setFromPoints(pts);
      const material = new THREE.LineBasicMaterial({ color: "#4f8ef7", transparent: true, opacity: 0.25 });
      return new THREE.Line(geometry, material);
    });
  }, [lineGeometries]);

  return (
    <group>
      {linePrimitives.map((lineObj, i) => (
        <primitive key={i} object={lineObj} />
      ))}
      {points.map((point, i) => (
        <mesh key={i} position={point}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color="#00d4ff" />
        </mesh>
      ))}
    </group>
  );
}

function FloatingRings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.3;
      ring1.current.rotation.z = t * 0.2;
    }
    if (ring2.current) {
      ring2.current.rotation.y = t * 0.4;
      ring2.current.rotation.z = -t * 0.15;
    }
    if (ring3.current) {
      ring3.current.rotation.x = -t * 0.25;
      ring3.current.rotation.y = t * 0.35;
    }
  });

  return (
    <group>
      <mesh ref={ring1}>
        <torusGeometry args={[3.0, 0.015, 16, 100]} />
        <meshBasicMaterial color="#4f8ef7" transparent opacity={0.3} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[3.4, 0.012, 16, 100]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.2} />
      </mesh>
      <mesh ref={ring3}>
        <torusGeometry args={[3.8, 0.01, 16, 100]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.15} />
      </mesh>
    </group>
  );
}

function ParticleField() {
  const count = 200;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.cos(phi);
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.0005;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#4f8ef7"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function GlowLight() {
  const light = useRef<THREE.PointLight>(null);
  useFrame((state) => {
    if (light.current) {
      light.current.position.x = Math.sin(state.clock.elapsedTime * 0.5) * 4;
      light.current.position.y = Math.cos(state.clock.elapsedTime * 0.3) * 2;
    }
  });
  return <pointLight ref={light} color="#4f8ef7" intensity={2} distance={10} />;
}

export default function GlobeScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
        style={{ background: 'transparent' }}
        onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); }}
      >
        <ambientLight intensity={0.3} />
        <GlowLight />
        <pointLight position={[5, 5, 5]} color="#8b5cf6" intensity={1.5} />
        <pointLight position={[-5, -5, -5]} color="#06b6d4" intensity={1} />

        <Suspense fallback={null}>
          <Stars radius={50} depth={50} count={1500} factor={3} saturation={0.5} fade speed={0.5} />
          <Float speed={1} rotationIntensity={0.1} floatIntensity={0.2}>
            <Globe />
            <ConnectionLines />
          </Float>
          <FloatingRings />
          <ParticleField />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.3}
          maxPolarAngle={Math.PI * 0.8}
          minPolarAngle={Math.PI * 0.2}
        />
      </Canvas>
    </div>
  );
}
