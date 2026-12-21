"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

export function EditorialMain({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!window.IntersectionObserver) return;

    // CSS handles first paint. Defer only titles below the viewport, including
    // standalone labels and headings in articles that have no label.
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-reveal", "entered");
        observer.unobserve(target);
      }
    });
    const titles = main.current!.querySelectorAll<HTMLElement>("h2, h3, .dot");
    const belowFold = Array.from(titles).filter(
      (title) => title.getBoundingClientRect().top >= window.innerHeight,
    );
    for (const title of belowFold) {
      title.dataset.reveal = "waiting";
      observer.observe(title);
    }

    return () => {
      observer.disconnect();
      for (const title of belowFold) delete title.dataset.reveal;
    };
  }, [pathname]);

  return (
    <main id="main-content" ref={main}>
      {children}
    </main>
  );
}
