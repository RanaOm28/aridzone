import {
  ClipboardCheck,
  Compass,
  FileText,
  Scale,
  type LucideIcon,
} from "lucide-react";

export type InsightArticle = {
  id: string;
  category: string;
  publishedAt: string;
  dateTime: string;
  title: string;
  description: string;
  author: string;
  readTime: string;
  image: string;
  icon: LucideIcon;
};

export const insightArticles: InsightArticle[] = [
  {
    id: "ifrs-s1-s2-guide",
    category: "Standards",
    publishedAt: "13 May 2026",
    dateTime: "2026-05-13",
    title:
      "The Beginner’s Guide to IFRS S1 and S2 Standards for Middle East Firms",
    description:
      "Learn how IFRS S1 and IFRS S2 shape ESG reporting across the GCC and what Middle East firms should consider as investor-focused sustainability disclosures and regional requirements evolve.",
    author: "Hanan Chaaibi",
    readTime: "3 min read",
    image: "https://aridzonessustainability.com/insights/ifrs-s1-s2-guide-cover-800.webp",
    icon: FileText,
  },
  {
    id: "strategy-integration",
    category: "Strategy",
    publishedAt: "6 May 2026",
    dateTime: "2026-05-06",
    title:
      "Strategy Integration: Moving Beyond Reporting to Embed ESG into Core Business Models and Financial Strategies",
    description:
      "Build a structured ESG roadmap to align strategy, data, and performance, turning sustainability into measurable value and long-term investor confidence.",
    author: "Hanan Chaaibi",
    readTime: "3 min read",
    image: "https://aridzonessustainability.com/insights/esg-strategy-integration-cover-800.webp",
    icon: Compass,
  },
  {
    id: "gcc-regulatory-compliance",
    category: "Regulation",
    publishedAt: "14 May 2025",
    dateTime: "2025-05-14",
    title:
      "Regulatory Compliance in the GCC: Navigating CSRD, GRI, ISSB, and Regional Mandates",
    description:
      "Understand CSRD’s 2026 scope changes, IFRS S1 and S2, and GRI Standards, and how to distinguish mandatory ESG reporting from exchange guidance across the GCC.",
    author: "Hanan Chaaibi",
    readTime: "5 min read",
    image: "https://aridzonessustainability.com/insights/gcc-regulatory-compliance-cover-800.webp",
    icon: Scale,
  },
  {
    id: "sustainability-reporting-guide",
    category: "Reporting",
    publishedAt: "30 April 2025",
    dateTime: "2025-04-30",
    title: "The Ultimate Guide to Sustainability Reporting for Businesses",
    description:
      "A practical guide to sustainability reporting for businesses, covering ESG frameworks, reliable data and how to distinguish local requirements from voluntary guidance in the UAE and GCC.",
    author: "Hanan Chaaibi",
    readTime: "6 min read",
    image: "https://aridzonessustainability.com/insights/sustainability-reporting-guide-cover-800.webp",
    icon: ClipboardCheck,
  },
];
