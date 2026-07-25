"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Deterministic pseudo-random in [0, 1) — keeps particle layout "random-looking"
// without calling Math.random() during render (render must stay pure).
function hash(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function Burst({
  color,
  count,
  spread,
  onDone,
}: {
  color: string;
  count: number;
  spread: number;
  onDone?: () => void;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const elapsed = useRef(0);
  const fired = useRef(false);

  const velocities = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = hash(i * 3.1) * Math.PI * 2;
      const phi = Math.acos(hash(i * 7.7 + 1) * 2 - 1);
      const speed = (0.5 + hash(i * 5.3 + 2) * 0.9) * spread;
      arr[i * 3] = Math.sin(phi) * Math.cos(theta) * speed;
      arr[i * 3 + 1] = Math.sin(phi) * Math.sin(theta) * speed + 0.6;
      arr[i * 3 + 2] = Math.cos(phi) * speed * 0.6;
    }
    return arr;
  }, [count, spread]);

  const positions = useMemo(() => new Float32Array(count * 3), [count]);

  useFrame((_, delta) => {
    const geom = pointsRef.current?.geometry;
    if (!geom) return;
    elapsed.current += delta;
    const t = elapsed.current;
    const posAttr = geom.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3] = velocities[i * 3] * t;
      arr[i * 3 + 1] = velocities[i * 3 + 1] * t - 0.9 * t * t;
      arr[i * 3 + 2] = velocities[i * 3 + 2] * t;
    }
    posAttr.needsUpdate = true;

    const mat = pointsRef.current!.material as THREE.PointsMaterial;
    mat.opacity = Math.max(0, 1 - t / 1.05);

    if (t > 1.05 && !fired.current) {
      fired.current = true;
      onDone?.();
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={0.1}
        sizeAttenuation
        transparent
        opacity={1}
        depthWrite={false}
      />
    </points>
  );
}

export default function ParticleBurst({
  triggerKey,
  color = "#f26a1b",
  count = 120,
  spread = 2,
  onDone,
}: {
  triggerKey: number | string;
  color?: string;
  count?: number;
  spread?: number;
  onDone?: () => void;
}) {
  return (
    <div className="pointer-events-none absolute inset-0">
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
        <Burst key={triggerKey} color={color} count={count} spread={spread} onDone={onDone} />
      </Canvas>
    </div>
  );
}
