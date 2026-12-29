import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { experienceAssignments } from "./experience-data";

const contactHref = "/contact";

export default function ExperienceAssignments() {
  return (
    <section
      className="experience-section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="experience-container">
        <div className="experience-heading">
          <div>
            <p className="experience-eyebrow">
              <span>04 / Experience</span>
              <i aria-hidden="true" />
              Anonymised assignments
            </p>
            <h2 id="experience-title">
              Real challenges.
              <span> Meaningful contributions.</span>
            </h2>
          </div>
          <p className="experience-intro">
            Explore selected sustainability assignments across diverse sectors.
            Each example highlights the challenge, our role and the capabilities
            brought to the engagement, while respecting client confidentiality.
          </p>
        </div>

        <div className="experience-meta">
          <span>
            <strong>07</strong> selected assignments
          </span>
          <i aria-hidden="true" />
          <span>Client identities protected</span>
          <span className="experience-meta-note">
            Select a case to explore the contribution
            <ChevronDown size={14} aria-hidden="true" />
          </span>
        </div>

        <div className="experience-grid">
          {experienceAssignments.map(
            ({
              number,
              sector,
              assignment,
              challenge,
              role,
              capabilities,
              image,
              icon: Icon,
            }) => (
              <details
                className="experience-card"
                id={`assignment-${number}`}
                open
                key={number}
              >
                <summary className="experience-card-summary">
                  <Image
                    className="experience-card-image"
                    src={image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                  />
                  <span className="experience-card-shade" />
                  <span className="experience-card-top">
                    <span>{number} / ASSIGNMENT</span>
                    <Icon
                      className="experience-card-icon"
                      size={20}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="experience-card-copy">
                    <span className="experience-sector">{sector}</span>
                    <strong>{assignment}</strong>
                    <span className="experience-card-toggle">
                      Explore contribution
                      <ChevronDown size={15} aria-hidden="true" />
                    </span>
                  </span>
                </summary>

                <div className="experience-card-detail">
                  <div>
                    <span>Challenge</span>
                    <p>{challenge}</p>
                  </div>
                  <div>
                    <span>Aridzone role</span>
                    <p>{role}</p>
                  </div>
                  <div className="experience-capabilities">
                    <span>Capabilities</span>
                    <p>{capabilities}</p>
                  </div>
                  <a
                    className="experience-card-cta"
                    href={contactHref}
                    aria-label={`Discuss a similar assignment in ${sector}`}
                  >
                    Discuss a similar challenge
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </details>
            ),
          )}
        </div>

        <div className="experience-footer">
          <div className="experience-footer-copy">
            <h2>Have a Similar Challenge?</h2>
            <p>Let&apos;s discuss how we can support your organisation.</p>
          </div>
          <a className="experience-contact" href={contactHref}>
            Talk to Our Team
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
