"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Deterministic pseudo-random in [0, 1) — keeps the dust cloud "random-looking"
// without calling Math.random() during render (render must stay pure).
function hash(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function SpinningMark() {
  const meshRef = useRef<THREE.Mesh>(null);
  const dustRef = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.35;
      meshRef.current.rotation.y += delta * 0.55;
    }
    if (dustRef.current) {
      dustRef.current.rotation.y -= delta * 0.15;
    }
  });

  const dustPositions = useMemo(() => {
    const count = 60;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.8 + hash(i * 2.1) * 0.6;
      const theta = hash(i * 3.7 + 1) * Math.PI * 2;
      const phi = Math.acos(hash(i * 5.9 + 2) * 2 - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshStandardMaterial
          color="#f26a1b"
          emissive="#f26a1b"
          emissiveIntensity={0.5}
          wireframe
        />
      </mesh>
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dustPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#2bb98f" size={0.045} sizeAttenuation transparent opacity={0.85} />
      </points>
    </group>
  );
}

const SEEN_KEY = "chamkeela-intro-seen";

// Runs once, synchronously, as the lazy initial value for `visible` — this is
// the sanctioned place for one-off environment reads (sessionStorage, matchMedia),
// so we don't need a `useEffect` just to flip visibility on mount.
function computeInitialVisibility() {
  if (typeof window === "undefined") return false;
  try {
    const alreadySeen = sessionStorage.getItem(SEEN_KEY) === "1";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return !alreadySeen && !reducedMotion;
  } catch {
    return false;
  }
}

export default function LoadingIntro() {
  const [visible, setVisible] = useState(computeInitialVisibility);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;

    const fadeTimer = setTimeout(() => setFading(true), 1050);
    const hideTimer = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* ignore */
      }
    }, 1500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-ink-950 transition-opacity duration-400 ease-out ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="h-36 w-36">
        <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }}>
          <ambientLight intensity={0.7} />
          <pointLight position={[3, 3, 3]} intensity={1.4} />
          <SpinningMark />
        </Canvas>
      </div>
      <p className="font-display text-lg font-semibold tracking-tight text-white">
        Chamkeela
      </p>
    </div>
  );
}
