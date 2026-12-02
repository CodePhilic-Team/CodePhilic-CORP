"use client";

import { useEffect, useRef } from "react";

export function SpatialBackground() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!spotRef.current) return;
      spotRef.current.style.background = `radial-gradient(700px circle at ${e.clientX}px ${e.clientY}px, rgba(59,130,246,0.08), transparent 40%)`;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      {/* Base background — follows the active theme */}
      <div className="fixed inset-0 -z-30 bg-background" aria-hidden />

      {/* Blue atmospheric glow */}
      <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 55% at 50% 15%, rgba(59,130,246,0.16), transparent 70%)",
          }}
        />
      </div>

      {/* Cursor spotlight */}
      <div
        ref={spotRef}
        className="fixed inset-0 -z-10 pointer-events-none transition-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(700px circle at 50% 50%, rgba(59,130,246,0.04), transparent 40%)",
        }}
      />
    </>
  );
}
