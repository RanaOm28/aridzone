import {
  Building2,
  Factory,
  Landmark,
  ShoppingBag,
} from "lucide-react";

export const industrySectors = [
  {
    number: "01",
    title: "Financial Services",
    industries: "Banking · Insurance · Investment",
    image: "/FinancialServices.jpg",
    icon: Landmark,
  },
  {
    number: "02",
    title: "Energy & Industry",
    industries: "Energy · Manufacturing · Infrastructure · Construction",
    image: "/Energy&Industry.png",
    icon: Factory,
  },
  {
    number: "03",
    title: "Public & Social Sectors",
    industries: "Government · Healthcare · Education",
    image: "/Public&SocialSectors.png",
    icon: Building2,
  },
  {
    number: "04",
    title: "Consumer & Emerging Sectors",
    industries: "Retail · Hospitality · Food · Technology",
    image: "/Consumer&EmergingSectors.png",
    icon: ShoppingBag,
  },
];
