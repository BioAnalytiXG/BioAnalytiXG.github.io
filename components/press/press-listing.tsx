"use client";
import { useState } from "react";
import type { ListingItem } from "@/lib/press";
import { TextLink } from "@/components/editorial/shared";
import { Story } from "./story";

export function PressListing({
  items,
  coverage = false,
}: {
  items: ListingItem[];
  coverage?: boolean;
}) {
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("");
  const [kind, setKind] = useState("");
  const [order, setOrder] = useState("Newest first");
  const term = search.trim().toLowerCase();
  const results = items.filter(
    (item) =>
      item.date.startsWith(year) &&
      (!kind || kind === item.category) &&
      [
        item.title,
        item.dateLabel,
        item.description,
        ...(item.sources ?? []).map((s) => s.label),
      ].some((text) => text.toLowerCase().includes(term)),
  );
  if (order === "Oldest first") results.reverse();
  function clear() {
    setSearch("");
    setYear("");
    setKind("");
    setOrder("Newest first");
  }
  return (
    <>
      <section className="wash intro">
        <TextLink href="/press">Newsroom</TextLink>
        <h1>{coverage ? "Media coverage" : "Press releases"}.</h1>
        {coverage ? (
          <TextLink href="/press/releases">Press releases</TextLink>
        ) : (
          <TextLink href="/press/coverage">Media coverage</TextLink>
        )}
      </section>
      <section className="pad archive">
        <div className="filters">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search stories"
            placeholder={
              coverage ? "Search stories or outlets" : "Search press releases"
            }
          />
          <select
            aria-label="All years"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            <option value="">All years</option>
            {[...new Set(items.map((item) => item.date.slice(0, 4)))].map(
              (y) => (
                <option key={y}>{y}</option>
              ),
            )}
          </select>
          <select
            aria-label="All categories"
            value={kind}
            onChange={(e) => setKind(e.target.value)}
          >
            <option value="">All categories</option>
            {[...new Set(items.map((item) => item.category))].map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
          <select
            id="sort"
            aria-label="Order"
            value={order}
            onChange={(e) => setOrder(e.target.value)}
          >
            <option>Newest first</option>
            <option>Oldest first</option>
          </select>
        </div>
        <div className="spread totals">
          <span className="mono" role="status">
            {results.length} {results.length === 1 ? "story" : "stories"}
          </span>
          <button className="mono clear" onClick={clear}>
            Reset filters
          </button>
        </div>
        <div>
          {results.map((item) => (
            <Story key={item.id} item={item} />
          ))}
        </div>
        {!results.length && (
          <p>No results. Try a different keyword or clear the filters.</p>
        )}
      </section>
    </>
  );
}
