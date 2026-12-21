import { TeamData, Breadcrumbs } from "@/components/structured-data";
import Link from "next/link";
import { teamMembers } from "@/lib/team";
import { Arrow, Band, Dot, Rows } from "@/components/editorial/shared";
import { pageMetadata } from "@/lib/page-metadata";
import { TeamHero } from "./team-hero";

export const metadata = pageMetadata("about");

export default function AboutPage() {
  return (
    <div className="page-about">
      <Breadcrumbs trail={[["About", "/about"]]} />
      <TeamData />
      <TeamHero>
        <Dot>About BioAnalytiX</Dot>
        <h1>Our team.</h1>
        <p>
          We’re a team of engineers and medical specialists based in
          Thessaloniki, Greece. We work with radiologists at the General
          Hospital of Larissa to design Orasis AI.
        </p>
      </TeamHero>
      <section className="directory" id="team" aria-label="Team members">
        <Dot>Team members</Dot>
        <div className="members">
          {teamMembers.map((member) => (
            <Link key={member.slug} href={`/about/${member.slug}`}>
              <span>{member.name}</span>
              <small>{member.role}</small>
              <Arrow />
            </Link>
          ))}
        </div>
      </section>
      <Rows
        label="Our story"
        id="story"
        title="How we started."
        items={[
          [
            "2024",
            "We founded BioAnalytiX in Thessaloniki to develop AI tools for radiology.",
            "/press/releases/founded",
          ],
          [
            "2024",
            "We won first place at Ennovation and YERAME and second at InnoHealth.",
            "/press/releases/ennovation",
          ],
          [
            "2025",
            "We partnered with ACTA Lab and expanded our collaboration with the General Hospital of Larissa.",
            "/press/releases/partnership-renewal",
          ],
          [
            "2025",
            "Forbes Greece recognized the team in its 30 Under 30 list.",
            "/press/releases/forbes",
          ],
          [
            "2026",
            "We received a John & Mary Pappajohn Business Plan Award.",
            "/press/releases/pappajohn-award-2026",
          ],
        ]}
      />
      <Band
        label="Careers"
        title="Work with us."
        href="/careers"
        action="Explore careers"
      >
        Interested in medical imaging or software engineering? Tell us about
        what you’d like to work on.
      </Band>
    </div>
  );
}
