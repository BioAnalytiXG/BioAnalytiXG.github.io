import { company, orasis } from "@/lib/discovery";
import { absoluteUrl, type PressArticle } from "@/lib/site-config";
import { teamMembers, type TeamMember } from "@/lib/team";

const publisher = {
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: company.name,
  url: absoluteUrl("/"),
  logo: absoluteUrl("/icons/icon-512.png"),
};

function person(member: TeamMember) {
  const url = absoluteUrl(`/about/${member.slug}`);
  return {
    "@type": "Person",
    "@id": url + "#person",
    url,
    name: member.name,
    jobTitle: member.role,
    description: member.bio,
    image: absoluteUrl(member.image),
    worksFor: publisher,
    sameAs: member.linkedin ? [member.linkedin] : undefined,
  };
}

function JsonLd({ nodes }: { nodes: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": nodes };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function CompanyData() {
  return (
    <JsonLd
      nodes={[
        {
          ...publisher,
          description: company.description,
          email: company.email,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Thessaloniki",
            addressCountry: "GR",
          },
          foundingDate: company.founded,
          sameAs: company.profiles,
          founder: company.founders.map(({ name, url }) => ({
            "@type": "Person",
            "@id": url + "#person",
            name,
            url,
          })),
        },
        {
          "@type": "WebSite",
          "@id": absoluteUrl("/#website"),
          name: company.name,
          url: publisher.url,
          publisher: { "@id": publisher["@id"] },
          inLanguage: "en",
        },
      ]}
    />
  );
}

export function ProductData() {
  return (
    <JsonLd
      nodes={[
        {
          "@type": "SoftwareApplication",
          "@id": orasis.url + "#software",
          name: orasis.name,
          url: orasis.url,
          description: orasis.description,
          applicationCategory: "MedicalApplication",
          audience: { "@type": "Audience", audienceType: orasis.intendedUsers },
          publisher,
          featureList: orasis.proposedCapabilities.map(
            (capability) => "In development — " + capability,
          ),
        },
      ]}
    />
  );
}

export function TeamData({ member }: { member?: TeamMember }) {
  if (!member) return <JsonLd nodes={teamMembers.map(person)} />;
  const profile = person(member);
  return (
    <JsonLd
      nodes={[
        { "@type": "ProfilePage", url: profile.url, mainEntity: profile },
      ]}
    />
  );
}

export function ArticleData({
  article,
  image,
}: {
  article: PressArticle;
  image: string;
}) {
  const url = absoluteUrl(`/press/releases/${article.slug}`);
  return (
    <JsonLd
      nodes={[
        {
          "@type": "Article",
          "@id": url + "#article",
          mainEntityOfPage: url,
          headline: article.title,
          description: article.excerpt,
          datePublished: article.date,
          dateModified: article.updated,
          image: absoluteUrl(image),
          author: publisher,
          publisher,
          citation: article.sources?.map(({ href }) => href),
        },
      ]}
    />
  );
}

export function Breadcrumbs({ trail }: { trail: [string, string][] }) {
  return (
    <JsonLd
      nodes={[
        {
          "@type": "BreadcrumbList",
          itemListElement: [["Home", "/"], ...trail].map(
            ([name, path], index) => ({
              "@type": "ListItem",
              position: index + 1,
              name,
              item: absoluteUrl(path),
            }),
          ),
        },
      ]}
    />
  );
}
