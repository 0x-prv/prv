// components/SlingshotLamp.tsx
"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { Anton } from "next/font/google";

const display = Anton({ subsets: ["latin"], weight: "400" });

const VB_W = 1200;
const VB_H = 640;

const PIVOT = { x: 640, y: 150 };
const CORD_LEN = 150;
const DOME_R = 70;
const BULB_R = 13;

const SWITCH_POS = { x: 1090, y: 280 };
const SWITCH_W = 40;
const SWITCH_H = 62;

const FORK_BASE = { x: 120, y: VB_H - 40 };
const FORK_LEFT = { x: 92, y: VB_H - 110 };
const FORK_RIGHT = { x: 148, y: VB_H - 110 };
const REST_PEBBLE = { x: 120, y: VB_H - 130 };

const PEBBLE_R = 7;
const GRAVITY = 480;
const POWER = 4.6;

type Pebble = { active: boolean; x: number; y: number; vx: number; vy: number };

export function SlingshotLamp() {
  const [bulbOn, setBulbOn] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const [shots, setShots] = useState(0);
  const [hits, setHits] = useState(0);
  const [flicker, setFlicker] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [dragPos, setDragPos] = useState(REST_PEBBLE);

  const angleRef = useRef(0);
  const angVelRef = useRef(0);
  const pebbleRef = useRef<Pebble>({ active: false, x: 0, y: 0, vx: 0, vy: 0 });
  const svgRef = useRef<SVGSVGElement>(null);
  const rafRef = useRef<number | undefined>(undefined);
  const [, forceTick] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundOnRef = useRef(soundOn);
  soundOnRef.current = soundOn;

  const beep = useCallback((freq: number) => {
    if (!soundOnRef.current) return;
    try {
      if (!audioCtxRef.current) {
        const Ctx = window.AudioContext || (window as any).webkitAudioContext;
        audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = freq;
      osc.type = "sine";
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch {}
  }, []);

  useEffect(() => {
    let last = performance.now();
    const loop = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.032);
      last = t;

      const k = 8;
      const damping = 2;
      const angAcc = -k * angleRef.current - damping * angVelRef.current;
      angVelRef.current += angAcc * dt;
      angleRef.current += angVelRef.current * dt;

      const p = pebbleRef.current;
      if (p.active) {
        p.vy += GRAVITY * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const domeX = PIVOT.x + Math.sin(angleRef.current) * CORD_LEN * 0 + PIVOT.x * 0;
        const shadeCx = PIVOT.x + Math.sin(angleRef.current) * 20;
        const shadeCy = PIVOT.y + CORD_LEN;
        const bulbX = shadeCx;
        const bulbY = shadeCy + 26;

        const dBulb = Math.hypot(p.x - bulbX, p.y - bulbY);
        const dShade = Math.hypot(p.x - shadeCx, p.y - shadeCy);
        const dSwitch = Math.hypot(p.x - SWITCH_POS.x, p.y - SWITCH_POS.y);

        if (dBulb < BULB_R + PEBBLE_R) {
          p.active = false;
          setHits((h) => h + 1);
          beep(180);
          if (bulbOn) {
            setFlicker(true);
            setBulbOn(false);
            setTimeout(() => {
              setBulbOn(true);
              setTimeout(() => setFlicker(false), 120);
            }, 260);
          }
          angVelRef.current += p.vx > 0 ? 0.06 : -0.06;
        } else if (dShade < DOME_R * 0.6 + PEBBLE_R) {
          p.active = false;
          setHits((h) => h + 1);
          beep(320);
          angVelRef.current += p.vx > 0 ? 0.09 : -0.09;
        } else if (dSwitch < 30) {
          p.active = false;
          setHits((h) => h + 1);
          beep(420);
          setBulbOn((v) => !v);
        } else if (p.y > VB_H + 40 || p.x < -40 || p.x > VB_W + 40) {
          p.active = false;
        }
      }

      forceTick((n) => (n + 1) % 1000000);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [bulbOn, beep]);

  const toPoint = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return REST_PEBBLE;
    const rect = svg.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * VB_W;
    const y = ((clientY - rect.top) / rect.height) * VB_H;
    return { x, y };
  };

  const startDrag = (clientX: number, clientY: number) => {
    if (pebbleRef.current.active) return;
    setDragging(true);
    setDragPos(toPoint(clientX, clientY));
  };
  const moveDrag = (clientX: number, clientY: number) => {
    if (!dragging) return;
    setDragPos(toPoint(clientX, clientY));
  };
  const endDrag = () => {
    if (!dragging) return;
    setDragging(false);
    const dx = REST_PEBBLE.x - dragPos.x;
    const dy = REST_PEBBLE.y - dragPos.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 10) return;
    pebbleRef.current = { active: true, x: dragPos.x, y: dragPos.y, vx: dx * POWER, vy: dy * POWER };
    setShots((s) => s + 1);
    beep(500);
  };

  const shadeCx = PIVOT.x + Math.sin(angleRef.current) * 20;
  const shadeCy = PIVOT.y + CORD_LEN;
  const pebble = pebbleRef.current;
  const slingPos = dragging ? dragPos : REST_PEBBLE;
  const domeAngleDeg = (angleRef.current * 180) / Math.PI;

  return (
    <div
      className="relative w-full overflow-hidden transition-colors duration-700"
      style={{ background: "#030304", height: "min(90vh, 680px)" }}
    >
      {/* stats — top left */}
      <div className="pointer-events-none absolute left-6 top-6 z-20 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
        <div>
          lamp · <span className={bulbOn ? "text-amber-200" : "text-zinc-600"}>{bulbOn ? "on" : "off"}</span>
        </div>
        <div>hits {hits}</div>
      </div>

      {/* sound toggle — top right */}
      <button
        type="button"
        onClick={() => setSoundOn((v) => !v)}
        className="absolute right-6 top-6 z-20 rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-zinc-500 transition hover:text-zinc-300"
      >
        sound: {soundOn ? "on" : "off"}
      </button>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        className="absolute inset-0 h-full w-full touch-none"
        onMouseMove={(e) => moveDrag(e.clientX, e.clientY)}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        onTouchMove={(e) => {
          const t = e.touches[0];
          if (t) moveDrag(t.clientX, t.clientY);
        }}
        onTouchEnd={endDrag}
      >
        <defs>
          <radialGradient id="coneGlow" cx="50%" cy="0%" r="85%">
            <stop offset="0%" stopColor="#ffdca0" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#ffdca0" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#ffdca0" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff3d0" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#ffdca0" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffdca0" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="domeFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a2a2e" />
            <stop offset="100%" stopColor="#0c0c0e" />
          </linearGradient>
        </defs>

        {/* light cone */}
        {bulbOn && (
          <polygon
            points={`${PIVOT.x},${PIVOT.y + CORD_LEN + 30} ${PIVOT.x - 420},${VB_H} ${PIVOT.x + 420},${VB_H}`}
            fill="url(#coneGlow)"
          />
        )}

        {/* ceiling */}
        <line x1="0" y1="0" x2={VB_W} y2="0" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />

        {/* switch */}
        <g onClick={() => setBulbOn((v) => !v)} style={{ cursor: "pointer" }}>
          <rect
            x={SWITCH_POS.x - SWITCH_W / 2}
            y={SWITCH_POS.y - SWITCH_H / 2}
            width={SWITCH_W}
            height={SWITCH_H}
            rx="8"
            fill="#111114"
            stroke="rgba(255,255,255,0.18)"
          />
          <text x={SWITCH_POS.x} y={SWITCH_POS.y - SWITCH_H / 2 + 14} textAnchor="middle" fontSize="8" fill="#71717a" fontFamily="monospace">ON</text>
          <text x={SWITCH_POS.x} y={SWITCH_POS.y + SWITCH_H / 2 - 6} textAnchor="middle" fontSize="8" fill="#71717a" fontFamily="monospace">OFF</text>
          <rect
            x={SWITCH_POS.x - 11}
            y={bulbOn ? SWITCH_POS.y - 24 : SWITCH_POS.y + 2}
            width="22"
            height="22"
            rx="4"
            fill={bulbOn ? "#e4e4e7" : "#3f3f46"}
            style={{ transition: "y 0.15s ease" }}
          />
          <circle cx={SWITCH_POS.x + SWITCH_W / 2 - 6} cy={SWITCH_POS.y} r="2" fill={bulbOn ? "#facc15" : "#3f3f46"} />
        </g>

        {/* cord */}
        <line x1={PIVOT.x} y1="0" x2={PIVOT.x} y2={PIVOT.y + CORD_LEN} stroke="rgba(255,255,255,0.2)" strokeWidth="2" />

        {/* lamp assembly */}
        <g transform={`rotate(${domeAngleDeg}, ${PIVOT.x}, ${PIVOT.y + CORD_LEN})`}>
          <path
            d={`M ${PIVOT.x - DOME_R} ${PIVOT.y + CORD_LEN} A ${DOME_R} ${DOME_R} 0 0 1 ${PIVOT.x + DOME_R} ${PIVOT.y + CORD_LEN} Z`}
            fill="url(#domeFill)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1.5"
          />
          {bulbOn && !flicker && (
            <circle cx={PIVOT.x} cy={PIVOT.y + CORD_LEN + 26} r="70" fill="url(#bulbGlow)" />
          )}
          <circle
            cx={PIVOT.x}
            cy={PIVOT.y + CORD_LEN + 26}
            r={BULB_R}
            fill={bulbOn ? "#fff3c4" : "#3f3f46"}
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1"
          />
          <path
            d={`M ${PIVOT.x - 5} ${PIVOT.y + CORD_LEN + 22} l 3 4 l -3 4 l 3 4 l 3 -4`}
            stroke="#a1a1aa"
            strokeWidth="0.8"
            fill="none"
          />
        </g>

        {/* slingshot */}
        <line x1={FORK_BASE.x} y1={FORK_BASE.y} x2={FORK_LEFT.x} y2={FORK_LEFT.y} stroke="#92664a" strokeWidth="6" strokeLinecap="round" />
        <line x1={FORK_BASE.x} y1={FORK_BASE.y} x2={FORK_RIGHT.x} y2={FORK_RIGHT.y} stroke="#92664a" strokeWidth="6" strokeLinecap="round" />
        <line x1={FORK_BASE.x} y1={FORK_BASE.y} x2={FORK_BASE.x} y2={VB_H - 4} stroke="#7a5539" strokeWidth="7" strokeLinecap="round" />

        {!pebble.active && (
          <>
            <line x1={FORK_LEFT.x} y1={FORK_LEFT.y} x2={slingPos.x} y2={slingPos.y} stroke="#e11d48" strokeWidth="2.5" />
            <line x1={FORK_RIGHT.x} y1={FORK_RIGHT.y} x2={slingPos.x} y2={slingPos.y} stroke="#e11d48" strokeWidth="2.5" />
          </>
        )}

        <circle
          cx={pebble.active ? pebble.x : slingPos.x}
          cy={pebble.active ? pebble.y : slingPos.y}
          r={PEBBLE_R}
          fill="#d4d4d8"
          stroke="rgba(0,0,0,0.3)"
          onMouseDown={(e) => startDrag(e.clientX, e.clientY)}
          onTouchStart={(e) => {
            const t = e.touches[0];
            if (t) startDrag(t.clientX, t.clientY);
          }}
          style={{ cursor: pebble.active ? "default" : "grab" }}
        />
      </svg>

      {/* centered text overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
        <p className="font-mono text-xs tracking-widest text-zinc-500">03:14 AM</p>
        <h1
          className={`${display.className} mt-4 text-[clamp(2rem,7vw,4.5rem)] uppercase leading-[0.95] tracking-[-0.01em] text-zinc-100`}
        >
          Careful,
          <br />
          don&apos;t touch the{" "}
          <span style={{ color: "var(--page-accent, #f59e0b)" }}>lamp</span>.
        </h1>
        <p className="mt-6 max-w-md text-sm leading-7 text-zinc-400 sm:text-base">
          Flip the switch to turn it on and off.
          <br />
          Grab the slingshot and aim for the shade or the bulb.
        </p>
      </div>

      {/* bottom instruction row */}
      <div className="pointer-events-none absolute bottom-6 left-0 right-0 z-10 text-center font-mono text-[11px] uppercase tracking-widest text-zinc-600">
        flip the switch · pull the pebble back and let go · grab the shade to swing it
      </div>
    </div>
  );
}