"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Only the Orasis AI page has the research section these links refer to. */
export function ProductFooterLinks({ children }: { children: ReactNode }) {
  return usePathname() === "/product" ? <>{children}</> : null;
}
