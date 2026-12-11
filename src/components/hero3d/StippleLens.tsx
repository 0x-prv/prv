"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { stippleFrag, stippleVert } from "./shaders/stippleLens";

const SRC = "/images/profile/prince-stipple.webp";
const IMG_ASPECT = 940 / 1060;
/** Where the face sits inside the portrait texture (0..1, y from bottom). */
const FACE = { x: 0.46, y: 0.64 };

type Env = { reduced: boolean; fine: boolean };
type Rect = { x: number; y: number; w: number; h: number };

/** Portrait placement in css px, y measured from the bottom of the canvas. */
function layoutFor(w: number, h: number): Rect {
  if (w / h > 1.05) {
    let ph = h * 1.02;
    let pw = ph * IMG_ASPECT;
    const maxW = w * 0.52;
    if (pw > maxW) {
      pw = maxW;
      ph = pw / IMG_ASPECT;
    }
    return { x: w - pw - Math.max(16, w * 0.035), y: -h * 0.02, w: pw, h: ph };
  }
  const ph = Math.min(h * 0.6, (w * 1.05) / IMG_ASPECT);
  const pw = ph * IMG_ASPECT;
  return { x: (w - pw) / 2, y: h - h * 0.075 - ph, w: pw, h: ph };
}

/** Frame-rate independent exponential approach. */
const damp = (a: number, b: number, lambda: number, dt: number) =>
  a + (b - a) * (1 - Math.exp(-lambda * dt));

const pointer = { x: 0, y: 0, t: -1, touch: false };

function Field({ env }: { env: Env }) {
  const tex = useTexture(SRC, (t) => {
    t.minFilter = THREE.LinearFilter;
    t.generateMipmaps = false;
    t.needsUpdate = true;
  });
  const mat = useRef<THREE.ShaderMaterial>(null);
  const sim = useRef({ mx: -1, my: -1, tx: 0, ty: 0, r: 0, haze: 0, reveal: 0, started: false });

  const uniforms = useMemo(
    () => ({
      uRes: { value: new THREE.Vector2(1, 1) },
      uDpr: { value: 1 },
      uTex: { value: tex },
      uRect: { value: new THREE.Vector4() },
      uMouse: { value: new THREE.Vector2() },
      uTail: { value: new THREE.Vector2() },
      uLensR: { value: 0 },
      uHaze: { value: 0 },
      uReveal: { value: 0 },
      uTime: { value: 0 },
    }),
    [tex],
  );

  useFrame((state, rawDt) => {
    const m = mat.current;
    if (!m) return;
    const dt = Math.min(rawDt, 1 / 20);
    const { width: w, height: h } = state.size;
    const t = state.clock.elapsedTime;
    const s = sim.current;
    const u = m.uniforms;

    const rect = layoutFor(w, h);
    const face = { x: rect.x + rect.w * FACE.x, y: rect.y + rect.h * FACE.y };
    const baseR = Math.max(64, Math.min(140, Math.min(w, h) * (w > h ? 0.15 : 0.17)));

    // Pointer in canvas space (y up). Only a fine pointer inside the hero drives it.
    const box = state.gl.domElement.getBoundingClientRect();
    const px = pointer.x - box.left;
    const py = box.bottom - pointer.y;
    const inside = pointer.t >= 0 && px >= 0 && px <= w && py >= 0 && py <= h;
    const driving = env.fine && !pointer.touch && inside && !env.reduced;

    let tx: number;
    let ty: number;
    if (env.reduced) {
      tx = face.x;
      ty = face.y;
    } else if (driving) {
      tx = px;
      ty = py;
    } else {
      // Unattended, the lens wanders slowly over the face.
      tx = face.x + Math.sin(t * 0.42) * rect.w * 0.14 + Math.sin(t * 0.17) * rect.w * 0.05;
      ty = face.y + Math.cos(t * 0.31) * rect.h * 0.08;
    }

    if (!s.started) {
      s.mx = tx;
      s.my = ty;
      s.tx = tx;
      s.ty = ty;
      s.started = true;
    }
    const lam = driving ? 11 : 2.2;
    const ox = s.mx;
    const oy = s.my;
    s.mx = damp(s.mx, tx, lam, dt);
    s.my = damp(s.my, ty, lam, dt);
    s.tx = damp(s.tx, s.mx, 3.2, dt);
    s.ty = damp(s.ty, s.my, 3.2, dt);

    const speed = Math.hypot(s.mx - ox, s.my - oy) / Math.max(dt, 1e-3);
    const target = env.reduced ? 0 : Math.min(1, speed / 650);
    s.haze = damp(s.haze, target, target > s.haze ? 8 : 1.6, dt);

    s.reveal = env.reduced ? 1 : Math.min(1, s.reveal + dt / 1.8);
    const intro = 1 - Math.pow(1 - s.reveal, 3);
    s.r = damp(s.r, baseR * (s.reveal > 0.35 ? 1 : 0), 6, dt);

    u.uRes.value.set(w, h);
    u.uDpr.value = state.viewport.dpr;
    u.uRect.value.set(rect.x, rect.y, rect.w, rect.h);
    u.uMouse.value.set(s.mx, s.my);
    u.uTail.value.set(s.tx, s.ty);
    u.uLensR.value = env.reduced ? baseR : s.r;
    u.uHaze.value = s.haze;
    u.uReveal.value = intro;
    u.uTime.value = t;
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={stippleVert}
        fragmentShader={stippleFrag}
        uniforms={uniforms}
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

/**
 * The hero portrait: Prince as a field of dots, with a glass lens that shows
 * the photograph beneath. Follows a mouse inside the hero; on touch screens,
 * and before the mouse arrives, it drifts over the face on its own.
 */
export default function StippleLens() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [env] = useState<Env>(() => {
    if (typeof window === "undefined") return { reduced: false, fine: true };
    return {
      reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      fine: window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    };
  });

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.t = performance.now();
      pointer.touch = e.pointerType === "touch";
    };
    const onLeave = () => {
      pointer.t = -1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        dpr={[1, 1.75]}
        frameloop={visible ? (env.reduced ? "demand" : "always") : "never"}
        gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
        orthographic
        camera={{ position: [0, 0, 1] }}
        aria-hidden
      >
        <Suspense fallback={null}>
          <Field env={env} />
        </Suspense>
      </Canvas>
    </div>
  );
}
