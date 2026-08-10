"use client";

import { FC, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { mulberry32 } from "@/lib/random";

const PRIMARY = "#4ec9b0";
const SECONDARY = "#569cd6";
const SUCCESS = "#27c93f";

interface HeroSceneProps {
  className?: string;
  reducedMotion?: boolean;
}

export const HeroScene: FC<HeroSceneProps> = ({ className, reducedMotion }) => {
  if (reducedMotion) return null;

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 16], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <CameraRig />
        <FitScale>
          <WireIcosahedron radius={2.6} color={PRIMARY} opacity={0.5} speed={0.35} />
          <WireIcosahedron radius={4.4} color={SECONDARY} opacity={0.18} speed={-0.18} />
          <OrbitRing radius={5.6} color={SUCCESS} tilt={[0.5, 0.4, 0]} speed={0.25} />
          <OrbitRing radius={6.4} color={SECONDARY} tilt={[0.9, -0.3, 0]} speed={-0.16} />
          <ParticleShell count={1500} radius={7.5} color={SECONDARY} />
        </FitScale>
      </Canvas>
    </div>
  );
};

function CameraRig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 2.5 - camera.position.x) * 0.045;
    camera.position.y += (pointer.y * 1.8 - camera.position.y) * 0.045;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

const CAMERA_Z = 16;
const CONTENT_RADIUS = 8.7;
const FIT_MARGIN = 0.9;

function FitScale({ children }: { children: React.ReactNode }) {
  const { size } = useThree();
  const scale = useMemo(() => {
    const halfVertical = Math.tan((55 * Math.PI) / 360) * CAMERA_Z;
    const halfHorizontal = halfVertical * (size.width / size.height);
    return (Math.max(halfHorizontal, halfVertical) / CONTENT_RADIUS) * FIT_MARGIN;
  }, [size.width, size.height]);
  return <group scale={scale}>{children}</group>;
}

interface WireIcosahedronProps {
  radius: number;
  color: string;
  opacity: number;
  speed: number;
}

function WireIcosahedron({ radius, color, opacity, speed }: WireIcosahedronProps) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * speed;
    ref.current.rotation.x += delta * speed * 0.6;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[radius, 1]} />
      <meshBasicMaterial color={color} wireframe transparent opacity={opacity} />
    </mesh>
  );
}

interface OrbitRingProps {
  radius: number;
  color: string;
  tilt: [number, number, number];
  speed: number;
}

function OrbitRing({ radius, color, tilt, speed }: OrbitRingProps) {
  const ref = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * speed;
    if (ringRef.current) ringRef.current.rotation.x += delta * speed * 0.4;
  });
  return (
    <group ref={ref} rotation={tilt}>
      <mesh ref={ringRef}>
        <torusGeometry args={[radius, 0.018, 8, 128]} />
        <meshBasicMaterial color={color} transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

interface ParticleShellProps {
  count: number;
  radius: number;
  color: string;
}

function ParticleShell({ count, radius, color }: ParticleShellProps) {
  const ref = useRef<THREE.Points>(null);
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const rand = mulberry32(42);
    for (let i = 0; i < count; i++) {
      const r = radius * (0.8 + rand() * 0.35);
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count, radius]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.05;
    ref.current.rotation.x += delta * 0.01;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.05}
        color={color}
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
