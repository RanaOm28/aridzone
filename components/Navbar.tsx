import Image from "next/image";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  type LucideIcon,
} from "lucide-react";
import { challengeTopics } from "./challenge-data";
import { serviceFamilies } from "./services-data";
import { industrySectors } from "./industry-data";
import { experienceAssignments } from "./experience-data";
import { insightArticles } from "./insight-data";
import { teamCategoryOptions, teamMembers } from "./team-data";

type DropdownLink = {
  label: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

type NavigationItem = {
  label: string;
  href: string;
  items?: DropdownLink[];
  menuTitle?: string;
  menuDescription?: string;
};

const homeSection = (id: string) => `/#${id}`;

const navigation: NavigationItem[] = [
  {
    label: "About",
    href: homeSection("challenges"),
    menuTitle: "Why organisations choose Aridzone",
    menuDescription: "Clear advice. Credible evidence. Practical action.",
    items: challengeTopics.map((topic) => ({
      label: topic.title,
      description: topic.description,
      href: homeSection(`challenge-${topic.number}`),
      icon: topic.icon,
    })),
  },
  {
    label: "Services",
    href: homeSection("services"),
    menuTitle: "Expertise that moves you forward",
    menuDescription: "Connected support, from strategy through implementation.",
    items: serviceFamilies.map((service) => ({
      label: service.title,
      description: `${String(service.capabilities.length).padStart(2, "0")} capabilities`,
      href: homeSection(`service-${service.id}`),
      icon: service.icon,
    })),
  },
  {
    label: "Industries",
    href: homeSection("industries"),
    menuTitle: "Sustainability shaped by sector",
    menuDescription:
      "Sector awareness helps turn relevant priorities into lasting value.",
    items: industrySectors.map((sector) => ({
      label: sector.title,
      description: sector.industries,
      href: homeSection(`industry-${sector.number}`),
      icon: sector.icon,
    })),
  },
  {
    label: "Experience",
    href: homeSection("experience"),
    menuTitle: "Anonymised assignments",
    menuDescription:
      "Real challenges. Meaningful contributions. Client confidentiality preserved.",
    items: experienceAssignments.map((assignment) => ({
      label: assignment.sector,
      description: assignment.assignment,
      href: homeSection(`assignment-${assignment.number}`),
      icon: assignment.icon,
    })),
  },
  {
    label: "Team",
    href: homeSection("team"),
    menuTitle: "The people behind the work",
    menuDescription:
      "Meet the specialists combining strategic insight and practical expertise.",
    items: teamCategoryOptions.map((category) => ({
      label: category.label,
      description: `${teamMembers.filter((member) => member.category === category.label).length} specialists`,
      href: homeSection(`team-category-${category.id}`),
      icon: category.icon,
    })),
  },
  {
    label: "Insights",
    href: homeSection("insights"),
    menuTitle: "Knowledge & authority",
    menuDescription: "Analysis for the decisions ahead.",
    items: insightArticles.map((article) => ({
      label: article.title,
      description: `${article.category} · ${article.publishedAt}`,
      href: homeSection(`insight-${article.id}`),
      icon: article.icon,
    })),
  },
  { label: "Free Review", href: "/free-review" },
];

const contactHref = "/contact";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="header-inner h-23.25 max-sm:h-19.25">
        <a className="brand" href="#home" aria-label="Aridzone home">
          <Image
            src="/Aridzone-logo.png"
            alt="Aridzone"
            width={200}
            height={200}
            priority
            className="brand-logo"
            style={{ width: "clamp(81px, calc(8vw - 3px), 97px)", height: "clamp(81px, calc(8vw - 3px), 97px)" }}
          />
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) =>
            item.items ? (
              <div
                className={`nav-dropdown nav-dropdown-${item.label.toLowerCase()}`}
                key={item.label}
              >
                <a className="nav-link nav-dropdown-trigger" href={item.href}>
                  {item.label}
                  <ChevronDown size={13} aria-hidden="true" />
                </a>
                <div className="nav-dropdown-menu">
                  <div className="nav-dropdown-intro">
                    <strong>{item.menuTitle}</strong>
                    <p>{item.menuDescription}</p>
                  </div>
                  {item.items.map(({ label, description, href, icon: Icon }) => (
                    <a className="nav-dropdown-item" href={href} key={label}>
                      <Icon
                        className="nav-dropdown-icon"
                        size={18}
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                      <span>
                        <strong>{label}</strong>
                        <small>{description}</small>
                      </span>
                      <ArrowUpRight
                        className="nav-dropdown-arrow"
                        size={14}
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a className="nav-link" href={item.href} key={item.label}>
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="header-actions">
          <a
            className="button button-dark header-cta"
            href={contactHref}
            aria-label="Request a consultation"
          >
            <span>Request a consultation</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <Menu size={23} aria-hidden="true" />
            </summary>
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {navigation.map((item) =>
                item.items ? (
                  <details className="mobile-nav-group" key={item.label}>
                    <summary>
                      {item.label}
                      <ChevronDown
                        className="mobile-nav-chevron"
                        size={18}
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    </summary>
                    <div>
                      <p className="mobile-nav-intro">{item.menuDescription}</p>
                      {item.items.map(({ label, href, icon: Icon }) => (
                        <a href={href} key={label}>
                          <Icon size={16} aria-hidden="true" />
                          {label}
                        </a>
                      ))}
                    </div>
                  </details>
                ) : (
                  <a href={item.href} key={item.label}>
                    {item.label} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ),
              )}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
