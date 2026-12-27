import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { serviceFamilies } from "./services-data";

const companyLinkedIn =
  "https://www.linkedin.com/company/aridzone-sustainability-management-consulting/home/";

const discussionHref = "/contact";

const footerNavigation = [
  { label: "Services", href: "/#services" },
  { label: "Industries", href: "/#industries" },
  { label: "Experience", href: "/#experience" },
  { label: "Team", href: "/#team" },
  { label: "Insights", href: "/#insights" },
  { label: "Free Review", href: "/free-review" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-container">
        <div className="footer-cta">
          <div className="footer-cta-copy">
            <span>Let&apos;s make the next step count</span>
            <h2>Let&apos;s discuss what sustainability can do for your business.</h2>
            <p>
              Clear advice, credible data and practical action—shaped around
              your organisation.
            </p>
          </div>
          <a className="footer-cta-button" href={discussionHref}>
            Let&apos;s Discuss
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="site-footer-main">
          <div className="footer-brand">
            <a className="footer-logo-link" href="/#home" aria-label="Aridzone home">
              <Image
                src="/Aridzone-logo.png"
                alt="Aridzone"
                width={160}
                height={96}
                className="footer-logo"
              />
            </a>
            <p className="footer-company-name">
              Aridzone Sustainability
              <br />
              Management Consulting
            </p>
            <p className="footer-brand-copy">
              Practical sustainability guidance for stronger decisions,
              credible reporting and lasting business value.
            </p>
          </div>

          <nav className="footer-link-group" aria-label="Explore Aridzone">
            <h3>Explore</h3>
            {footerNavigation.map(({ label, href }) => (
              <a href={href} key={label}>
                {label}
              </a>
            ))}
          </nav>

          <nav className="footer-link-group" aria-label="Services">
            <h3>Our expertise</h3>
            {serviceFamilies.map(({ id, title }) => (
              <a href={`/#service-${id}`} key={id}>
                {title}
              </a>
            ))}
          </nav>

          <div className="footer-contact">
            <h3>Get in touch</h3>
            <a
              className="footer-contact-link"
              href="mailto:info@aridzonessustainability.com"
            >
              <span className="footer-contact-icon" aria-hidden="true">
                <Mail size={15} />
              </span>
              <span className="footer-contact-value">
                info@aridzonessustainability.com
              </span>
            </a>
            <a className="footer-contact-link" href="tel:+97144272158">
              <span className="footer-contact-icon" aria-hidden="true">
                <Phone size={15} />
              </span>
              <span className="footer-contact-value footer-contact-phone">
                +971 4 427 2158
              </span>
            </a>
            <div className="footer-address">
              <span className="footer-contact-icon" aria-hidden="true">
                <MapPin size={15} />
              </span>
              <address>
                <strong>Registered office</strong>
                <span>Sahaa Offices, Block B, Office 532,</span>
                <span>Souk Al Bahar, Dubai, UAE</span>
              </address>
            </div>
            <a
              className="footer-social-link"
              href={companyLinkedIn}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Aridzone on LinkedIn"
            >
              <span className="footer-linkedin-mark" aria-hidden="true">
                in
              </span>
              Follow Aridzone on LinkedIn
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="site-footer-bottom">
          <span>© 2026 Aridzone Sustainability</span>
          <span>Built on credible strategy, reporting and data.</span>
          <a href="/#home">
            Back to top <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
