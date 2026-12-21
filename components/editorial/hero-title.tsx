"use client";

import { useRef } from "react";
import { useHeroMotion } from "./hero-motion";
import styles from "./hero-title.module.css";

export function HeroTitle() {
  const title = useRef<HTMLHeadingElement>(null);
  const playing = useHeroMotion(title);

  return (
    <h1 ref={title} className={styles.title} data-playing={playing}>
      <span className={styles.lead}>Rethink </span>
      <span className={styles.first}>radiology.</span>
      {/* Keep the accessible heading stable throughout the rotation. */}
      <span aria-hidden="true" className={styles.second}>
        intelligence.
      </span>
    </h1>
  );
}
