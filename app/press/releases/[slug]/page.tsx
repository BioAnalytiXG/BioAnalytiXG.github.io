import { ArticleData, Breadcrumbs } from "@/components/structured-data";
import type { Metadata } from "next";
import Image from "next/image";

import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Dot, Sibling, TextLink } from "@/components/editorial/shared";

import { Sources } from "@/components/press/story";
import {
  absoluteUrl,
  getPressArticle,
  pressArticles,
  siteConfig,
  type PressArticle,
} from "@/lib/site-config";
import { articleImage } from "@/lib/press";

/** Pre-render a static page for every press release. */
export function generateStaticParams() {
  return pressArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getPressArticle(slug);
  if (!article) return { title: "Press Release" };

  const url = absoluteUrl(`/press/releases/${article.slug}`);
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      publishedTime: article.date,
      modifiedTime: article.updated,
      images: [`/share/${article.slug}`],
      siteName: siteConfig.name,
      title: article.title,
      description: article.excerpt,
      url,
    },
    twitter: {
      card: "summary_large_image",
      images: [`/share/${article.slug}`],
      title: article.title,
      description: article.excerpt,
    },
  };
}

/**
 * Inline markdown: bold (**text**), and strips any remaining asterisks.
 * Returns an array of strings/spans safe to render inside a block element.
 */
function renderInline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  if (parts.length === 1) return text;
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i}>{part.slice(2, -2)}</strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

/**
 * Markdown renderer supporting:
 * - `## ` / `### ` headings
 * - `- ` unordered lists
 * - `> ` blockquotes
 * - `---` horizontal rule
 * - `**bold**` inline emphasis
 * - Plain paragraphs
 * - The page header already supplies the release title and date.
 */
function renderBody(body: string): ReactNode[] {
  const lines = body
    .replace(/^FOR IMMEDIATE RELEASE\n+## .+\n+/, "")
    .split("\n");
  const blocks: ReactNode[] = [];
  let listItems: string[] = [];
  let quoteLines: string[] = [];
  let key = 0;

  const flushList = () => {
    if (listItems.length === 0) return;
    const items = listItems;
    listItems = [];
    blocks.push(
      <ul key={`ul-${key++}`}>
        {items.map((it, i) => (
          <li key={i}>{renderInline(it)}</li>
        ))}
      </ul>,
    );
  };

  const flushQuote = () => {
    if (quoteLines.length === 0) return;
    const content = quoteLines;
    quoteLines = [];
    blocks.push(
      <blockquote key={`bq-${key++}`}>
        {content.map((line, i) => (
          <p key={i}>{renderInline(line)}</p>
        ))}
      </blockquote>,
    );
  };

  const flushAll = () => {
    flushList();
    flushQuote();
  };

  for (const raw of lines) {
    const line = raw.trim();

    if (line === "") {
      flushAll();
      continue;
    }

    if (line === "---") {
      flushAll();
      blocks.push(<hr key={`hr-${key++}`} />);
      continue;
    }

    if (line.startsWith("### ")) {
      flushAll();
      blocks.push(<h3 key={`h3-${key++}`}>{renderInline(line.slice(4))}</h3>);
      continue;
    }

    if (line.startsWith("## ")) {
      flushAll();
      blocks.push(<h2 key={`h2-${key++}`}>{renderInline(line.slice(3))}</h2>);
      continue;
    }

    if (line.startsWith("> ")) {
      flushList();
      quoteLines.push(line.slice(2));
      continue;
    }

    if (line.startsWith("- ")) {
      flushQuote();
      listItems.push(line.slice(2));
      continue;
    }

    flushAll();

    blocks.push(<p key={`p-${key++}`}>{renderInline(line)}</p>);
  }
  flushAll();
  return blocks;
}

export default async function PressReleasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article: PressArticle | undefined = getPressArticle(slug);
  if (!article) notFound();

  const image = articleImage(article.slug);

  const index = pressArticles.indexOf(article);
  const next = pressArticles[(index + 1) % pressArticles.length];
  return (
    <>
      <Breadcrumbs
        trail={[
          ["Press", "/press"],
          ["Releases", "/press/releases"],
          [article.title, `/press/releases/${article.slug}`],
        ]}
      />
      <ArticleData
        article={article}
        image={image ?? `/share/${article.slug}`}
      />
      <section className="wash intro articlehead">
        <TextLink href="/press/releases">Press releases</TextLink>
        <h1>{article.title}</h1>
        <Dot>
          <time dateTime={article.date}>{article.dateLabel}</time> ·{" "}
          {article.category}
        </Dot>
      </section>
      <section className="reading pad">
        <aside>
          {image && (
            <Image
              src={image}
              alt={article.title}
              width={480}
              height={550}
              sizes="(max-width:850px) 80vw,25vw"
            />
          )}
          {article.sources && (
            <>
              <Dot>Media coverage</Dot>
              <Sources sources={article.sources} />
            </>
          )}
          <TextLink href="/contact">Press inquiries</TextLink>
        </aside>
        <article>
          {renderBody(article.body)}
          <div className="note">
            Orasis AI is in development and unavailable for clinical use.
            <TextLink href="/product#development">
              Current product status
            </TextLink>
          </div>
        </article>
      </section>
      <Sibling
        label={
          index === pressArticles.length - 1 ? "Latest release" : "Next release"
        }
        href={`/press/releases/${next.slug}`}
      >
        {next.title}
      </Sibling>
    </>
  );
}
