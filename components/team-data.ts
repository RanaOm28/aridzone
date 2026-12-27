import {
  BarChart3,
  Building2,
  Factory,
  Laptop,
  Landmark,
  Leaf,
  Palette,
  Scale,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export const teamCategoryOptions = [
  {
    id: "strategic-leadership-advisory",
    label: "Strategic Leadership & Advisory",
    icon: Landmark,
  },
  {
    id: "sustainability-esg-consulting",
    label: "Sustainability & ESG Consulting",
    icon: Leaf,
  },
  {
    id: "esg-analysis-research",
    label: "ESG Analysis & Research",
    icon: BarChart3,
  },
  {
    id: "digital-creative",
    label: "Digital & Creative",
    icon: Laptop,
  },
] as const;

export type TeamCategory = (typeof teamCategoryOptions)[number]["label"];

export type TeamMember = {
  name: string;
  role: string;
  category: TeamCategory;
  bio: string;
  expertise: string[];
  image: string;
  linkedIn?: string;
  icon: LucideIcon;
};

export const ceoProfile = {
  name: "Hanan Chaaibi",
  role: "CEO & Senior Sustainability Manager",
  bio: "Hanan leads Aridzone's sustainability advisory work, bringing senior oversight to strategy, reporting, climate, carbon and ESG data engagements.",
  principle:
    "Sustainability creates real value when it becomes part of how a business operates, makes decisions and plans for long-term growth.",
  image: "https://aridzonessustainability.com/leadership/hanan-chaaibi.webp",
  linkedIn: "https://www.linkedin.com/in/hananchaaibi",
  icon: Landmark,
};

export const teamMembers: TeamMember[] = [
  {
    name: "Ahamed Aman Sanjeeth Abdurahiman Vellekat",
    role: "Strategic Advisor – GCC",
    category: "Strategic Leadership & Advisory",
    bio: "Ahamed supports Aridzone's strategic relationships, partnerships and market development across the GCC. He brings regional business insight and networks to senior-level engagement, strategic introductions and new business opportunities.",
    expertise: [
      "Strategic Partnerships",
      "Market Development",
      "GCC Business",
      "Senior Engagement",
    ],
    image: "https://aridzonessustainability.com/leadership/ahamed-aman.webp",
    icon: Landmark,
  },
  {
    name: "Gehad Al Shaibani",
    role: "Head of Legal and HR",
    category: "Strategic Leadership & Advisory",
    bio: "Gehad advises Aridzone on strategic, legal and corporate matters. He supports leadership with business decisions, contracts and corporate affairs, helping strengthen the company's foundations and manage risk.",
    expertise: [
      "Strategy",
      "Legal Affairs",
      "Corporate Governance",
      "Risk",
    ],
    image: "https://aridzonessustainability.com/leadership/gehad-al-shaibani.webp",
    linkedIn: "https://www.linkedin.com/in/gehad-al-shaibani-46b0a9236/",
    icon: Scale,
  },
  {
    name: "Nazeem Puthukkanattil",
    role: "Government Relations & Corporate Services Advisor",
    category: "Strategic Leadership & Advisory",
    bio: "Nazeem supports Aridzone's government relations and corporate administration in the UAE, including visa and immigration processes, employee quotas, trade licence renewals and related requirements.",
    expertise: [
      "Government Relations",
      "Corporate Services",
      "Immigration",
      "Regulatory Administration",
    ],
    image: "https://aridzonessustainability.com/leadership/nazeem-puthukkanattil.webp",
    icon: Building2,
  },
  {
    name: "Hanan Ayed",
    role: "ESG & Sustainability Partnerships Manager",
    category: "Sustainability & ESG Consulting",
    bio: "Hanan works across business development, strategic partnerships and sustainability, helping organisations identify ESG needs, collaboration opportunities and practical sustainability solutions.",
    expertise: [
      "Business Development",
      "Strategic Partnerships",
      "ESG",
      "Sustainability Solutions",
    ],
    image: "https://aridzonessustainability.com/leadership/hanan-ayed.webp",
    linkedIn: "https://www.linkedin.com/in/hanan-ayed-928353102",
    icon: Users,
  },
  {
    name: "Mohamad Shezaad Tamman",
    role: "Sustainability Consultant",
    category: "Sustainability & ESG Consulting",
    bio: "Mohamad is an ESG and sustainability professional with 8+ years of experience across financial services, advisory, sustainability reporting and compliance. His work spans ESG strategy, climate, sustainable finance, materiality, ESG risk and reporting frameworks.",
    expertise: [
      "ESG Strategy",
      "Climate",
      "Sustainable Finance",
      "Reporting",
    ],
    image: "https://aridzonessustainability.com/leadership/mohamad-tamman.webp",
    linkedIn: "https://www.linkedin.com/in/shezaad-tamman-14a388103/",
    icon: Leaf,
  },
  {
    name: "Kavya Alambadan",
    role: "Sustainability Consultant",
    category: "Sustainability & ESG Consulting",
    bio: "Kavya specialises in ESG advisory, sustainability strategy, reporting and environmental baseline assessments. She supports organisations in strengthening sustainability performance and meeting reporting requirements across international and UAE contexts.",
    expertise: [
      "ESG Advisory",
      "Sustainability Strategy",
      "Reporting",
      "Environmental Baselines",
    ],
    image: "https://aridzonessustainability.com/leadership/kavya-alambadan.webp",
    linkedIn: "https://www.linkedin.com/in/kavya-alambadan/",
    icon: Leaf,
  },
  {
    name: "Kavya Sreekumar",
    role: "ESG Analyst",
    category: "ESG Analysis & Research",
    bio: "Kavya supports organisations across ESG data, materiality, sustainability reporting and disclosure development, bringing a multidisciplinary perspective across social science, sustainability and climate change.",
    expertise: [
      "ESG Data",
      "Materiality",
      "Sustainability Reporting",
      "Disclosures",
    ],
    image: "https://aridzonessustainability.com/leadership/kavya-sreekumar.webp",
    linkedIn: "https://www.linkedin.com/in/kavya-sreekumar-a905631a5",
    icon: BarChart3,
  },
  {
    name: "Debatra Choudhury",
    role: "ESG Analyst",
    category: "ESG Analysis & Research",
    bio: "Debatra brings nearly four years of experience in ESG research, analysis and corporate sustainability assessments. His work spans reporting, benchmarking, ESG risk, data analysis and materiality, supporting stronger disclosures aligned with GRI and IFRS Sustainability Disclosure Standards.",
    expertise: [
      "ESG Research",
      "Sustainability Reporting",
      "ESG Risk Assessment",
      "Benchmarking",
      "Materiality",
    ],
    image: "https://aridzonessustainability.com/leadership/debatra-choudhury.webp",
    linkedIn: "https://www.linkedin.com/in/debatra-choudhury-064783166",
    icon: BarChart3,
  },
  {
    name: "Mohammed Asif Hasan",
    role: "IT & Digital Solutions Specialist",
    category: "Digital & Creative",
    bio: "Asif drives technology enablement through software integrations, third-party platform support, internal IT consultancy and end-to-end digital solutions, helping streamline operations and scale ESG initiatives.",
    expertise: [
      "Digital Solutions",
      "Software Integrations",
      "IT Consultancy",
      "Technical Support",
    ],
    image: "https://aridzonessustainability.com/leadership/mohammed-asif-hasan.webp",
    linkedIn: "https://www.linkedin.com/in/mohammed-asif-hasan/",
    icon: Laptop,
  },
  {
    name: "Ananda Ariefa",
    role: "Graphic Designer",
    category: "Digital & Creative",
    bio: "Ananda brings nearly 10 years of creative-industry experience, specialising in sustainability reporting and corporate publications. She turns complex information into clear visual communication through editorial design, data visualisation and creative storytelling.",
    expertise: [
      "Editorial Design",
      "Data Visualisation",
      "Creative Storytelling",
      "Sustainability Reports",
    ],
    image: "https://aridzonessustainability.com/leadership/ananda-ariefa.webp",
    linkedIn: "https://www.linkedin.com/in/anandaariefa/",
    icon: Palette,
  },
];
