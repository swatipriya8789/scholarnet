"use client";

import { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars, Text, Sphere } from "@react-three/drei";
import * as THREE from "three";

interface SkillNode {
  id: string;
  label: string;
  level: number;
  position: [number, number, number];
  color: string;
  earned: boolean;
  children: string[];
}

const skillNodes: SkillNode[] = [
  { id: "root", label: "Developer", level: 5, position: [0, 0, 0], color: "#4f8ef7", earned: true, children: ["python", "js", "tools"] },
  { id: "python", label: "Python", level: 4, position: [-3, 2, 0], color: "#8b5cf6", earned: true, children: ["ml", "data"] },
  { id: "js", label: "JavaScript", level: 5, position: [0, 3, 0], color: "#f97316", earned: true, children: ["react", "node"] },
  { id: "tools", label: "DevTools", level: 3, position: [3, 2, 0], color: "#06b6d4", earned: true, children: ["git", "docker"] },
  { id: "ml", label: "ML/AI", level: 3, position: [-4, 4.5, 0], color: "#ec4899", earned: true, children: ["dl"] },
  { id: "data", label: "Data Science", level: 2, position: [-2, 4.5, 0], color: "#10b981", earned: true, children: [] },
  { id: "react", label: "React", level: 4, position: [-1, 5.5, 0], color: "#4f8ef7", earned: true, children: [] },
  { id: "node", label: "Node.js", level: 3, position: [1, 5.5, 0], color: "#10b981", earned: true, children: [] },
  { id: "git", label: "Git/GitHub", level: 5, position: [2.5, 4.5, 0], color: "#f97316", earned: true, children: [] },
  { id: "docker", label: "Docker", level: 2, position: [4, 4.5, 0], color: "#06b6d4", earned: false, children: [] },
  { id: "dl", label: "Deep Learning", level: 1, position: [-4.5, 6.5, 0], color: "#8b5cf6", earned: false, children: [] },
];

function SkillNodeMesh({ node }: { node: SkillNode }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01;
      if (node.earned) {
        const pulse = Math.sin(state.clock.elapsedTime * 2 + node.position[0]) * 0.05 + 1;
        meshRef.current.scale.setScalar(pulse);
      }
    }
    if (glowRef.current) {
      const glow = Math.abs(Math.sin(state.clock.elapsedTime * 1.5 + node.position[0]));
      glowRef.current.scale.setScalar(1 + glow * 0.3);
      (glowRef.current.material as THREE.MeshBasicMaterial).opacity = glow * 0.15;
    }
  });

  const color = new THREE.Color(node.color);
  const size = 0.2 + (node.level / 5) * 0.3;

  return (
    <group position={new THREE.Vector3(...node.position)}>
      {/* Glow sphere */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[size * 2, 16, 16]} />
        <meshBasicMaterial color={node.color} transparent opacity={0.1} />
      </mesh>

      {/* Main node */}
      <mesh ref={meshRef}>
        {node.level >= 4
          ? <octahedronGeometry args={[size, 0]} />
          : <sphereGeometry args={[size, 16, 16]} />
        }
        <meshStandardMaterial
          color={node.earned ? node.color : "#333355"}
          emissive={node.earned ? node.color : "#111133"}
          emissiveIntensity={node.earned ? 0.4 : 0.1}
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={node.earned ? 1 : 0.4}
        />
      </mesh>

      {/* Level indicator ring */}
      {node.earned && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[size * 1.5, 0.02, 8, 32]} />
          <meshBasicMaterial color={node.color} transparent opacity={0.5} />
        </mesh>
      )}
    </group>
  );
}

function ConnectionLines() {
  const lines = useMemo(() => {
    const result = [];
    for (const node of skillNodes) {
      for (const childId of node.children) {
        const child = skillNodes.find(n => n.id === childId);
        if (child) {
          const points = [
            new THREE.Vector3(...node.position),
            new THREE.Vector3(...child.position),
          ];
          const geometry = new THREE.BufferGeometry().setFromPoints(points);
          result.push({ geometry, color: node.color, earned: node.earned && child.earned });
        }
      }
    }
    return result;
  }, []);

  const linePrimitives = useMemo(() => {
    return lines.map((line) => {
      const material = new THREE.LineBasicMaterial({
        color: line.earned ? line.color : "#333355",
        transparent: true,
        opacity: line.earned ? 0.4 : 0.1,
      });
      return new THREE.Line(line.geometry, material);
    });
  }, [lines]);

  return (
    <group>
      {linePrimitives.map((lineObj, i) => (
        <primitive key={i} object={lineObj} />
      ))}
    </group>
  );
}

function ParticleField() {
  const count = 120;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return pos;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += 0.0005;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#4f8ef7" transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

export default function SkillTreeScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 3, 12], fov: 65 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
        style={{ background: 'transparent' }}
        onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 10, 5]} color="#4f8ef7" intensity={2} />
        <pointLight position={[-5, -5, 5]} color="#8b5cf6" intensity={1.5} />
        <pointLight position={[0, 0, 8]} color="#06b6d4" intensity={1} />

        <Suspense fallback={null}>
          <Stars radius={50} depth={30} count={800} factor={2} saturation={0.5} fade speed={0.3} />
          <ConnectionLines />
          {skillNodes.map((node) => (
            <SkillNodeMesh key={node.id} node={node} />
          ))}
          <ParticleField />
        </Suspense>
      </Canvas>
    </div>
  );
}
