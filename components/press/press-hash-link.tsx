"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Older links used the release slug as a fragment on the press landing page.
export function PressHashLink({ slugs }: { slugs: string[] }) {
  const router = useRouter();
  useEffect(() => {
    function openRelease() {
      const slug = location.hash.slice(1);
      if (slugs.includes(slug)) router.replace("/press/releases/" + slug);
    }
    openRelease();
    window.addEventListener("hashchange", openRelease);
    return () => window.removeEventListener("hashchange", openRelease);
  }, [router, slugs]);
  return null;
}
