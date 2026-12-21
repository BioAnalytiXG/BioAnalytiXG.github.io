"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useHeroMotion } from "./hero-motion";

type MotionArtProps = { className?: string } & (
  | { name: "brain" | "partnership" | "career-steps"; children: ReactNode }
  | { name: "footer-wave"; children?: never }
);

export function MotionArt({ name, className = "", children }: MotionArtProps) {
  const root = useRef<HTMLSpanElement>(null);
  const ref = useRef<HTMLVideoElement>(null);
  const playing = useHeroMotion(root);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    if (!playing) {
      video.pause();
      return;
    }

    const { connection } = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    if (connection?.saveData) return;

    let active = true;
    async function play() {
      try {
        if (!video.src) {
          // Only the freestanding hero illustrations need a silhouette mask.
          if (name !== "footer-wave") {
            if (!CSS.supports("mask-image", "url('')")) return;
            const mask = new Image();
            mask.src = `/motion/${name}-mask.png`;
            await mask.decode();
            if (!active) return;
            video.style.maskImage = `url("${mask.src}")`;
          }
          video.src = `/motion/${name}.mp4`;
        }
        await video.play();
      } catch {
        if (active) setReady(false);
      }
    }

    play();
    return () => {
      active = false;
      video.pause();
    };
  }, [playing, name]);

  return (
    <span
      ref={root}
      className={`motion-art ${className}`}
      data-playing={playing}
    >
      {children}
      <video
        ref={ref}
        loop
        muted
        playsInline
        aria-hidden="true"
        tabIndex={-1}
        className={ready ? "ready" : undefined}
        onPlaying={() => setReady(true)}
        onError={() => setReady(false)}
      />
    </span>
  );
}
