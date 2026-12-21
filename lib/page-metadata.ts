import type { Metadata } from "next";
import {
  absoluteUrl,
  routeMetadata,
  siteConfig,
  type RouteKey,
} from "./site-config";

export function pageMetadata(key: RouteKey): Metadata {
  const { title, description, path, ogImage, ogType, twitterCard } =
    routeMetadata[key];
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: ogType,
      siteName: siteConfig.name,
      title,
      description,
      url,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: twitterCard, title, description, images: [ogImage] },
  };
}
