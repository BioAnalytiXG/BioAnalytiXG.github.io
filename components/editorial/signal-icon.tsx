"use client";

import { useEffect, useRef } from "react";

// Taper each wave toward its endpoints. The outer two strands straighten
// into the diagonals of the close icon while the middle strand fades.
const samples = Array.from({ length: 29 }, (_, index) => {
  const x = index * 2;
  return { x, amplitude: 11 * Math.sin((Math.PI * x) / 56) ** 1.6 };
});
const strands = [-1, 0, 1];

function signalPath(strand: number, phase: number, mix: number) {
  return samples
    .map(({ x, amplitude }, index) => {
      const wave =
        strand * 5 +
        amplitude * Math.sin(x * 0.148 - phase + (strand + 1) * 0.9);
      const dx = (x - 28) * 0.36;
      const px = (5 + x) * (1 - mix) + (33 + dx) * mix;
      const py = 20 + wave * (1 - mix) + strand * dx * mix;
      return `${index ? "L" : "M"}${px.toFixed(2)} ${py.toFixed(2)}`;
    })
    .join("");
}

export function SignalIcon({ open }: { open: boolean }) {
  const svg = useRef<SVGSVGElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    if (!svg.current) return;
    const paths = svg.current.querySelectorAll("path");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = open ? 1 : 0;
    const start = progress.current;
    const began = performance.now();
    let frame: number;

    function draw(time: number) {
      const t = reduced.matches
        ? 1
        : Math.min(1, Math.max(0, time - began) / 420);
      const mix = start + (target - start) * t * t * (3 - 2 * t);
      progress.current = mix;
      const phase = reduced.matches ? 0 : time * 0.0048;
      paths.forEach((path, i) => {
        path.setAttribute("d", signalPath(strands[i], phase, mix));
      });
      paths[1].style.opacity = String(1 - mix);
      if (!reduced.matches && (!open || t < 1)) {
        frame = requestAnimationFrame(draw);
      }
    }

    function restart() {
      cancelAnimationFrame(frame);
      draw(performance.now());
    }
    restart();
    reduced.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", restart);
    };
  }, [open]);

  return (
    <svg ref={svg} aria-hidden="true" viewBox="0 0 66 40">
      {strands.map((strand) => (
        <path key={strand} d={signalPath(strand, 0, 0)} />
      ))}
    </svg>
  );
}
