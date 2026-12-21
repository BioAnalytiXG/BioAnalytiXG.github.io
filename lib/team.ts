export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  /** Short expertise tags surfaced on the card. */
  expertise: string[];
  linkedin?: string;
}

interface TeamGroup {
  heading: string;
  description: string;
  members: TeamMember[];
}

export const teamGroups: TeamGroup[] = [
  {
    heading: "Co-founders",
    description: "Medicine, AI, and engineering — under one mission.",
    members: [
      {
        slug: "christos-tsoutsas",
        name: "Christos Tsoutsas",
        role: "Co-Founder & AI Engineer",
        bio: "Digital Systems graduate specializing in artificial intelligence and machine learning. Leads the development of the AI algorithms that power our diagnostic solutions, with deep expertise in neural networks and medical imaging analysis.",
        image: "/images/team/christos-tsoutsas.jpg",
        expertise: ["Machine Learning", "Neural Networks", "Medical Imaging"],
        linkedin: "https://www.linkedin.com/in/christos-tsoutsas/",
      },
      {
        slug: "nikolas-papageorgiou",
        name: "Nikolas Papageorgiou",
        role: "Co-Founder & Medical Expert",
        bio: "Medical student passionate about integrating clinical expertise with innovative technology. Provides the medical insight that guides our product development, bringing the needs of radiology teams into product discussions.",
        image: "/images/team/nikolas-papageorgiou.jpg",
        expertise: ["Clinical Insight", "Medical Validation", "Radiology"],
        linkedin: "https://www.linkedin.com/in/nikolas-papageorgiou-b1ba1025b/",
      },
      {
        slug: "pantelis-tsirigotis",
        name: "Pantelis Tsirigotis",
        role: "Co-Founder & Software Engineer",
        bio: "Software engineer at Pfizer with extensive experience in enterprise IT systems. Oversees our software architecture and ensures the reliability, scalability, and security of our platform, bringing best practices from the pharmaceutical industry.",
        image: "/images/team/pantelis-tsirigotis.jpg",
        expertise: ["Software Architecture", "Enterprise Systems", "Security"],
        linkedin: "https://www.linkedin.com/in/pantelis-tsirigotis/",
      },
    ],
  },
  {
    heading: "Technology team",
    description: "The builders extending what our platform can do.",
    members: [
      {
        slug: "christos-leptokaropoulos",
        name: "Christos Leptokaropoulos",
        role: "Core Team Member",
        bio: "Talented contributor to our AI development efforts, bringing fresh perspectives and enthusiasm to our technical team.",
        image: "/images/team/christos-leptokaropoulos.jpg",
        expertise: ["AI Development"],
      },
    ],
  },
];

export const founders = teamGroups[0].members;
export const teamMembers = teamGroups.flatMap((group) => group.members);
