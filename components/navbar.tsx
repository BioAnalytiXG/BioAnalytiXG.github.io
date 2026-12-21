"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/lib/site-config";
import { Brand } from "./editorial/brand";
import { AnimatedMark } from "./editorial/animated-mark";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <header
      ref={header}
      className="spread"
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <div className="nav-blur" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      {/* The shared layout persists across routes. Restart only on page changes. */}
      <Brand mark={<AnimatedMark key={pathname} />} />
      <button
        ref={trigger}
        aria-expanded={open}
        aria-controls="nav"
        aria-label="Menu"
        className="menu"
        onClick={() => setOpen(!open)}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M3 12h18 M12 3v18" />
        </svg>
      </button>
      <nav id="nav" aria-label="Main" className={open ? "open" : undefined}>
        {mainNav.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
