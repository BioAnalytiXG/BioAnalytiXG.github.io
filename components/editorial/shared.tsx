import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { teamMembers } from "@/lib/team";

export function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}

type Label = { children: ReactNode };
type Action = Label & { href: string };

export function Dot({ children }: Label) {
  return <span className="dot mono">{children}</span>;
}
export function ActionLink({ href, children }: Action) {
  return (
    <Link className="link" href={href}>
      <span>{children}</span>
      <i>
        <Arrow />
      </i>
    </Link>
  );
}
export function TextLink({ href, children }: Action) {
  return (
    <Link className="next" href={href}>
      {children} <Arrow />
    </Link>
  );
}
type Section = { label: string; title: ReactNode };
export function Band({
  label,
  title,
  children,
  href,
  action,
}: Section & Action & { action: string }) {
  return (
    <section className="chunk collab">
      <div>
        <Dot>{label}</Dot>
        <h2>{title}</h2>
      </div>
      <div>
        <p>{children}</p>
        <ActionLink href={href}>{action}</ActionLink>
      </div>
    </section>
  );
}
export function Rows({
  label,
  title,
  items,
  id,
}: Section & { items: [string, string, string?][]; id?: string }) {
  return (
    <section className="pad split" id={id}>
      <div>
        <Dot>{label}</Dot>
        <h2>{title}</h2>
      </div>
      <div className="rows">
        {items.map(([name, copy, href]) => {
          const content = (
            <>
              <span className="mono">{name}</span>
              <div>{copy}</div>
            </>
          );
          return href ? (
            <Link key={copy} className="row" href={href}>
              {content}
              <Arrow />
            </Link>
          ) : (
            <div key={copy} className="row">
              {content}
            </div>
          );
        })}
      </div>
    </section>
  );
}
export function TeamGallery() {
  return (
    <div className="pics">
      {teamMembers.map((m) => (
        <Link key={m.slug} href={`/about/${m.slug}`}>
          <Image
            src={m.image}
            alt=""
            width={480}
            height={600}
            sizes="(max-width:850px) 44vw,22vw"
          />
          <span>{m.name}</span>
        </Link>
      ))}
    </div>
  );
}
export function Workspace({ hero = false }: { hero?: boolean }) {
  return (
    <figure>
      <Image
        src="/images/orasisai-mockup.jpg"
        alt="Orasis AI concept showing a head CT with AI insights"
        width={1560}
        height={1008}
        sizes="(max-width:850px) 88vw,50vw"
        preload={hero}
      />
      <figcaption>
        {hero
          ? "Concept preview · Orasis AI reading workspace"
          : "Orasis AI concept preview · Not for clinical use"}
      </figcaption>
    </figure>
  );
}
export function Sibling({ label, href, children }: Action & { label: string }) {
  return (
    <Link className="sibling" href={href}>
      <Dot>{label}</Dot>
      <span>
        {children}
        <Arrow />
      </span>
    </Link>
  );
}
