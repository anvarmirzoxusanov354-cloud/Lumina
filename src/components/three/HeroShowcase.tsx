"use client";

import { Component, ReactNode, Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Center,
  ContactShadows,
  Environment,
  Float,
  OrbitControls,
  RoundedBox,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";

const COLORS = [
  { name: "Burgundy Titanium", hex: "#5b1a26" },
  { name: "Obsidian Black", hex: "#1c1f26" },
  { name: "Electric Blue", hex: "#2563eb" },
  { name: "Natural Titanium", hex: "#9ca3af" },
];

class ModelErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function RealGlbModel({ url, color }: { url: string; color: string }) {
  const { scene } = useGLTF(url);
  const group = useRef<THREE.Group>(null);

  useEffect(() => {
    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (mat && mat.name.toLowerCase().includes("body")) {
          mat.color.set(color);
          mat.metalness = 0.88;
          mat.roughness = 0.18;
          mat.needsUpdate = true;
        }
      }
    });
  }, [scene, color]);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={group}>
      <Center>
        <primitive object={scene} scale={8} />
      </Center>
    </group>
  );
}

function FallbackPhoneModel({ color }: { color: string }) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={group}>
      <RoundedBox args={[1.55, 3.18, 0.16]} radius={0.18} smoothness={6} castShadow>
        <meshStandardMaterial color={color} metalness={0.92} roughness={0.16} />
      </RoundedBox>
      <RoundedBox args={[1.42, 3.04, 0.02]} radius={0.14} position={[0, 0, 0.08]}>
        <meshPhysicalMaterial
          color="#05070c"
          metalness={0.2}
          roughness={0.05}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </RoundedBox>
      <RoundedBox args={[0.64, 0.7, 0.06]} radius={0.12} position={[-0.36, 1.12, -0.09]}>
        <meshStandardMaterial color={color} metalness={0.85} roughness={0.22} />
      </RoundedBox>
      {[
        [-0.5, 1.28, -0.12],
        [-0.5, 0.96, -0.12],
        [-0.22, 1.12, -0.12],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.04, 32]} />
          <meshStandardMaterial color="#0b1020" metalness={1} roughness={0.08} />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroShowcase() {
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  return (
    <div className="relative h-[440px] w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#1a0b10] via-black to-zinc-950 backdrop-blur-xl sm:h-[520px]">
      <div className="absolute left-5 top-5 z-10 rounded-full border border-rose-500/30 bg-rose-950/50 px-3 py-1 text-[11px] font-medium text-rose-200 backdrop-blur-md">
        iPhone 18 Pro Max · {selectedColor.name}
      </div>

      <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 4.8], fov: 38 }}>
        <ambientLight intensity={0.45} />
        <spotLight position={[6, 8, 6]} angle={0.3} penumbra={1} intensity={2.2} castShadow />
        <pointLight position={[-5, -3, -4]} intensity={0.9} color="#be123c" />
        <Environment preset="studio" />

        <Float speed={1.5} rotationIntensity={0.22} floatIntensity={0.38}>
          <ModelErrorBoundary fallback={<FallbackPhoneModel color={selectedColor.hex} />}>
            <Suspense fallback={<FallbackPhoneModel color={selectedColor.hex} />}>
              <RealGlbModel url="/models/iphone-18-pro-max.glb" color={selectedColor.hex} />
            </Suspense>
          </ModelErrorBoundary>
        </Float>

        <ContactShadows position={[0, -2, 0]} opacity={0.45} scale={8} blur={2.4} />
        <OrbitControls enablePan={false} minDistance={2.8} maxDistance={7.5} />
      </Canvas>

      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-black/60 px-4 py-2 backdrop-blur-md">
        <span className="hidden text-xs font-medium text-zinc-300 sm:inline">
          {selectedColor.name}
        </span>
        <div className="flex items-center gap-2">
          {COLORS.map((c) => (
            <button
              key={c.name}
              onClick={() => setSelectedColor(c)}
              aria-label={c.name}
              className={`h-5 w-5 rounded-full border transition-transform hover:scale-110 ${
                selectedColor.hex === c.hex
                  ? "scale-110 border-white ring-2 ring-rose-500/60"
                  : "border-white/30"
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}