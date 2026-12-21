import Link from "next/link";
import type { ListingItem, CoverageSource } from "@/lib/press";
import { Arrow } from "@/components/editorial/shared";

export function Sources({ sources }: { sources: CoverageSource[] }) {
  return (
    <div className="sources">
      {sources.map((s) => (
        <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer">
          {s.label} ↗
        </a>
      ))}
    </div>
  );
}
export function Story({ item }: { item: ListingItem }) {
  return (
    <div className="story">
      <Link href={`/press/releases/${item.slug}`}>
        <span className="mono">
          <time dateTime={item.date}>{item.dateLabel}</time>
        </span>
        <span>{item.title}</span>
        <Arrow />
      </Link>
      {item.sources && <Sources sources={item.sources} />}
    </div>
  );
}
