"use client";
import { useEffect } from "react";

/** Mata semua tokoh mengikuti kursor. Hanya tokoh yang sedang terlihat yang dihitung. */
export function MataMengikuti() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const tampak = new Set<Element>();
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? tampak.add(e.target) : tampak.delete(e.target))));
    document.querySelectorAll("[data-tokoh]").forEach((el) => io.observe(el));
    let id = 0;
    const gerak = (e: PointerEvent) => {
      cancelAnimationFrame(id);
      id = requestAnimationFrame(() => {
        const arah = [...tampak].map((el) => {
          const b = el.getBoundingClientRect(), dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height * 0.35), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 120);
          return [el as HTMLElement, (dx / d) * 12 * k, (dy / d) * 13 * k] as const;
        });
        arah.forEach(([el, x, y]) => { el.style.setProperty("--mx", `${x.toFixed(1)}px`); el.style.setProperty("--my", `${y.toFixed(1)}px`); });
      });
    };
    addEventListener("pointermove", gerak, { passive: true });
    return () => { cancelAnimationFrame(id); io.disconnect(); removeEventListener("pointermove", gerak); };
  }, []);
  return null;
}
