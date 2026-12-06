"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { type Mesh, MathUtils } from "three";

function ScrollMesh({ storyId }: { storyId: string }) {
  const mesh = useRef<Mesh>(null);
  const progress = useRef(0);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const story = document.getElementById(storyId);
    if (!story) return;

    function updateProgress() {
      if (!story) return;
      const bounds = story.getBoundingClientRect();
      const scrollRange = Math.max(1, bounds.height - window.innerHeight);
      progress.current = MathUtils.clamp(-bounds.top / scrollRange, 0, 1);
      invalidate();
    }

    const observer = new ResizeObserver(updateProgress);
    observer.observe(story);
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [storyId, invalidate]);

  useFrame(() => {
    mesh.current?.rotation.set(0.35 + progress.current, progress.current * Math.PI * 2, 0.15);
  });

  return (
    <mesh ref={mesh} position={[0.55, 0, 0]}>
      <torusKnotGeometry args={[0.95, 0.27, 96, 16]} />
      <meshStandardMaterial color="#d69a64" roughness={0.35} metalness={0.35} />
    </mesh>
  );
}

export default function StoryScene({ storyId }: { storyId: string }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5] }}
      dpr={[1, 1.5]}
      fallback={<span />}
      frameloop="demand"
    >
      <ambientLight intensity={1.4} />
      <directionalLight position={[3, 4, 5]} intensity={3} />
      <ScrollMesh storyId={storyId} />
    </Canvas>
  );
}
