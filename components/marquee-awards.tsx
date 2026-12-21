import Image from "next/image";
import { Marquee } from "@/components/shadcn-space/animations/marquee";

type BrandList = {
  image: string;
  width: number;
  height: number;
  name: string;
};

const brandList: BrandList[] = [
  {
    image: "/images/awards/ennovation-2024.png",
    width: 1181,
    height: 1181,
    name: "Ennovation 2024",
  },
  {
    image: "/images/awards/yerame.jpg",
    width: 512,
    height: 512,
    name: "YERAME 2024",
  },
  {
    image: "/images/awards/innohealth-2024.png",
    width: 1024,
    height: 576,
    name: "InnoHealth 2024",
  },
  {
    image: "/images/awards/aws-activate.png",
    width: 310,
    height: 162,
    name: "AWS Activate for Startups",
  },
  {
    image: "/images/awards/forbes.jpg",
    width: 1024,
    height: 624,
    name: "Forbes Recognition",
  },
];

export default function MarqueeAwards() {
  return (
    <Marquee className="[--duration:20s] p-0">
      {brandList.map((brand) => (
        <div key={brand.name}>
          <Image
            src={brand.image}
            alt={brand.name}
            width={brand.width}
            height={brand.height}
            sizes="160px"
            className="w-auto h-20 mr-6 dark:mr-12 lg:mr-20 dark:lg:mr-20"
          />
        </div>
      ))}
    </Marquee>
  );
}
