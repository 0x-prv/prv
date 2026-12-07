"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { PLANE } from "./heroLayout";
import { lensFrag, lensVert } from "./shaders/lens";

type Props = {
  texture: THREE.Texture;
  lens: THREE.Vector3;
  lensRadius: { current: number };
  accent?: string;
};

export function CursorLens({
  texture,
  lens,
  lensRadius,
  accent = "#ff6a3d",
}: Props) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { camera } = useThree();

  const uniforms = useMemo(
    () => ({
      uTex: { value: texture },
      uCam: { value: new THREE.Vector3() },
      uAccent: { value: new THREE.Color(accent) },
      uHalf: { value: PLANE.half },
      uOnPortrait: { value: 1 },
      uTime: { value: 0 },
    }),
    [texture, accent]
  );

  useFrame((state) => {
    const mesh = meshRef.current;
    const m = matRef.current;
    if (!mesh || !m) return;

    mesh.position.copy(lens);
    mesh.scale.setScalar(lensRadius.current);
    m.uniforms.uCam.value.copy(camera.position);
    m.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <mesh ref={meshRef} renderOrder={2}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={lensVert}
        fragmentShader={lensFrag}
        transparent
      />
    </mesh>
  );
}
