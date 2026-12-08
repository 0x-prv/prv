"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { dotFieldFrag, dotFieldVert } from "./shaders/dotField";
import { rippleUniforms } from "./shaders/ripple";
import {
  MAX_RIPPLES,
  packRipples,
  pointerPx,
  wireRippleInput,
} from "./rippleStore";

/** Grid pitch in CSS px. The portrait halftone matches this. */
export const DOT_PITCH = 6.5;

function Field({ reduced }: { reduced: boolean }) {
  const { size } = useThree();
  const mat = useRef<THREE.ShaderMaterial>(null);
  const packed = useMemo(() => new Float32Array(MAX_RIPPLES * 3).fill(-1), []);
  const amp = useRef(0);

  const uniforms = useMemo(
    () => ({
      uRes: { value: new THREE.Vector2(1, 1) },
      uPitch: { value: DOT_PITCH },
      uTime: { value: 0 },
      uDotR: { value: 0.85 },
      uDotCol: { value: new THREE.Color("#9a9aa0") },
      ...rippleUniforms(),
    }),
    []
  );

  useFrame((state, delta) => {
    const m = mat.current;
    if (!m) return;
    m.uniforms.uRes.value.set(size.width, size.height);
    m.uniforms.uTime.value = reduced ? 0 : state.clock.elapsedTime;

    if (reduced) return;
    packRipples(packed);
    m.uniforms.uRipples.value = packed;

    // Ease the wash in and out so it swells behind the cursor instead of
    // snapping on with the first move event.
    amp.current += (pointerPx.amp - amp.current) * (1 - Math.pow(0.02, delta));
    m.uniforms.uPointerAmp.value = amp.current;
    (m.uniforms.uPointerPx.value as [number, number])[0] = pointerPx.x;
    (m.uniforms.uPointerPx.value as [number, number])[1] = pointerPx.y;
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        vertexShader={dotFieldVert}
        fragmentShader={dotFieldFrag}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * The page's background: an ordered dot matrix on pure black that ripples
 * when the page is clicked.
 *
 * It is WebGL rather than canvas 2D because the dots move. A static lattice
 * can be rasterised once and blitted, but thirty thousand individually
 * displaced dots cannot be redrawn with arc() at 60fps, and evaluating the
 * lattice per fragment costs the same whether it is still or in motion.
 */
export function DotFieldBackdrop() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => wireRippleInput(), []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{ backgroundColor: "#000000" }}
    >
      <Canvas
        frameloop={reduced ? "demand" : "always"}
        dpr={[1, 2]}
        gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
        orthographic
        camera={{ position: [0, 0, 1], zoom: 1 }}
      >
        <Field reduced={reduced} />
      </Canvas>
    </div>
  );
}
