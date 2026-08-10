"use client";

import { FC, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { mulberry32 } from "@/lib/random";

const PRIMARY = "#4ec9b0";
const SECONDARY = "#569cd6";
const SUCCESS = "#27c93f";

interface ScrollSceneProps {
  className?: string;
}

export const ScrollScene: FC<ScrollSceneProps> = ({ className }) => {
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
        camera={{ position: [0, 0, 14], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ScrubGroup progressRef={progressRef} />
        <StarField count={900} range={60} />
      </Canvas>
    </div>
  );
};

interface ScrubGroupProps {
  progressRef: React.RefObject<number>;
}

function ScrubGroup({ progressRef }: ScrubGroupProps) {
  const outer = useRef<THREE.Group>(null);
  const knot = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame(({ camera }, delta) => {
    const p = progressRef.current;

    if (outer.current) {
      outer.current.rotation.y = p * Math.PI * 4;
      outer.current.rotation.x = p * Math.PI * 0.6;
    }
    if (knot.current) {
      knot.current.rotation.y += delta * 0.25;
      knot.current.rotation.x += delta * 0.08;
    }
    if (ring1.current) ring1.current.rotation.y += delta * 0.18;
    if (ring2.current) ring2.current.rotation.z += delta * 0.22;

    camera.position.z = 14 - p * 4.5;
    camera.position.x = Math.sin(p * Math.PI) * 1.6;
    camera.position.y = -p * 1.2;
    camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={outer}>
      <mesh ref={knot}>
        <torusKnotGeometry args={[2, 0.6, 160, 20]} />
        <meshBasicMaterial color={PRIMARY} wireframe transparent opacity={0.5} />
      </mesh>
      <mesh ref={ring1} rotation={[Math.PI / 3, 0.4, 0]}>
        <torusGeometry args={[3.6, 0.025, 10, 120]} />
        <meshBasicMaterial color={SECONDARY} transparent opacity={0.6} />
      </mesh>
      <mesh ref={ring2} rotation={[-Math.PI / 4, -0.5, 0]}>
        <torusGeometry args={[4.3, 0.02, 10, 120]} />
        <meshBasicMaterial color={SUCCESS} transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

interface StarFieldProps {
  count: number;
  range: number;
}

function StarField({ count, range }: StarFieldProps) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const rand = mulberry32(7);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * range * 2;
      positions[i * 3 + 1] = (rand() - 0.5) * range * 2;
      positions[i * 3 + 2] = (rand() - 0.5) * range * 2 - 4;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count, range]);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        size={0.06}
        color={SECONDARY}
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
