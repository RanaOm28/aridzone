import {
  Building2,
  Factory,
  GraduationCap,
  Landmark,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export type ExperienceAssignment = {
  number: string;
  sector: string;
  assignment: string;
  challenge: string;
  role: string;
  capabilities: string;
  image: string;
  icon: LucideIcon;
};

export const experienceAssignments: ExperienceAssignment[] = [
  {
    number: "01",
    sector: "Banking & Financial Services",
    assignment: "ESG reporting & disclosure support",
    challenge:
      "Consolidating complex inputs into a coherent, decision-useful disclosure.",
    role: "Reporting structure, content development and disclosure alignment.",
    capabilities: "ESG reporting · Stakeholder coordination",
    image: "/Banking&FinancialServices.png",
    icon: Landmark,
  },
  {
    number: "02",
    sector: "Education",
    assignment: "Climate risk and sustainability reporting",
    challenge:
      "Connecting emerging climate considerations with institutional reporting priorities.",
    role: "Risk framing, reporting guidance and data coordination.",
    capabilities: "Climate risk · Sustainability reporting",
    image: "/Education.png",
    icon: GraduationCap,
  },
  {
    number: "03",
    sector: "Infrastructure & Transport",
    assignment: "ESG reporting",
    challenge:
      "Creating a credible reporting narrative across operationally diverse activities.",
    role: "Materiality, evidence review and report development.",
    capabilities: "Materiality · ESG disclosures",
    image: "/Infrastructure&Transport.png",
    icon: Building2,
  },
  {
    number: "04",
    sector: "Healthcare & Pharmaceuticals",
    assignment: "Sustainability reporting",
    challenge:
      "Structuring sustainability information for clarity, consistency and external use.",
    role: "Disclosure architecture, content and data quality review.",
    capabilities: "Reporting · ESG data",
    image: "/Healthcare&Pharmaceuticals.png",
    icon: ShieldCheck,
  },
  {
    number: "05",
    sector: "Insurance",
    assignment: "Sustainability / integrated reporting support",
    challenge:
      "Consolidating ESG, governance and reporting inputs into a credible annual disclosure.",
    role:
      "Reporting structure, content development, disclosure alignment and coordination.",
    capabilities: "ESG reporting · Stakeholder coordination",
    image: "/Insurance.png",
    icon: ShieldCheck,
  },
  {
    number: "06",
    sector: "Investment",
    assignment: "Sustainability / integrated reporting support",
    challenge:
      "Bringing sustainability, governance and performance information together into a coherent annual report.",
    role:
      "Reporting framework, content development, disclosure coordination and review.",
    capabilities: "ESG reporting · Integrated reporting",
    image: "/Investment.png",
    icon: Landmark,
  },
  {
    number: "07",
    sector: "Industrial & Manufacturing",
    assignment: "Annual sustainability reporting",
    challenge:
      "Translating operational and sustainability performance across a complex private-sector manufacturing environment into a clear annual disclosure.",
    role:
      "Reporting structure, content development, sustainability data coordination and disclosure support.",
    capabilities: "Sustainability reporting · ESG data",
    image: "/Industrial&Manufacturing.png",
    icon: Factory,
  },
];
