import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/lib/site-config";

const tagline = "Rethink Intelligence";

export function Brand({ mark }: { mark?: ReactNode }) {
  return (
    <Link
      className="logo"
      href="/"
      aria-label="BioAnalytiX home"
      aria-description={tagline}
    >
      <span className="brand-symbol">
        {mark}
        <Image
          src="/images/bioanalytix-mark.svg"
          width={39}
          height={35}
          alt=""
          unoptimized
        />
      </span>
      <span className="brand-type">
        <Image
          src={siteConfig.bannerSrc}
          width={158}
          height={28}
          alt="BioAnalytiX"
          unoptimized
        />
        <span className="brand-tagline">{tagline}</span>
      </span>
    </Link>
  );
}
