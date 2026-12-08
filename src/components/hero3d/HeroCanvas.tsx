"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { CursorLens } from "./CursorLens";
import { heroBridge } from "./heroBridge";
import {
  ASSET,
  CAM,
  FRAME,
  LENS_Z,
  heroLayout,
  type HeroLayout,
} from "./heroLayout";
import { PortraitPoints } from "./PortraitPoints";
import type { SharedState } from "./sharedState";

function Controller({
  shared,
  group,
  lensPx,
  drift,
}: {
  shared: SharedState;
  group: React.RefObject<THREE.Group | null>;
  lensPx: number;
  drift: boolean;
}) {
  const { camera, size, gl } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, LENS_Z));
  const scratch = useRef({
    ndc: new THREE.Vector3(),
    origin: new THREE.Vector3(),
    along: new THREE.Vector3(),
    dir: new THREE.Vector3(),
  });
  // Tracked on window, not the canvas: the canvas is pointer-events:none so
  // the copy underneath stays selectable, yet the lens must still follow.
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
    const g = group.current;
    if (!g) return;

    // Constant on-screen lens size regardless of viewport.
    const visibleH = 2 * Math.tan((CAM.fov * Math.PI) / 360) * (CAM.z - LENS_Z);
    shared.lensRadius.current = (lensPx / size.height) * visibleH * 0.5;

    const s = scratch.current;

    if (drift) {
      // No pointer on touch: trace a slow path across the portrait instead.
      // The path is bounded by the frame at the lens plane less the lens's
      // own radius, so on a narrow phone canvas it never wanders off-screen.
      const t = state.clock.elapsedTime;
      const halfH = Math.tan((CAM.fov * Math.PI) / 360) * (CAM.z - LENS_Z);
      const halfW = halfH * (size.width / Math.max(1, size.height));
      const r = shared.lensRadius.current * 1.08;
      target.current.set(
        Math.sin(t * 0.21) * Math.max(0, halfW - r) * 0.88,
        Math.cos(t * 0.16) * Math.max(0, halfH - r) * 0.8,
        LENS_Z
      );
      shared.pointer.set(Math.sin(t * 0.21) * 0.4, Math.cos(t * 0.16) * 0.3);
    } else {
      shared.pointer.lerp(windowPointer.current, 1 - Math.pow(0.001, delta));

      // Cast the cursor ray into the group's space and meet the lens plane
      // there, so the lens tracks the cursor even while the group tilts.
      s.ndc.set(windowPointer.current.x, windowPointer.current.y, 0.5).unproject(camera);
      s.dir.copy(s.ndc).sub(camera.position).normalize();
      s.origin.copy(camera.position);
      s.along.copy(camera.position).addScaledVector(s.dir, 1);
      g.worldToLocal(s.origin);
      g.worldToLocal(s.along);
      s.dir.copy(s.along).sub(s.origin).normalize();
      if (Math.abs(s.dir.z) > 1e-5) {
        target.current
          .copy(s.origin)
          .addScaledVector(s.dir, (LENS_Z - s.origin.z) / s.dir.z);
      }
    }

    // Frame-rate independent easing.
    shared.lens.lerp(target.current, 1 - Math.pow(0.0025, delta));

    // Bulk parallax and head tilt ride on the group, which the lens is a child
    // of, so both stay registered with each other.
    const p = shared.pointer;
    g.position.x += (p.x * 0.055 - g.position.x) * 0.08;
    g.position.y += (p.y * 0.04 - g.position.y) * 0.08;
    g.rotation.y += (p.x * 0.1 - g.rotation.y) * 0.05;
    g.rotation.x += (-p.y * 0.07 - g.rotation.x) * 0.05;

    // Footprint of the lens on the portrait plane, for the particle tint.
    s.origin.copy(camera.position);
    g.worldToLocal(s.origin);
    s.dir.copy(shared.lens).sub(s.origin);
    const k = -s.origin.z / s.dir.z;
    shared.lensCentre.set(
      s.origin.x + s.dir.x * k,
      s.origin.y + s.dir.y * k
    );
    shared.discR.current =
      shared.lensRadius.current * (s.origin.z / (s.origin.z - shared.lens.z));

    // The wake. trailCentre chases the live centre far more slowly than the
    // lens chases the cursor, so the segment between them is the path just
    // travelled. Normalising that gap by the footprint radius gives a
    // strength that rises with speed and falls back to zero at rest.
    shared.trailCentre.lerp(shared.lensCentre, 1 - Math.pow(0.08, delta));
    const gap = shared.trailCentre.distanceTo(shared.lensCentre);
    const wakeTarget = Math.min(1, gap / Math.max(1e-4, shared.discR.current));
    // Rises fast so a flick registers, falls slowly so the streak lingers.
    const wakeEase = wakeTarget > shared.trailStrength.current ? 0.25 : 0.06;
    shared.trailStrength.current +=
      (wakeTarget - shared.trailStrength.current) * wakeEase;

  });

  return null;
}

