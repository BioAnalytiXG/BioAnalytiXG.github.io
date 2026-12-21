import { teamMembers } from "@/lib/team";
import type { MetadataRoute } from "next";

import {
  absoluteUrl,
  indexableRouteKeys,
  pressArticles,
  routeMetadata,
  type RouteKey,
} from "@/lib/site-config";

// Editorial dates only. A deployment alone doesn't change a page's content.
const edited: Partial<Record<RouteKey, string>> = {
  home: "2026-12-21",
  about: "2026-12-21",
  product: "2026-12-21",
  dataPartner: "2026-12-21",
  press: "2026-12-21",
  privacy: "2026-12-22",
};

/**
 * XML sitemap (served at /sitemap.xml).
 *
 * Lists every indexable URL. The base set is derived from `indexableRouteKeys`
 * (`routeMetadata` minus any `noindex` route, so the 404 is omitted —
 * Requirement 8.4/8.5). On top of that we add the nested press routes that are
 * not part of `routeMetadata`: the two press listing pages and one entry per
 * press release (`/press/releases/<slug>`). Each `url` resolves through
 * `absoluteUrl()` so it matches the canonical URLs in per-route metadata.
 *
 * The home route gets the highest priority and a more frequent change cadence;
 * the press hub/listings are weighted slightly above the standard pages, and
 * individual releases sit at the default content priority.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // Base routes from the shared metadata source.
  const baseEntries: MetadataRoute.Sitemap = indexableRouteKeys.map((key) => {
    const { path } = routeMetadata[key];
    const isHome = path === "/";
    return {
      url: absoluteUrl(path),
      lastModified: edited[key],
      changeFrequency: isHome ? "weekly" : "monthly",
      priority: isHome ? 1 : 0.7,
    };
  });

  // Press listing pages (not in routeMetadata).
  const pressListingEntries: MetadataRoute.Sitemap = [
    "/press/releases",
    "/press/coverage",
  ].map((path) => ({
    url: absoluteUrl(path),
    lastModified: "2026-12-21",
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  // One entry per press release, dated by the article.
  const releaseEntries: MetadataRoute.Sitemap = pressArticles.map((article) => ({
    url: absoluteUrl(`/press/releases/${article.slug}`),
    lastModified: new Date(article.updated ?? article.date),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  const profiles = teamMembers.map(({ slug }) => ({ url: absoluteUrl(`/about/${slug}`) }));
  return [...baseEntries, ...profiles, ...pressListingEntries, ...releaseEntries];
}
