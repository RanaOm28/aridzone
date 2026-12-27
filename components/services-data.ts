import {
  CloudSun,
  Database,
  FileText,
  GraduationCap,
  Leaf,
  type LucideIcon,
} from "lucide-react";

export type ServiceFamily = {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
  capabilities: string[];
};

export const serviceFamilies: ServiceFamily[] = [
  {
    id: "sustainability-advisory",
    number: "01",
    title: "Sustainability Advisory",
    description:
      "Support for ESG requirements across tenders, sector programmes, property portfolios and IPO preparation, including gap reviews, evidence organisation and disclosure support.",
    image: "/SustainabilityAdvisory.png",
    icon: Leaf,
    capabilities: [
      "ESG & Sustainability Strategy",
      "Materiality Assessments",
      "ESG Policies & Governance",
      "Stakeholder Engagement",
      "ESG Gap Assessments",
      "Sustainable Procurement",
      "Social Impact Assessments",
      "ESG Roadmaps & KPIs",
      "UN Global Compact Support",
      "Assurance Readiness",
      "ESG Ratings & Index Readiness / Rating Agency Support",
    ],
  },
  {
    id: "reporting-communications",
    number: "02",
    title: "Reporting & Communications",
    description:
      "Support education groups in tracking sustainability data, help companies respond to customer ESG questionnaires, and prepare ESG and CSR reports for oil and gas operations.",
    image: "/Reporting&Communications.png",
    icon: FileText,
    capabilities: [
      "ESG Data Collection & Validation",
      "Sustainability / Integrated / CSR Reports",
      "Framework Alignment: GRI, IFRS S1 & S2, TCFD, SASB, CSRD, SDGs & more",
      "ESG Copywriting & Content Development",
      "Report Design & Infographics",
      "Arabic Translation / Arabisation",
      "Proofreading & Editing",
    ],
  },
  {
    id: "climate-decarbonisation",
    number: "03",
    title: "Climate & Decarbonisation",
    description:
      "Assess climate risks and support related disclosures, prepare aviation emissions reporting, and calculate emissions for products exported to the EU and covered by CBAM.",
    image: "/Climate&Decarbonisation.png",
    icon: CloudSun,
    capabilities: [
      "Climate Risk & Opportunity Assessments",
      "GHG Inventories – Scope 1, 2 & 3",
      "Carbon Footprinting",
      "Decarbonisation Strategies & Roadmaps",
      "Net-Zero & SBTi Readiness",
      "IFRS S2 / TCFD Support",
    ],
  },
  {
    id: "aridzone-academy",
    number: "04",
    title: "Aridzone Academy",
    description:
      "Build practical sustainability knowledge and confidence through tailored learning for teams, leaders, boards and young people.",
    image: "/AridzoneAcademy.png",
    icon: GraduationCap,
    capabilities: [
      "Corporate ESG Training",
      "Board & Leadership Programmes",
      "ESG Reporting & Standards Training",
      "Youth & School Sustainability Programmes",
      "Train-the-Trainer Programmes",
      "Sustainability Awareness & Capacity Building",
    ],
  },
  {
    id: "digital-esg-performance",
    number: "05",
    title: "Digital & ESG Performance",
    description:
      "A digital approach to ESG data management and performance is coming soon.",
    image: "/Digital&ESGPerformance.png",
    icon: Database,
    capabilities: [
      "ESG Data Management & Digital Solutions — Coming Soon",
    ],
  },
];
