import Image from "next/image";
import { ActionLink, Dot } from "@/components/editorial/shared";
import { routeMetadata } from "@/lib/site-config";
export const metadata = {
  title: routeMetadata.notFound.title,
  robots: { index: false, follow: false },
};
export default function NotFound() {
  return (
    <section className="wash lead missing">
      <div>
        <Dot>Error 404</Dot>
        <h1>Page not found.</h1>
        <p>This page may have moved or the address may be incomplete.</p>
        <ActionLink href="/">Back to home</ActionLink>
      </div>
      <Image
        className="rings"
        alt=""
        src="/images/brain.png"
        width={1402}
        height={1122}
        sizes="(max-width:850px) 90vw,50vw"
      />
    </section>
  );
}
