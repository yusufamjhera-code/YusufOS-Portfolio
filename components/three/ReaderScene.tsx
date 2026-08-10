"use client";

import { FC, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { mulberry32 } from "@/lib/random";

const CORE = "#ce9178";
const RING = "#569cd6";
const PAGE = "#4ec9b0";
const GLOW = "#dcdcaa";

interface ReaderSceneProps {
  className?: string;
}

export const ReaderScene: FC<ReaderSceneProps> = ({ className }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    progressRef.current = value;
  });

  return (
    <div ref={wrapperRef} className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 15], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <PublicationOrbit progressRef={progressRef} />
      </Canvas>
    </div>
  );
};

interface PublicationOrbitProps {
  progressRef: React.RefObject<number>;
}

function PublicationOrbit({ progressRef }: PublicationOrbitProps) {
  const outer = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);

  const papers = useMemo(() => {
    const rand = mulberry32(11);
    const count = 7;
    const colors = [PAGE, RING, CORE];
    const arr: {
      position: [number, number, number];
      rotation: [number, number, number];
      color: string;
      seed: number;
    }[] = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      arr.push({
        position: [Math.cos(angle) * 3.4, Math.sin(angle) * 1.15, Math.sin(angle) * 1.5],
        rotation: [0.35, -angle, 0.18],
        color: colors[i % 3],
        seed: rand() * Math.PI * 2,
      });
    }
    return arr;
  }, []);

  useFrame(({ camera }, delta) => {
    const p = progressRef.current;

    if (outer.current) {
      outer.current.rotation.y = p * Math.PI * 2.5;
      outer.current.rotation.x = p * Math.PI * 0.35;
    }
    if (core.current) {
      core.current.rotation.y += delta * 0.35;
      core.current.rotation.x += delta * 0.12;
    }
    if (halo.current) {
      halo.current.rotation.z += delta * 0.1;
    }
    if (ringA.current) {
      ringA.current.rotation.z += delta * 0.14;
      ringA.current.rotation.x += delta * 0.05;
    }
    if (ringB.current) {
      ringB.current.rotation.x += delta * 0.11;
      ringB.current.rotation.y += delta * 0.04;
    }

    camera.position.z = 15 - p * 4.5;
    camera.position.x = Math.sin(p * Math.PI) * 1.4;
    camera.position.y = -p * 1.1;
    camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={outer}>
      {/* Orbit rings */}
      <mesh ref={ringA} rotation={[Math.PI / 2.6, 0.3, 0]}>
        <torusGeometry args={[3.9, 0.02, 10, 140]} />
        <meshBasicMaterial color={RING} transparent opacity={0.35} />
      </mesh>
      <mesh ref={ringB} rotation={[-Math.PI / 3.2, -0.4, 0]}>
        <torusGeometry args={[4.4, 0.015, 10, 140]} />
        <meshBasicMaterial color={CORE} transparent opacity={0.3} />
      </mesh>

      {/* Pulsing core */}
      <mesh ref={core}>
        <icosahedronGeometry args={[0.9, 0]} />
        <meshBasicMaterial color={CORE} wireframe transparent opacity={0.85} />
      </mesh>
      <mesh ref={halo} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.15, 0.015, 10, 90]} />
        <meshBasicMaterial color={GLOW} transparent opacity={0.5} />
      </mesh>

      {/* Floating document pages */}
      {papers.map((paper, i) => (
        <FloatingPaper key={i} {...paper} />
      ))}

      <Constellation />
      <Particles />
    </group>
  );
}

interface FloatingPaperProps {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
  seed: number;
}

function FloatingPaper({ position, rotation, color, seed }: FloatingPaperProps) {
  const inner = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (inner.current) {
      inner.current.rotation.y += 0.005;
      inner.current.position.y = Math.sin(clock.elapsedTime * 0.7 + seed) * 0.3;
    }
  });

  const frameGeom = useMemo(() => new THREE.PlaneGeometry(1.5, 2), []);
  const textGeom = useMemo(() => new THREE.PlaneGeometry(1.05, 0.06), []);

  return (
    <group position={position} rotation={rotation}>
      <group ref={inner}>
        <mesh>
          <planeGeometry args={[1.5, 2]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.18}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        <lineSegments geometry={frameGeom}>
          <lineBasicMaterial color={color} transparent opacity={0.9} />
        </lineSegments>
        {[0, 1, 2, 3].map((line) => (
          <mesh key={line} geometry={textGeom} position={[0, 0.6 - line * 0.34, 0.02]}>
            <meshBasicMaterial color={color} transparent opacity={0.45} depthWrite={false} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Constellation() {
  const group = useRef<THREE.Group>(null);

  const { points, lines } = useMemo(() => {
    const rand = mulberry32(3);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 40; i++) {
      pts.push(
        new THREE.Vector3(
          (rand() - 0.5) * 9,
          (rand() - 0.5) * 9,
          (rand() - 0.5) * 9
        )
      );
    }
    const positions: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 2.1) {
          positions.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }
    return {
      points: pts,
      lines: new Float32Array(positions),
    };
  }, []);

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.05;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  const lineGeom = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(lines, 3));
    return geo;
  }, [lines]);

  return (
    <group ref={group}>
      <lineSegments geometry={lineGeom}>
        <lineBasicMaterial color={GLOW} transparent opacity={0.18} depthWrite={false} />
      </lineSegments>
      {points.map((pt, i) => (
        <mesh key={i} position={pt}>
          <sphereGeometry args={[0.055, 8, 8]} />
          <meshBasicMaterial color={i % 3 === 0 ? CORE : RING} transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
}

function Particles() {
  const geometry = useMemo(() => {
    const count = 500;
    const positions = new Float32Array(count * 3);
    const rand = mulberry32(7);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 14;
      positions[i * 3 + 1] = (rand() - 0.5) * 14;
      positions[i * 3 + 2] = (rand() - 0.5) * 14 - 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        size={0.06}
        color={GLOW}
        transparent
        opacity={0.35}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
