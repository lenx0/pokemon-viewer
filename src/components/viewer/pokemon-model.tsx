"use client";

import { useEffect, useMemo, useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import { Box3, Group, Vector3 } from "three";

interface PokemonModelProps {
  url: string;
  animationIndex: number;
  onAnimations?: (names: string[]) => void;
  /** target world height the model is normalized to */
  targetSize?: number;
}

/**
 * Loads a Draco-compressed GLB, auto-centers + scales it to a consistent
 * size, and plays its skeletal animation (if any). Transform is applied on
 * wrapper groups so the cached GLTF scene is never mutated.
 */
export function PokemonModel({ url, animationIndex, onAnimations, targetSize = 2.5 }: PokemonModelProps) {
  const group = useRef<Group>(null);
  const { scene, animations } = useGLTF(url, true);
  const { actions, names } = useAnimations(animations, group);

  const { scale, center } = useMemo(() => {
    const box = new Box3().setFromObject(scene);
    const size = box.getSize(new Vector3());
    const c = box.getCenter(new Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    return { scale: targetSize / maxDim, center: c };
  }, [scene, targetSize]);

  useEffect(() => {
    scene.traverse((obj) => {
      obj.castShadow = true;
      obj.receiveShadow = true;
    });
  }, [scene]);

  useEffect(() => {
    onAnimations?.(names);
  }, [names, onAnimations]);

  useEffect(() => {
    if (!names.length) return;
    const name = names[Math.min(animationIndex, names.length - 1)];
    const action = actions[name];
    if (!action) return;
    action.reset().fadeIn(0.35).play();
    return () => {
      action.fadeOut(0.35);
    };
  }, [actions, names, animationIndex]);

  return (
    <group ref={group} scale={scale}>
      <group position={[-center.x, -center.y, -center.z]}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

export function preloadModel(url: string) {
  useGLTF.preload(url, true);
}
