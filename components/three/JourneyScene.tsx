"use client";

import { FC, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useMotionValueEvent, type MotionValue } from "framer-motion";
import { mulberry32 } from "@/lib/random";

const GREEN = "#27c93f";
const MINT = "#4ec9b0";
const BLUE = "#569cd6";
const GLOW = "#dcdcaa";

interface JourneySceneProps {
  className?: string;
  progress: MotionValue<number>;
}

export const JourneyScene: FC<JourneySceneProps> = ({ className, progress }) => {
  const progressRef = useRef(0);

  useMotionValueEvent(progress, "change", (value) => {
    progressRef.current = value;
  });

  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 1, 17], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <MilestonePath progressRef={progressRef} />
      </Canvas>
    </div>
  );
};

interface MilestonePathProps {
  progressRef: React.RefObject<number>;
}

function MilestonePath({ progressRef }: MilestonePathProps) {
  const outer = useRef<THREE.Group>(null);
  const cursor = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  const curve = useMemo(() => {
    const rand = mulberry32(21);
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < 7; i++) {
      const x = (i - 3) * 2.3;
      const y = Math.sin(i * 0.9) * 1.4 + (i - 3) * 0.5 + (rand() - 0.5) * 0.4;
      const z = Math.sin(i * 1.3) * 1.5;
      pts.push(new THREE.Vector3(x, y, z));
    }
    return new THREE.CatmullRomCurve3(pts);
  }, []);

  const tubeGeom = useMemo(() => new THREE.TubeGeometry(curve, 200, 0.07, 8, false), [curve]);
  const coreLine = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(curve.getSpacedPoints(140));
    return new THREE.Line(
      geo,
      new THREE.LineBasicMaterial({ color: GLOW, transparent: true, opacity: 0.7 })
    );
  }, [curve]);

  const waypoints = useMemo(() => {
    const rand = mulberry32(22);
    const count = 13;
    const arr: { pos: THREE.Vector3; color: string; seed: number }[] = [];
    for (let i = 0; i < count; i++) {
      arr.push({
        pos: curve.getPoint(i / (count - 1)),
        color: i % 3 === 0 ? GREEN : i % 3 === 1 ? BLUE : MINT,
        seed: rand() * Math.PI * 2,
      });
    }
    return arr;
  }, [curve]);

  useFrame(({ clock, camera }, delta) => {
    const p = progressRef.current;
    const eased = p * p * (3 - 2 * p);
    const travel = (p * 0.85 + clock.elapsedTime * 0.03) % 1;

    if (outer.current) {
      outer.current.rotation.y = p * Math.PI * 0.9 + Math.sin(clock.elapsedTime * 0.06) * 0.18;
      outer.current.rotation.x = p * Math.PI * 0.18;
    }
    if (cursor.current) {
      cursor.current.position.copy(curve.getPoint(travel));
      cursor.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 3.5) * 0.15);
    }
    if (halo.current) {
      halo.current.position.copy(curve.getPoint(travel));
    }
    if (ring1.current) ring1.current.rotation.z += delta * 0.12;
    if (ring2.current) ring2.current.rotation.x += delta * 0.1;

    // Zoom in as the timeline advances (left to right), reverse on scroll back
    camera.position.z = 17 - eased * 7;
    camera.position.y = 1 + Math.sin(p * Math.PI) * 1.6;
    camera.position.x = Math.sin(p * Math.PI) * 1.5;
    camera.lookAt(0, 0.5, 0);
  });

  return (
    <group ref={outer}>
      {/* Path tube + glowing core line */}
      <mesh geometry={tubeGeom}>
        <meshBasicMaterial color={GREEN} transparent opacity={0.35} depthWrite={false} />
      </mesh>
      <primitive object={coreLine} />

      {/* Milestone waypoints */}
      {waypoints.map((w, i) => (
        <Waypoint key={i} pos={w.pos} color={w.color} seed={w.seed} />
      ))}

      {/* Traveling cursor */}
      <mesh ref={cursor}>
        <sphereGeometry args={[0.28, 20, 20]} />
        <meshBasicMaterial color={GREEN} transparent opacity={0.95} />
      </mesh>
      <mesh ref={halo}>
        <sphereGeometry args={[0.55, 16, 16]} />
        <meshBasicMaterial color={GREEN} transparent opacity={0.12} depthWrite={false} />
      </mesh>

      {/* Orbit rings */}
      <mesh ref={ring1} rotation={[Math.PI / 2.4, 0.4, 0]}>
        <torusGeometry args={[4.4, 0.018, 10, 140]} />
        <meshBasicMaterial color={BLUE} transparent opacity={0.35} />
      </mesh>
      <mesh ref={ring2} rotation={[-Math.PI / 3, -0.5, 0]}>
        <torusGeometry args={[4.9, 0.015, 10, 140]} />
        <meshBasicMaterial color={MINT} transparent opacity={0.3} />
      </mesh>

      <Particles />
    </group>
  );
}

interface WaypointProps {
  pos: THREE.Vector3;
  color: string;
  seed: number;
}

function Waypoint({ pos, color, seed }: WaypointProps) {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (mesh.current) {
      mesh.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 2 + seed) * 0.18);
    }
  });

  return (
    <mesh ref={mesh} position={pos}>
      <sphereGeometry args={[0.16, 14, 14]} />
      <meshBasicMaterial color={color} transparent opacity={0.9} />
    </mesh>
  );
}

function Particles() {
  const geometry = useMemo(() => {
    const count = 500;
    const positions = new Float32Array(count * 3);
    const rand = mulberry32(27);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 15;
      positions[i * 3 + 1] = (rand() - 0.5) * 15;
      positions[i * 3 + 2] = (rand() - 0.5) * 15 - 2;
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
