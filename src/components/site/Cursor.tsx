"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "idle" | "hover" | "view";

/**
 * A soft ring that trails the pointer. It grows over links and turns into a
 * labelled disc over project rows (`data-cursor="view"`). Mouse-only: touch
 * devices and reduced-motion users keep the native cursor.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("idle");
  const [label, setLabel] = useState("View");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener("change", update);
    reduce.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduce.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let raf = 0;

    const move = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      setVisible(true);
    };
    const over = (e: Event) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button, [role=button], input, textarea, label");
      if (!el) return setMode("idle");
      const kind = el.dataset.cursor;
      if (kind === "view") {
        setLabel(el.dataset.cursorLabel ?? "View");
        setMode("view");
      } else if (el.matches("input, textarea")) {
        setMode("idle");
      } else {
        setMode("hover");
      }
    };
    const leave = () => setVisible(false);

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = mode === "view" ? 88 : mode === "hover" ? 52 : 28;

  return (
    <div aria-hidden className={`pointer-events-none fixed inset-0 z-[70] transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`}>
      <div ref={ring} className="absolute left-0 top-0 will-change-transform">
        <div
          className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-[width,height,background-color,border-color] duration-500 ease-[var(--ease-out-expo)] ${
            mode === "view"
              ? "border border-transparent bg-bone text-[#08080a]"
              : "border border-bone/40 bg-transparent mix-blend-difference"
          }`}
          style={{ width: size, height: size }}
        >
          <span className={`text-[0.75rem] font-medium transition-opacity duration-300 ${mode === "view" ? "opacity-100" : "opacity-0"}`}>
            {label}
          </span>
        </div>
      </div>
      <div ref={dot} className="absolute left-0 top-0 will-change-transform">
        <div className={`h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bone mix-blend-difference transition-opacity duration-300 ${mode === "view" ? "opacity-0" : "opacity-100"}`} />
      </div>
    </div>
  );
}
