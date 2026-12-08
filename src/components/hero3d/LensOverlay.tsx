"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { heroBridge } from "./heroBridge";
import { ASSET, visibleCrop } from "./heroLayout";
import {
  MAX_RIPPLES,
  packRipples,
  pointerPx,
  wireRippleInput,
} from "./rippleStore";
import { rippleUniforms } from "./shaders/ripple";
import { hazeFrag, hazeVert } from "./shaders/lensHaze";
import { overlayLensFrag, overlayLensVert } from "./shaders/overlayLens";

/** Lens diameter on screen, CSS px. */
const LENS_PX = 250;

function Lens({ texture }: { texture: THREE.Texture }) {
  const { size, viewport } = useThree();
  const mesh = useRef<THREE.Mesh>(null);
  const lensMat = useRef<THREE.ShaderMaterial>(null);
  const hazeMat = useRef<THREE.ShaderMaterial>(null);

  // Lens centre and its lagged twin, both in world units: CSS px with the
  // origin at the viewport centre, y up.
  const centre = useRef(new THREE.Vector2(0, 0));
  const trail = useRef(new THREE.Vector2(0, 0));
  const target = useRef(new THREE.Vector2(0, 0));
  const strength = useRef(0);
  const motion = useRef(0);
  const seen = useRef(false);
  const packed = useMemo(() => new Float32Array(MAX_RIPPLES * 3).fill(-1), []);
  const pAmp = useRef(0);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current.set(
        e.clientX - window.innerWidth / 2,
        window.innerHeight / 2 - e.clientY
      );
      if (!seen.current) {
        seen.current = true;
        centre.current.copy(target.current);
        trail.current.copy(target.current);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const r = LENS_PX / 2;

  const lensUniforms = useMemo(
    () => ({
      uTex: { value: texture },
      uRes: { value: new THREE.Vector2(1, 1) },
      uCentre: { value: new THREE.Vector2() },
      uR: { value: r },
      uHeroRect: { value: new THREE.Vector4(0, 0, 1, 1) },
      uHeroLive: { value: 0 },
      uCrop: { value: new THREE.Vector4(0, 0, 1, 1) },
      uTexel: { value: new THREE.Vector2(1 / ASSET.width, 1 / ASSET.height) },
      uSharp: { value: 0.55 },
      uBarrel: { value: 0.1 },
      uCa: { value: 0.016 },
      uLineCol: { value: new THREE.Color("#ff5a46") },
      uLineStrength: { value: 0.4 },
      ...rippleUniforms(),
    }),
    [texture, r]
  );

  const hazeUniforms = useMemo(
    () => ({
      uRes: { value: new THREE.Vector2(1, 1) },
      uCentre: { value: new THREE.Vector2() },
      uTrail: { value: new THREE.Vector2() },
      uR: { value: r },
      uStrength: { value: 0 },
      uMotion: { value: 0 },
      uTime: { value: 0 },
      uHalo: { value: new THREE.Color("#ff6b7e") },
      uWake: { value: new THREE.Color("#ff2f4a") },
    }),
    [r]
  );

  useFrame((state, delta) => {
    // Frame-rate independent easing: the lens lags the cursor, the trail
    // lags the lens, and the gap between them is the wake.
    packRipples(packed);
    pAmp.current +=
      (pointerPx.amp - pAmp.current) * (1 - Math.pow(0.02, delta));

    centre.current.lerp(target.current, 1 - Math.pow(0.0025, delta));
    trail.current.lerp(centre.current, 1 - Math.pow(0.08, delta));

    const gap = trail.current.distanceTo(centre.current);
    const want = Math.min(1, gap / r);
    const ease = want > strength.current ? 0.25 : 0.06;
    strength.current += (want - strength.current) * ease;

    // Motion gate for the haze: snaps up the moment the lens moves, then
    // decays with a ~0.45s time constant so the red fades out behind it
    // rather than switching off the instant the cursor stops.
    const moving = centre.current.distanceTo(target.current) > 0.4 ? 1 : 0;
    const gate = Math.max(moving, Math.min(1, gap / (r * 0.5)));
    motion.current =
      gate > motion.current
        ? gate
        : motion.current + (gate - motion.current) * (1 - Math.pow(0.02, delta));

    const m = mesh.current;
    if (m) m.position.set(centre.current.x, centre.current.y, 0);

    const hero = heroBridge.rect;
    const crop = visibleCrop(
      hero.live && hero.h > 0 ? hero.w / hero.h : 1
    );

    const lm = lensMat.current;
    if (lm) {
      lm.uniforms.uRes.value.set(size.width, size.height);
      lm.uniforms.uCentre.value.copy(centre.current);
      lm.uniforms.uHeroRect.value.set(hero.x, hero.y, hero.w, hero.h);
      lm.uniforms.uHeroLive.value = hero.live ? 1 : 0;
      lm.uniforms.uCrop.value.set(crop.x, crop.y, crop.w, crop.h);
      lm.uniforms.uRipples.value = packed;
      lm.uniforms.uPointerAmp.value = pAmp.current;
      const lp = lm.uniforms.uPointerPx.value as [number, number];
      lp[0] = pointerPx.x;
      lp[1] = pointerPx.y;
    }

    const hm = hazeMat.current;
    if (hm) {
      hm.uniforms.uRes.value.set(size.width, size.height);
      hm.uniforms.uCentre.value.copy(centre.current);
      hm.uniforms.uTrail.value.copy(trail.current);
      hm.uniforms.uStrength.value = strength.current;
      hm.uniforms.uMotion.value = motion.current;
      hm.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <>
      {/* The haze covers the viewport and sits behind the sphere. */}
      <mesh renderOrder={0} frustumCulled={false}>
        <planeGeometry args={[viewport.width, viewport.height]} />
        <shaderMaterial
          ref={hazeMat}
          uniforms={hazeUniforms}
          vertexShader={hazeVert}
          fragmentShader={hazeFrag}
          transparent
          depthWrite={false}
          depthTest={false}
        />
      </mesh>

      <mesh ref={mesh} scale={r} renderOrder={1} frustumCulled={false}>
        <sphereGeometry args={[1, 96, 96]} />
        <shaderMaterial
          ref={lensMat}
          uniforms={lensUniforms}
          vertexShader={overlayLensVert}
          fragmentShader={overlayLensFrag}
          transparent
          depthWrite={false}
          depthTest={false}
        />
      </mesh>
    </>
  );
}

function Scene() {
  const texture = useTexture(ASSET.src);
  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);
  return <Lens texture={texture} />;
}

/**
 * A fixed, full-viewport canvas carrying only the lens and its haze, so the
 * lens follows the cursor across the whole page — headline, buttons, the
 * sidebar edge, and on down through the lower sections as the page scrolls.
 * It never takes a click: the element is pointer-events:none throughout.
 *
 * Off entirely for reduced motion, and on touch, where there is no cursor to
 * follow; the hero keeps its own drifting lens for that case.
 */
export function LensOverlay() {
  const [on, setOn] = useState(false);

  useEffect(() => wireRippleInput(), []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(hover: none)");
    const sync = () => setOn(!reduced.matches && !touch.matches);
    sync();
    reduced.addEventListener("change", sync);
    touch.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      touch.removeEventListener("change", sync);
    };
  }, []);

  if (!on) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50"
      style={{ contain: "strict" }}
    >
      <Canvas
        orthographic
        camera={{ position: [0, 0, 1000], zoom: 1, near: 1, far: 3000 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
