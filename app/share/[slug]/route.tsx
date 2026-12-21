import { ImageResponse } from "next/og";
import { pressArticles, routeMetadata } from "@/lib/site-config";
import { teamMembers } from "@/lib/team";

const cards = [
  {
    slug: "home",
    title: "AI for brain CT and radiology",
    label: "Medical imaging",
  },
  {
    slug: "product",
    title: "Orasis AI for brain CT review",
    label: "MVP in development",
  },
  ...(["about", "dataPartner", "press", "careers", "contact"] as const).map(
    (slug) => ({
      slug,
      title: routeMetadata[slug].title,
      label: "Medical imaging AI",
    }),
  ),
  ...pressArticles.map(({ slug, title, dateLabel }) => ({
    slug,
    title,
    label: dateLabel,
  })),
  ...teamMembers.map(({ slug, name, role }) => ({
    slug,
    title: name,
    label: role,
  })),
];

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return cards.map(({ slug }) => ({ slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const card = cards.find((entry) => entry.slug === slug);
  if (!card) return new Response(null, { status: 404 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: 72,
          background: "linear-gradient(115deg, #f8faf9 30%, #c4f1e4)",
          color: "#0f1b30",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        <svg
          width="540"
          height="630"
          viewBox="0 0 540 630"
          style={{ position: "absolute", right: 0, top: 0 }}
        >
          {Array.from({ length: 19 }, (_, i) => (
            <ellipse
              key={i}
              cx={483 + i * 4}
              cy="310"
              rx={110 + i * 10}
              ry={170 + i * 13}
              transform={`rotate(${i * 3} 490 310)`}
              fill="none"
              stroke="#52b79b"
              strokeWidth="2"
            />
          ))}
        </svg>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 38,
            fontWeight: 700,
          }}
        >
          <span
            style={{
              width: 16,
              height: 36,
              borderRadius: 8,
              marginRight: 13,
              backgroundColor: "#4fb899",
            }}
          />
          BioAnalytiX
        </div>
        <div style={{ display: "flex", flexDirection: "column", width: 730 }}>
          <div style={{ fontSize: 25, color: "#146753", marginBottom: 20 }}>
            {card.label}
          </div>
          <div
            style={{
              fontSize: card.title.length > 45 ? 54 : 76,
              fontWeight: 700,
              lineHeight: 1.09,
              letterSpacing: "-2px",
            }}
          >
            {card.title}
          </div>
        </div>
        <div style={{ fontSize: 25, color: "#45576d" }}>
          www.bioanalytix.info
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
