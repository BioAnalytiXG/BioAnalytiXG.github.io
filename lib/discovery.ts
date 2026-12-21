import {
  absoluteUrl,
  partners,
  routeMetadata,
  siteConfig,
} from "./site-config";
import { founders } from "./team";

export const company = {
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  location: "Thessaloniki, Greece",
  founded: "2024",
  email: "info@bioanalytix.info",
  profiles: siteConfig.social.map(({ href }) => href),
  founders: founders.map(({ name, slug }) => ({
    name,
    url: absoluteUrl(`/about/${slug}`),
  })),
  partners: partners.map(({ name }) => name),
  product: absoluteUrl("/product"),
  partnerships: absoluteUrl("/data-partner"),
  press: absoluteUrl("/press/coverage"),
};

export const productQuestions = [
  {
    question: "What is Orasis AI?",
    answer:
      "Orasis AI is a radiology platform in development. Its proposed workflow helps radiologists prioritize cases, review potential findings and draft structured reports.",
  },
  {
    question: "Who is developing Orasis AI?",
    answer:
      "BioAnalytiX, a medical imaging software company based in Thessaloniki, Greece, is developing Orasis AI with the General Hospital of Larissa.",
  },
  {
    question: "Which scans does Orasis AI focus on?",
    answer:
      "The initial scope is non-contrast head CT. The previews show how a radiologist might review possible hemorrhage, mass effect and midline shift.",
  },
  {
    question: "How could AI help prioritize non-contrast head CT scans?",
    answer:
      "In the Orasis AI prototype, a possible hemorrhage could flag a scan for earlier review in the worklist. The radiologist would open the study, compare the highlighted area with the original images and decide whether to report a finding.",
  },
  {
    question: "What would a structured head CT report include?",
    answer:
      "The proposed report separates findings from the impression. For example, a radiologist could check a suggested finding against the scan, edit or remove it, then write the final impression. The draft is a preview and cannot be used for patient care.",
  },
  {
    question: "Can hospitals use Orasis AI for patient care?",
    answer:
      "No. Orasis AI is still at the minimum viable product (MVP) stage. The screens on this page are concept previews and cannot be used for diagnosis or treatment.",
  },
  {
    question: "Is Orasis AI CE marked?",
    answer:
      "No. Orasis AI is not CE marked as a medical device and is not cleared for clinical use.",
  },
  {
    question: "Will Orasis AI replace radiologists?",
    answer:
      "No. The proposed workflow leaves image interpretation, clinical decisions and final report approval with the radiologist.",
  },
  {
    question: "How is patient information handled?",
    answer:
      "The design calls for de-identified studies. Our website forms are for inquiries only. Please do not send scans, patient identifiers or other health information.",
  },
  {
    question: "How can a hospital get involved?",
    answer:
      "Hospital radiology and IT teams can help design Orasis AI by reviewing prototypes and explaining how they prioritize scans or draft reports. Describe your workflow in the partnership form without including any patient information.",
  },
];

export const orasis = {
  name: "Orasis AI",
  url: company.product,
  developer: company.name,
  description: routeMetadata.product.description,
  status: "MVP in development",
  availableForClinicalUse: false,
  intendedUsers: "Radiologists",
  scope: "Non-contrast head CT",
  proposedCapabilities: [
    "Triage and prioritization",
    "Hemorrhage detection",
    "Mass effect and midline shift review",
    "Structured reporting",
  ],
  collaborator: "General Hospital of Larissa",
  partnershipForm: absoluteUrl("/data-partner#apply"),
  questions: productQuestions,
};

export function overview(full: boolean) {
  const links = [
    ["Company and team", "/about"],
    ["Orasis AI for non-contrast head CT review", "/product"],
    ["Proposed workflow for radiologists", "/product#how-it-works"],
    ["Frequently asked questions", "/product#faq"],
    ["Hospital partnerships", "/data-partner"],
    ["General Hospital of Larissa collaboration and coverage", "/press/releases/partnership-renewal"],
    ["Partnership form", "/data-partner#apply"],
    ["Press releases", "/press/releases"],
    ["Independent coverage", "/press/coverage"],
    ["Careers", "/careers"],
    ["Contact", "/#contact"],
    ["Privacy policy", "/privacy-policy"],
    ["Terms", "/terms-conditions"],
    ["Company JSON", "/company.json"],
    ["Orasis AI JSON", "/orasis-ai.json"],
    ["Full overview", "/llms-full.txt"],
  ];
  return [
    "# " + company.name,
    "",
    "> " + company.description,
    "",
    orasis.status + ". Orasis AI is not available for clinical use.",
    "",
    "## Official resources",
    "",
    ...links.map(([label, path]) => `- [${label}](${absoluteUrl(path)})`),
    "",
    ...(full
      ? [
          "## Company",
          "",
          `Founded in ${company.founded}. Based in ${company.location}.`,
          "Contact " + company.email + ". Do not send patient information.",
          "Partners include " + company.partners.join(" and ") + ".",
          "",
          "## Founders",
          "",
          ...company.founders.map(({ name, url }) => `- [${name}](${url})`),
          "",
          "## Orasis AI",
          "",
          ...productQuestions.flatMap(({ question, answer }) => [
            "### " + question,
            "",
            answer,
            "",
          ]),
        ]
      : []),
  ].join("\n");
}
