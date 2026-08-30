import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Stars, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group, Mesh } from "three";

/** Stylised developer workstation: monitor + code lines + keyboard, floating in space. */
function Workstation() {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = Math.sin(t * 0.25) * 0.25;
    group.current.position.y = Math.sin(t * 0.6) * 0.08;
  });

  const codeLines = [0.62, 0.9, 0.45, 0.78, 0.55, 0.35];

  return (
    <group ref={group} rotation={[0.06, -0.25, 0]}>
      {/* screen body */}
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[2.6, 1.6, 0.09]} />
        <meshStandardMaterial color="#0b1220" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* glowing display */}
      <mesh position={[0, 0.35, 0.055]}>
        <planeGeometry args={[2.42, 1.42]} />
        <meshStandardMaterial color="#0a1a33" emissive="#1d4ed8" emissiveIntensity={0.75} roughness={0.2} />
      </mesh>
      {/* code lines */}
      {codeLines.map((w, i) => (
        <mesh key={i} position={[-1.1 + w / 2, 0.92 - i * 0.2, 0.07]}>
          <planeGeometry args={[w, 0.065]} />
          <meshBasicMaterial color={i % 3 === 0 ? "#60a5fa" : i % 3 === 1 ? "#a78bfa" : "#93c5fd"} toneMapped={false} />
        </mesh>
      ))}
      {/* stand */}
      <mesh position={[0, -0.62, 0]}>
        <cylinderGeometry args={[0.09, 0.09, 0.5, 24]} />
        <meshStandardMaterial color="#111827" metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.88, 0.12]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.62, 0.62, 0.05, 40]} />
        <meshStandardMaterial color="#0b1220" metalness={0.9} roughness={0.35} />
      </mesh>
      {/* keyboard */}
      <mesh position={[0, -0.92, 0.95]} rotation={[-0.18, 0, 0]}>
        <boxGeometry args={[1.9, 0.06, 0.62]} />
        <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.4} emissive="#1e3a8a" emissiveIntensity={0.22} />
      </mesh>
    </group>
  );
}

function Orb() {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (ref.current) {
      ref.current.rotation.y += dt * 0.2;
      ref.current.rotation.x += dt * 0.08;
    }
  });
  return (
    <Float speed={1.6} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={ref} position={[3.9, 1.8, -4]} scale={0.6}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial color="#3b82f6" emissive="#1e40af" emissiveIntensity={0.6} distort={0.42} speed={1.5} roughness={0.15} metalness={0.9} />
      </mesh>
    </Float>
  );
}

function Rings() {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * 0.12;
  });
  return (
    <group ref={ref} position={[-3.8, -1.4, -4]}>
      <mesh rotation={[1.1, 0.3, 0]}>
        <torusGeometry args={[1.1, 0.02, 16, 100]} />
        <meshBasicMaterial color="#60a5fa" toneMapped={false} />
      </mesh>
      <mesh rotation={[0.4, 1.1, 0]}>
        <torusGeometry args={[1.45, 0.015, 16, 100]} />
        <meshBasicMaterial color="#a78bfa" toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Subtle camera parallax driven by pointer position. */
function Parallax() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    camera.position.x += (pointer.x * 0.7 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.4 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10 pointer-events-none opacity-35" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 11], fov: 45 }} dpr={[1, 1.8]} gl={{ antialias: true, powerPreference: "high-performance" }}>
        <color attach="background" args={["#05070f"]} />
        <fog attach="fog" args={["#05070f", 8, 18]} />
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 5, 5]} intensity={40} distance={30} color="#60a5fa" />
        <pointLight position={[-5, -3, 2]} intensity={25} distance={30} color="#a78bfa" />
        <spotLight position={[0, 6, 4]} angle={0.5} penumbra={1} intensity={30} color="#93c5fd" />
        <Suspense fallback={null}>
          <Stars radius={60} depth={40} count={2200} factor={4} fade speed={0.5} />
          <Sparkles count={60} scale={9} size={2.5} speed={0.35} color="#60a5fa" />
          <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.6}>
            <group scale={0.4} position={[2.6, 0.3, -3]}><Workstation /></group>
          </Float>
          <Orb />
          <Rings />
        </Suspense>
        <Parallax />
      </Canvas>
    </div>
  );
}
