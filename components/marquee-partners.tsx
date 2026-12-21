import Image from "next/image";
import { Marquee } from "@/components/shadcn-space/animations/marquee";
import { partners } from "@/lib/site-config";

export default function MarqueePartners() {
  return (
    <Marquee className="[--duration:20s] p-0">
      {partners.map((partner) => (
        <div key={partner.name}>
          <Image
            width={partner.width}
            height={partner.height}
            sizes="104px"
            src={partner.image}
            alt={partner.name}
            className="w-auto h-20 mr-6 dark:mr-12 lg:mr-20 dark:lg:mr-20"
          />
        </div>
      ))}
    </Marquee>
  );
}
