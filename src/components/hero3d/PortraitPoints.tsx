"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroBridge } from "./heroBridge";
import { FRAME, type HeroLayout } from "./heroLayout";
import { MAX_RIPPLES, packRipples, pointerPx } from "./rippleStore";
import { portraitFrag, portraitVert } from "./shaders/portraitPoints";
import { rippleUniforms } from "./shaders/ripple";
import type { SharedState } from "./sharedState";
import { useImageSampler } from "./useImageSampler";

type Props = {
  layout: HeroLayout;
  rows: number;
  pointSize: number;
  shared: SharedState;
};

export function PortraitPoints({ layout, rows, pointSize, shared }: Props) {
  const data = useImageSampler({ layout, rows });
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const intro = useRef(0);
  const packed = useMemo(() => new Float32Array(MAX_RIPPLES * 3).fill(-1), []);
  const amp = useRef(0);

  const uniforms = useMemo(
    () => ({
      uIntro: { value: 0 },
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2() },
      uSize: { value: pointSize },
      uDpr: { value: 1 },
      uHeroRect: { value: new THREE.Vector4(0, 0, 0, 0) },
      uHalfVis: { value: new THREE.Vector2(1, 1) },
      ...rippleUniforms(),
    }),
    [pointSize]
  );

  useFrame((state, delta) => {
    const m = matRef.current;
    if (!m) return;

    intro.current = Math.min(1, intro.current + delta / 1.5);
    m.uniforms.uIntro.value = intro.current;
    m.uniforms.uTime.value = state.clock.elapsedTime;
    m.uniforms.uDpr.value = state.gl.getPixelRatio();
    m.uniforms.uPointer.value.copy(shared.pointer);

    // The halftone is displaced in page pixels, so it needs to know where it
    // currently sits on the page and how its own units map onto it.
    const r = heroBridge.rect;
    m.uniforms.uHeroRect.value.set(r.x, r.y, r.w, r.h);
    m.uniforms.uHalfVis.value.set(
      layout.halfX / FRAME.overscan,
      layout.halfY / FRAME.overscan
    );

    packRipples(packed);
    m.uniforms.uRipples.value = packed;
    amp.current += (pointerPx.amp - amp.current) * (1 - Math.pow(0.02, delta));
    m.uniforms.uPointerAmp.value = amp.current;
    const pp = m.uniforms.uPointerPx.value as [number, number];
    pp[0] = pointerPx.x;
    pp[1] = pointerPx.y;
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
