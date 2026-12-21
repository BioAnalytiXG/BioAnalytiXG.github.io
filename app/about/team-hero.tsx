"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useHeroMotion } from "@/components/editorial/hero-motion";
import styles from "./team-hero.module.css";

const films = ["neuron", "helix", "cells"] as const;

export function TeamHero({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const playing = useHeroMotion(root);

  useEffect(() => {
    const videos = root.current!.querySelectorAll("video");
    videos.forEach((video) => {
      // The first frame doubles as the still for reduced motion or blocked autoplay.
      if (playing) video.play().catch(() => {});
      else video.pause();
    });
    return () => videos.forEach((video) => video.pause());
  }, [playing]);

  return (
    <section ref={root} className={styles.hero} data-playing={playing}>
      <div className={styles.copy}>{children}</div>
      <div className={styles.collage} aria-hidden="true">
        {films.map((film) => (
          <video
            key={film}
            className={styles[film]}
            src={`/motion/team/${film}-pearl.mp4`}
            muted
            loop
            playsInline
            preload="metadata"
            tabIndex={-1}
          />
        ))}
      </div>
    </section>
  );
}
