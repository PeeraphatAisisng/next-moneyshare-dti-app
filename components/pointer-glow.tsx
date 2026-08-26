"use client";

import { useEffect, useRef } from "react";

type PointerGlowProps = {
  intense?: boolean;
};

export default function PointerGlow({ intense = false }: PointerGlowProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const onMove = (event: PointerEvent) => {
      const size = intense ? 720 : 560;
      const color = intense
        ? "rgba(96,165,250,0.22)"
        : "rgba(59,130,246,0.16)";
      element.style.background = `radial-gradient(${size}px circle at ${event.clientX}px ${event.clientY}px, ${color}, transparent 58%)`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [intense]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[1]"
    />
  );
}
