"use client";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav, mainNavCta } from "@/lib/site-config";
import { Brand } from "./editorial/brand";
import { AnimatedMark } from "./editorial/animated-mark";
import { SignalIcon } from "./editorial/signal-icon";

const links = [...mainNav, { href: mainNavCta.href, label: "Contact" }];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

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
        type="button"
        className="menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
        <SignalIcon open={open} />
      </button>
      <nav id="nav" aria-label="Main" inert={!open}>
        {links.map(({ label, href }, index) => (
          <Link
            key={href}
            href={href}
            style={
              {
                "--delay": `${index * 30}ms`,
                "--reverse-delay": `${(links.length - index - 1) * 30}ms`,
              } as CSSProperties
            }
            aria-current={pathname === href ? "page" : undefined}
          >
            {label}
            <svg aria-hidden="true" viewBox="0 0 16 16">
              <path d="M3 13 13 3M4 3h9v9" />
            </svg>
          </Link>
        ))}
      </nav>
    </header>
  );
}
