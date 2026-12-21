import type { Metadata } from "next";
import Image from "next/image";

import { notFound } from "next/navigation";
import {
  ActionLink,
  TextLink,
  Dot,
  Sibling,
} from "@/components/editorial/shared";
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
  const next =
    teamMembers[(teamMembers.indexOf(member) + 1) % teamMembers.length];
  return (
    <>
      <Breadcrumbs
        trail={[
          ["About", "/about"],
          [member.name, `/about/${member.slug}`],
        ]}
      />
      <TeamData member={member} />
      <section className="wash person">
        <div>
          <TextLink href="/about#team">Our team</TextLink>
          <h1>{member.name}</h1>
          <p className="role">{member.role}</p>
          <p>{member.bio}</p>
          {member.linkedin && (
            <ActionLink href={member.linkedin}>LinkedIn</ActionLink>
          )}
        </div>
        <Image
          src={member.image}
          alt={member.name}
          width={600}
          height={750}
          sizes="(max-width:850px) 88vw,40vw"
          preload
        />
      </section>
      <section className="pad split">
        <Dot>Areas of expertise</Dot>
        <ul className="skills">
          {member.expertise.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
      </section>
      <Sibling label="Next profile" href={`/about/${next.slug}`}>
        {next.name}
      </Sibling>
    </>
  );
}
