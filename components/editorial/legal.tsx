import { Children, isValidElement, type ReactNode } from "react";
import { Dot, TextLink } from "./shared";

type Content = { children: ReactNode };
type SectionProps = Content & { id: string; title: string };
export function LegalSection({ id, title, children }: SectionProps) {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
export function LegalPage({
  title,
  subhead,
  updated = "June 11, 2025",
  children,
}: Content & { title: string; subhead: string; updated?: string }) {
  return (
    <>
      <section className="wash intro">
        <Dot>Legal</Dot>
        <h1>{title}.</h1>
        <p>{subhead}</p>
        <small>Last updated {updated}</small>
      </section>
      <section className="reading pad law">
        <aside className="contents">
          <Dot>Contents</Dot>
          {Children.map(children, (child) =>
            isValidElement<SectionProps>(child) &&
            child.type === LegalSection ? (
              <a href={"#" + child.props.id}>{child.props.title}</a>
            ) : null,
          )}
        </aside>
        <article>
          {children}
          <TextLink href="#top">Back to top</TextLink>
        </article>
      </section>
    </>
  );
}
export function Callout({ title, children }: Content & { title: string }) {
  return (
    <div className="notice">
      <strong>{title}</strong>
      {children}
    </div>
  );
}
