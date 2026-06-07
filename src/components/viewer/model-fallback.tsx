"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Group } from "three";

/**
 * Fallback shown when no GLB model is available: the Pokémon's high-res
 * Pokémon HOME render on a softly-lit, gently floating billboard so the
 * scene still feels three-dimensional.
 */
export function ModelFallback({ url }: { url: string }) {
  const group = useRef<Group>(null);
  const texture = useTexture(url);
  const aspect = texture.image ? texture.image.width / texture.image.height : 1;
  const h = 3;
  const w = h * aspect;

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.position.y = Math.sin(t * 1.1) * 0.12;
    group.current.rotation.y = Math.sin(t * 0.4) * 0.18;
  });

  return (
    <group ref={group}>
      <mesh>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial map={texture} transparent alphaTest={0.1} roughness={0.8} metalness={0} />
      </mesh>
    </group>
  );
}
