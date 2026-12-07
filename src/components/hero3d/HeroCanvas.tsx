"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { CursorLens } from "./CursorLens";
import { PortraitPoints } from "./PortraitPoints";

const LENS_Z = 0.55;
const CAM_Z = 3.2;
const FOV = 45;

type SharedState = {
  lens: THREE.Vector3;
  lensRadius: { current: number };
  pointer: THREE.Vector2;
};

function Controller({
  shared,
  lensPx,
  drift,
}: {
  shared: SharedState;
  lensPx: number;
  drift: boolean;
}) {
  const { camera, size, gl } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, LENS_Z));
  const ndc = useRef(new THREE.Vector3());
  // Tracked on window rather than the canvas so the lens still follows the
  // cursor while the canvas itself stays pointer-events:none over the copy.
  const windowPointer = useRef(new THREE.Vector2());

  useEffect(() => {
    if (drift) return;
    const onMove = (e: PointerEvent) => {
      const r = gl.domElement.getBoundingClientRect();
      if (!r.width || !r.height) return;
      windowPointer.current.set(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        -(((e.clientY - r.top) / r.height) * 2 - 1)
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [gl, drift]);

  useFrame((state, delta) => {
    // Keep the sphere a constant on-screen size regardless of viewport.
    const visibleH = 2 * Math.tan((FOV * Math.PI) / 360) * (CAM_Z - LENS_Z);
    shared.lensRadius.current = (lensPx / size.height) * visibleH * 0.5;

    if (drift) {
      // No pointer on touch: trace a slow path across the portrait instead.
      const t = state.clock.elapsedTime;
      target.current.set(
        Math.sin(t * 0.26) * 0.52,
        Math.cos(t * 0.19) * 0.42,
        LENS_Z
      );
      shared.pointer.set(Math.sin(t * 0.26) * 0.4, Math.cos(t * 0.19) * 0.3);
    } else {
      // Unproject the pointer onto the lens plane.
      const wp = windowPointer.current;
      ndc.current.set(wp.x, wp.y, 0.5).unproject(camera);
      const dir = ndc.current.sub(camera.position).normalize();
      const dist = (LENS_Z - camera.position.z) / dir.z;
      target.current.copy(camera.position).addScaledVector(dir, dist);
      shared.pointer.lerp(wp, 1 - Math.pow(0.001, delta));
    }

    // Critically damped-ish easing, frame-rate independent.
    const k = 1 - Math.pow(0.0025, delta);
    shared.lens.lerp(target.current, k);
  });

  return null;
}

function Scene({
  src,
  grid,
  pointSize,
  lensPx,
  drift,
}: {
  src: string;
  grid: number;
  pointSize: number;
  lensPx: number;
  drift: boolean;
}) {
  const texture = useTexture(src);

  const shared = useMemo<SharedState>(
    () => ({
      lens: new THREE.Vector3(0, 0, LENS_Z),
      lensRadius: { current: 0.3 },
      pointer: new THREE.Vector2(),
    }),
    []
  );

  return (
    <>
      <Controller shared={shared} lensPx={lensPx} drift={drift} />
      <PortraitPoints
        src={src}
        grid={grid}
        pointSize={pointSize}
        lens={shared.lens}
        lensRadius={shared.lensRadius}
        pointer={shared.pointer}
      />
      <CursorLens
        texture={texture}
        lens={shared.lens}
        lensRadius={shared.lensRadius}
      />
    </>
  );
}

export default function HeroCanvas({
  src,
  grid,
  pointSize,
  lensPx,
  drift,
  active,
}: {
  src: string;
  grid: number;
  pointSize: number;
  lensPx: number;
  drift: boolean;
  active: boolean;
}) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
      camera={{ position: [0, 0, CAM_Z], fov: FOV }}
    >
      <Suspense fallback={null}>
        <Scene
          src={src}
          grid={grid}
          pointSize={pointSize}
          lensPx={lensPx}
          drift={drift}
        />
      </Suspense>
    </Canvas>
  );
}
