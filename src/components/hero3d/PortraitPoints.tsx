"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { HeroLayout } from "./heroLayout";
import { portraitFrag, portraitVert } from "./shaders/portraitPoints";
import type { SharedState } from "./sharedState";
import { useImageSampler } from "./useImageSampler";

type Props = {
  layout: HeroLayout;
  rows: number;
  pointSize: number;
  shared: SharedState;
  tint?: string;
  wakeTint?: string;
};

export function PortraitPoints({
  layout,
  rows,
  pointSize,
  shared,
  tint = "#ff6b7e",
  wakeTint = "#ff2f4a",
}: Props) {
  const data = useImageSampler({ layout, rows });
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const intro = useRef(0);

  const uniforms = useMemo(
    () => ({
      uIntro: { value: 0 },
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2() },
      uSize: { value: pointSize },
      uDpr: { value: 1 },
      uLensCentre: { value: new THREE.Vector2(99, 99) },
      uTrailCentre: { value: new THREE.Vector2(99, 99) },
      uTrailStrength: { value: 0 },
      uDiscR: { value: 0.3 },
      uTint: { value: new THREE.Color(tint) },
      uWakeTint: { value: new THREE.Color(wakeTint) },
    }),
    [pointSize, tint, wakeTint]
  );

  useFrame((state, delta) => {
    const m = matRef.current;
    if (!m) return;

    intro.current = Math.min(1, intro.current + delta / 1.5);
    m.uniforms.uIntro.value = intro.current;
    m.uniforms.uTime.value = state.clock.elapsedTime;
    m.uniforms.uDpr.value = state.gl.getPixelRatio();
    m.uniforms.uPointer.value.copy(shared.pointer);
    m.uniforms.uLensCentre.value.copy(shared.lensCentre);
    m.uniforms.uTrailCentre.value.copy(shared.trailCentre);
    m.uniforms.uTrailStrength.value = shared.trailStrength.current;
    m.uniforms.uDiscR.value = shared.discR.current;
  });

  const geomKey = data ? data.count : 0;

  if (!data) return null;

  return (
    <points frustumCulled={false} renderOrder={2}>
      <bufferGeometry key={geomKey}>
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
  );
}
