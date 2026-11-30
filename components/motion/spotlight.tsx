"use client";

import { useEffect } from "react";

/** One pointer listener drives the glow and `.tilt` on every `.spotlight` element. */
export function Spotlight() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(
        ".spotlight",
      );
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
      // Pointer position from the center, -0.5 to 0.5, for the 3D tilt.
      el.style.setProperty("--px", `${(e.clientX - r.left) / r.width - 0.5}`);
      el.style.setProperty("--py", `${(e.clientY - r.top) / r.height - 0.5}`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