/**
 * Projects the portrait plane's visible corners through the hero camera each
 * frame and publishes the resulting viewport rect. Doing it by projection
 * rather than arithmetic means parallax, head tilt and page scroll are all
 * already accounted for, so the overlay lens stays registered with the
 * particles without having to know anything about the hero's transforms.
 */
function PublishRect({
  group,
  layout,
}: {
  group: React.RefObject<THREE.Group | null>;
  layout: HeroLayout;
}) {
  const { camera, gl, size } = useThree();
  const corner = useRef(new THREE.Vector3());

  useFrame(() => {
    const g = group.current;
    if (!g) return;
    const el = gl.domElement.getBoundingClientRect();
    if (!el.width || !el.height) return;

    // Visible half-extents: the plane minus its overscan margin.
    const hx = layout.halfX / FRAME.overscan;
    const hy = layout.halfY / FRAME.overscan;

    const toScreen = (x: number, y: number) => {
      corner.current.set(x, y, 0);
      g.localToWorld(corner.current);
      corner.current.project(camera);
      return {
        x: el.left + ((corner.current.x + 1) / 2) * el.width,
        y: el.top + ((1 - corner.current.y) / 2) * el.height,
      };
    };

    const tl = toScreen(-hx, hy);
    const br = toScreen(hx, -hy);
    const r = heroBridge.rect;
    r.x = tl.x;
    r.y = tl.y;
    r.w = br.x - tl.x;
    r.h = br.y - tl.y;
    r.live = size.width > 0;
  });

  useEffect(() => () => {
    heroBridge.rect.live = false;
  }, []);

  return null;
}

function Scene({
  rows,
  pointSize,
  lensPx,
  drift,
}: {
  rows: number;
  pointSize: number;
  lensPx: number;
  drift: boolean;
}) {
  const texture = useTexture(ASSET.src);
  const { size } = useThree();
  const group = useRef<THREE.Group>(null);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);

  // Quantised so an incidental resize does not trigger a resample every frame.
  const aspect =
    Math.round((size.width / Math.max(1, size.height)) * 50) / 50;
  const layout = useMemo(() => heroLayout(aspect), [aspect]);

  const shared = useMemo<SharedState>(
    () => ({
      lens: new THREE.Vector3(0, 0, LENS_Z),
      lensRadius: { current: 0.3 },
      lensCentre: new THREE.Vector2(99, 99),
      discR: { current: 0.3 },
      trailCentre: new THREE.Vector2(99, 99),
      trailStrength: { current: 0 },
      pointer: new THREE.Vector2(),
    }),
    []
  );

  return (
    <>
      <Controller shared={shared} group={group} lensPx={lensPx} drift={drift} />
      <PublishRect group={group} layout={layout} />
      <group ref={group}>
        <PortraitPoints
          layout={layout}
          rows={rows}
          pointSize={pointSize}
          shared={shared}
        />
        {drift ? (
          <CursorLens texture={texture} layout={layout} shared={shared} />
        ) : null}
      </group>
    </>
  );
}

export default function HeroCanvas({
  rows,
  pointSize,
  lensPx,
  drift,
  active,
}: {
  rows: number;
  pointSize: number;
  lensPx: number;
  drift: boolean;
  active: boolean;
}) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      camera={{ position: [0, 0, CAM.z], fov: CAM.fov }}
    >
      <Suspense fallback={null}>
        <Scene
          rows={rows}
          pointSize={pointSize}
          lensPx={lensPx}
          drift={drift}
        />
      </Suspense>
    </Canvas>
  );
}
