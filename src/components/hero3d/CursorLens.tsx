"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { ASSET, type HeroLayout } from "./heroLayout";
import { lensFrag, lensVert } from "./shaders/lens";
import type { SharedState } from "./sharedState";

type Props = {
  texture: THREE.Texture;
  layout: HeroLayout;
  shared: SharedState;
};

/**
 * Rendered as a child of the portrait group, so the head tilt and parallax
 * apply to the sphere and the particles alike and the two never drift apart.
 */
export function CursorLens({ texture, layout, shared }: Props) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { camera } = useThree();

  const uniforms = useMemo(
    () => ({
      uTex: { value: texture },
      uCamLocal: { value: new THREE.Vector3() },
      uLensPos: { value: new THREE.Vector3() },
      uLensR: { value: 0.3 },
      uHalf: { value: new THREE.Vector2(layout.halfX, layout.halfY) },
      uCrop: {
        value: new THREE.Vector4(
          layout.crop.x,
          layout.crop.y,
          layout.crop.w,
          layout.crop.h
        ),
      },
      uBarrel: { value: 0.1 },
      uCa: { value: 0.016 },
      uTexel: { value: new THREE.Vector2(1 / ASSET.width, 1 / ASSET.height) },
      uSharp: { value: 0.55 },
      uLineCol: { value: new THREE.Color("#ff5a46") },
      uLineStrength: { value: 0.4 },
    }),
    [texture, layout]
  );

  useFrame(() => {
    const mesh = meshRef.current;
    const m = matRef.current;
    if (!mesh || !m) return;

    mesh.position.copy(shared.lens);
    mesh.scale.setScalar(shared.lensRadius.current);

    m.uniforms.uLensPos.value.copy(shared.lens);
    m.uniforms.uLensR.value = shared.lensRadius.current;
    // The camera expressed in the group's space: the shader's ray-cast needs
    // both ends of the ray in the same frame as the plane.
    const parent = mesh.parent;
    if (parent) {
      m.uniforms.uCamLocal.value.copy(camera.position);
      parent.worldToLocal(m.uniforms.uCamLocal.value);
    }
  });

  return (
    <mesh ref={meshRef} renderOrder={1}>
      <sphereGeometry args={[1, 96, 96]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={lensVert}
        fragmentShader={lensFrag}
      />
    </mesh>
  );
}
