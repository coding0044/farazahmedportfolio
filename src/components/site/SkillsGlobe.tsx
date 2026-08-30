import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import { Text, OrbitControls, Stars } from "@react-three/drei";
import type { Group } from "three";
import * as THREE from "three";

function fib(n: number) {
  const pts: [number, number, number][] = [];
  const phi = Math.PI * (Math.sqrt(5) - 1);
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = phi * i;
    pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
  }
  return pts;
}

function Sphere({ skills }: { skills: { name: string }[] }) {
  const group = useRef<Group>(null);
  const pts = useMemo(() => fib(Math.max(skills.length, 12)), [skills.length]);

  useFrame((_, dt) => {
    if (group.current) {
      group.current.rotation.y += dt * 0.15;
      group.current.rotation.x += dt * 0.04;
    }
  });

  const R = 3;
  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[R * 0.72, 48, 48]} />
        <meshStandardMaterial
          color={new THREE.Color("#3b82f6")}
          emissive={new THREE.Color("#1e40af")}
          emissiveIntensity={0.35}
          transparent
          opacity={0.15}
          wireframe
        />
      </mesh>
      {skills.map((s, i) => {
        const [x, y, z] = pts[i];
        return (
          <Text
            key={s.name + i}
            position={[x * R, y * R, z * R]}
            fontSize={0.22}
            color="#e2e8f0"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.005}
            outlineColor="#3b82f6"
          >
            {s.name}
          </Text>
        );
      })}
    </group>
  );
}

export function SkillsGlobe({ skills }: { skills: { name: string }[] }) {
  return (
    <div className="w-full h-[520px] rounded-2xl glass overflow-hidden">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }} dpr={[1, 2]}>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1.2} color="#60a5fa" />
        <pointLight position={[-10, -10, -10]} intensity={0.6} color="#a78bfa" />
        <Suspense fallback={null}>
          <Stars radius={40} depth={30} count={2000} factor={3} fade speed={0.5} />
          <Sphere skills={skills} />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
      </Canvas>
    </div>
  );
}
