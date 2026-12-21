import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Breadcrumbs, TeamData } from "@/components/structured-data";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { teamMembers } from "@/lib/team";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return teamMembers.map(({ slug }) => ({ slug }));
}

async function getMember(params: Props["params"]) {
  const { slug } = await params;
  return teamMembers.find((member) => member.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const member = await getMember(params);
  const title = member.name;
  const description = `${title}, ${member.role} at BioAnalytiX. Areas of focus include ${member.expertise.join(", ")}.`;
  const url = absoluteUrl(`/about/${member.slug}`);
  const images = [`/share/${member.slug}`];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "profile",
      siteName: siteConfig.name,
      title,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function MemberPage({ params }: Props) {
  const member = await getMember(params);
  return (
    <article className="container max-w-5xl py-12 md:py-24">
      <Breadcrumbs
        trail={[
          ["About", "/about"],
          [member.name, `/about/${member.slug}`],
        ]}
      />
      <TeamData member={member} />
      <Link
        href="/about#team"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-ink hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden /> Meet the team
      </Link>
      <div className="mt-8 grid items-center gap-8 md:grid-cols-[1fr_1.7fr] md:gap-16">
        <div className="relative aspect-[4/5] max-w-xs overflow-hidden rounded-2xl bg-surface">
          <Image
            src={member.image}
            alt={member.name}
            fill
            priority
            sizes="320px"
            className="object-cover object-top"
          />
        </div>
        <div>
          <p className="text-sm font-semibold text-brand-ink">{member.role}</p>
          <h1 className="mt-3 break-words text-4xl font-bold tracking-tight sm:text-5xl">
            {member.name}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            {member.bio}
          </p>
          <ul className="my-6 flex flex-wrap gap-2">
            {member.expertise.map((area) => (
              <li
                key={area}
                className="rounded-full bg-surface px-3 py-1 text-sm"
              >
                {area}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-5 text-sm font-semibold text-brand-ink">
            <Link href="/product" className="hover:underline">
              Explore Orasis AI
            </Link>
            {member.linkedin && (
              <a
                href={member.linkedin}
                className="inline-flex items-center gap-1 hover:underline"
              >
                LinkedIn <ArrowUpRight aria-hidden className="size-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
