"use client";

import { FC, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { MotionValue } from "framer-motion";
import { mulberry32 } from "@/lib/random";

const PRIMARY = "#4ec9b0";
const SECONDARY = "#569cd6";
const SUCCESS = "#27c93f";
const PURPLE = "#c586c0";

const CAMERA_Z = 16;
const CONTENT_RADIUS = 8.7;
const BASE_SCALE = 0.82;

interface MissionSceneProps {
  className?: string;
  reducedMotion?: boolean;
  zoom: MotionValue<number>;
}

export const MissionScene: FC<MissionSceneProps> = ({ className, reducedMotion, zoom }) => {
  if (reducedMotion) return null;

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, CAMERA_Z], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <CameraRig />
        <ZoomGroup zoom={zoom}>
          <FitScale>
            <TorusKnot radius={1.6} tube={0.32} color={PRIMARY} opacity={0.55} speed={0.45} />
            <WireSphere radius={3.4} color={PURPLE} opacity={0.14} speed={-0.12} />
            <Satellite radius={4.6} color={SUCCESS} tilt={[0.7, 0.2, 0]} speed={0.35} />
            <Satellite radius={5.4} color={SECONDARY} tilt={[0.3, -0.7, 0]} speed={-0.28} />
            <ParticleShell count={2200} radius={7.0} color={SECONDARY} />
          </FitScale>
        </ZoomGroup>
      </Canvas>
    </div>
  );
};

function CameraRig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 1.8 - camera.position.x) * 0.035;
    camera.position.y += (pointer.y * 1.2 - camera.position.y) * 0.035;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function ZoomGroup({ zoom, children }: { zoom: MotionValue<number>; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const current = useRef(1);
  useFrame((_, delta) => {
    if (!ref.current) return;
    const target = zoom.get();
    current.current += (target - current.current) * Math.min(delta * 3.5, 1);
    ref.current.scale.setScalar(current.current);
  });
  return <group ref={ref}>{children}</group>;
}

function FitScale({ children }: { children: React.ReactNode }) {
  const { size } = useThree();
  const scale = useMemo(() => {
    const halfVertical = Math.tan((55 * Math.PI) / 360) * CAMERA_Z;
    const halfHorizontal = halfVertical * (size.width / size.height);
    return (Math.max(halfHorizontal, halfVertical) / CONTENT_RADIUS) * BASE_SCALE;
  }, [size.width, size.height]);
  return <group scale={scale}>{children}</group>;
}

interface TorusKnotProps {
  radius: number;
  tube: number;
  color: string;
  opacity: number;
  speed: number;
}

function TorusKnot({ radius, tube, color, opacity, speed }: TorusKnotProps) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * speed;
    ref.current.rotation.z += delta * speed * 0.4;
  });
  return (
    <mesh ref={ref}>
      <torusKnotGeometry args={[radius, tube, 160, 24]} />
      <meshBasicMaterial color={color} wireframe transparent opacity={opacity} />
    </mesh>
  );
}

interface WireSphereProps {
  radius: number;
  color: string;
  opacity: number;
  speed: number;
}

function WireSphere({ radius, color, opacity, speed }: WireSphereProps) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * speed;
    ref.current.rotation.x += delta * speed * 0.4;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[radius, 20, 20]} />
      <meshBasicMaterial color={color} wireframe transparent opacity={opacity} />
    </mesh>
  );
}

interface SatelliteProps {
  radius: number;
  color: string;
  tilt: [number, number, number];
  speed: number;
}

function Satellite({ radius, color, tilt, speed }: SatelliteProps) {
  const groupRef = useRef<THREE.Group>(null);
  const orbiterRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.z += delta * speed;
    if (orbiterRef.current) orbiterRef.current.rotation.x += delta * speed * 0.5;
  });
  return (
    <group ref={groupRef} rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.016, 8, 128]} />
        <meshBasicMaterial color={color} transparent opacity={0.65} />
      </mesh>
      <group ref={orbiterRef}>
        <mesh position={[radius, 0, 0]}>
          <icosahedronGeometry args={[0.14, 1]} />
          <meshBasicMaterial color={color} wireframe />
        </mesh>
        <mesh position={[-radius, 0, 0]}>
          <icosahedronGeometry args={[0.1, 1]} />
          <meshBasicMaterial color={color} wireframe />
        </mesh>
      </group>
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
    const rand = mulberry32(7);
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
    ref.current.rotation.y += delta * 0.04;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.045}
        color={color}
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
