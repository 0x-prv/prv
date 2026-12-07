/** Reduced-motion and pre-mount fallback: the portrait, no canvas, no lens. */
export function StaticPortrait({ src }: { src: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="Portrait of Prince Villanueva"
        className="h-full w-full object-contain opacity-80"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 54% 54% at 50% 50%, #000 60%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 54% 54% at 50% 50%, #000 60%, transparent 100%)",
        }}
      />
    </div>
  );
}
