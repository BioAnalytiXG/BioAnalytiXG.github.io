import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/structured-data";
import { ActionLink, Band, Dot, TextLink } from "@/components/editorial/shared";
import { Story } from "@/components/press/story";
import { getReleaseItems, getCoverageItems } from "@/lib/press";
import { pageMetadata } from "@/lib/page-metadata";
import { PressHashLink } from "@/components/press/press-hash-link";

export const metadata = pageMetadata("press");
export default function PressPage() {
  const [latest, ...other] = getReleaseItems();
  const href = `/press/releases/${latest.slug}`;
  return (
    <div className="page-press">
      <Breadcrumbs trail={[["Press", "/press"]]} />
      <PressHashLink slugs={[latest, ...other].map((item) => item.slug)} />
      <section className="wash intro">
        <Dot>Newsroom</Dot>
        <div className="split">
          <h1>News.</h1>
          <div className="newsnav">
            <TextLink href="/press/releases">All releases</TextLink>
            <TextLink href="/press/coverage">Media coverage</TextLink>
          </div>
        </div>
      </section>
      <section className="feature split pad">
        <div>
          <Dot>Featured · {latest.dateLabel}</Dot>
          <h2>
            <Link href={href}>{latest.title}</Link>
          </h2>
          <ActionLink href={href}>Read the release</ActionLink>
        </div>
        {latest.image && (
          <Link href={href} aria-label={latest.title}>
            <Image
              src={latest.image}
              alt=""
              width={800}
              height={900}
              sizes="(max-width:850px) 88vw,40vw"
              preload
            />
          </Link>
        )}
      </section>
      <section className="light pad">
        <div className="spread blockhead">
          <h2>More updates.</h2>
          <TextLink href="/press/releases">All releases</TextLink>
        </div>
        {other.slice(0, 3).map((item) => (
          <Story key={item.id} item={item} />
        ))}
      </section>
      <section className="pad">
        <div className="spread blockhead">
          <h2>In the media.</h2>
          <TextLink href="/press/coverage">All coverage</TextLink>
        </div>
        {getCoverageItems()
          .slice(0, 2)
          .map((item) => (
            <Story key={item.id} item={item} />
          ))}
      </section>
      <Band
        label="Media inquiries"
        title="Contact our team."
        href="/contact"
        action="Contact us"
      >
        For interviews, company information or press materials, contact the team
        in Thessaloniki.
      </Band>
    </div>
  );
}
