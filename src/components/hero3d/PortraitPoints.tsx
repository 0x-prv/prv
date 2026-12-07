"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { portraitFrag, portraitVert } from "./shaders/portraitPoints";
import { useImageSampler } from "./useImageSampler";

type Props = {
  src: string;
  grid: number;
  pointSize: number;
  lens: THREE.Vector3;
  lensRadius: { current: number };
  pointer: THREE.Vector2;
  tint?: string;
};

export function PortraitPoints({
  src,
  grid,
  pointSize,
  lens,
  lensRadius,
  pointer,
  tint = "#ff5a6e",
}: Props) {
  const data = useImageSampler({ src, grid });
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const groupRef = useRef<THREE.Group>(null);
  const intro = useRef(0);

  const uniforms = useMemo(
    () => ({
      uIntro: { value: 0 },
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2() },
      uSize: { value: pointSize },
      uDpr: { value: 1 },
      uLens: { value: new THREE.Vector3(99, 99, 0) },
      uLensR: { value: 0.3 },
      uTint: { value: new THREE.Color(tint) },
    }),
    [pointSize, tint]
  );

  useFrame((state, delta) => {
    const m = matRef.current;
    if (!m) return;

    intro.current = Math.min(1, intro.current + delta / 1.5);
    m.uniforms.uIntro.value = intro.current;
    m.uniforms.uTime.value = state.clock.elapsedTime;
    m.uniforms.uDpr.value = state.gl.getPixelRatio();
    m.uniforms.uPointer.value.copy(pointer);
    m.uniforms.uLens.value.copy(lens);
    m.uniforms.uLensR.value = lensRadius.current;

    // Head tilts slightly toward the cursor.
    if (groupRef.current) {
      const g = groupRef.current;
      g.rotation.y += (pointer.x * 0.16 - g.rotation.y) * 0.05;
      g.rotation.x += (-pointer.y * 0.1 - g.rotation.x) * 0.05;
    }
  });

  if (!data) return null;

  return (
    <group ref={groupRef}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
          <bufferAttribute attach="attributes-aTarget" args={[data.targets, 3]} />
          <bufferAttribute attach="attributes-aLum" args={[data.luminance, 1]} />
          <bufferAttribute attach="attributes-aSeed" args={[data.seeds, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={matRef}
          uniforms={uniforms}
          vertexShader={portraitVert}
          fragmentShader={portraitFrag}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
        />
      </points>
    </group>
  );
}
