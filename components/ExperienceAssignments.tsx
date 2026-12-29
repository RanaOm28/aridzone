"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { experienceAssignments } from "./experience-data";

const contactHref = "/contact";

export default function ExperienceAssignments() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeAssignment, setActiveAssignment] = useState(0);
  const [carouselProgress, setCarouselProgress] = useState(0);

  const updateCarouselPosition = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const firstCard = carousel.querySelector<HTMLElement>(".experience-card");
    if (firstCard) {
      const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap) || 0;
      const step = firstCard.getBoundingClientRect().width + gap;
      setActiveAssignment(Math.min(
        experienceAssignments.length - 1,
        Math.round(carousel.scrollLeft / step),
      ));
    }

    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    setCarouselProgress(maxScroll > 0 ? (carousel.scrollLeft / maxScroll) * 100 : 0);
  }, []);

  const scrollAssignments = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    const firstCard = carousel?.querySelector<HTMLElement>(".experience-card");
    if (!carousel || !firstCard) return;

    const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap) || 0;
    carousel.scrollBy({
      left: direction * (firstCard.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    updateCarouselPosition();
    window.addEventListener("resize", updateCarouselPosition);
    return () => window.removeEventListener("resize", updateCarouselPosition);
  }, [updateCarouselPosition]);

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
              Our Experience. Your Confidence.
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

        <div className="experience-carousel-toolbar">
          <span className="experience-carousel-count" aria-live="polite">
            {String(activeAssignment + 1).padStart(2, "0")}
            <span> / {String(experienceAssignments.length).padStart(2, "0")}</span>
          </span>
          <div
            className="experience-carousel-progress"
            role="progressbar"
            aria-label="Assignment carousel position"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(carouselProgress)}
          >
            <span style={{ width: `${carouselProgress}%` }} />
          </div>
          <div className="experience-carousel-controls">
            <button
              type="button"
              aria-label="Show previous assignments"
              disabled={activeAssignment === 0}
              onClick={() => scrollAssignments(-1)}
            >
              <ArrowLeft size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Show more assignments"
              disabled={carouselProgress >= 99.5}
              onClick={() => scrollAssignments(1)}
            >
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="experience-grid"
          ref={carouselRef}
          onScroll={updateCarouselPosition}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected sustainability assignments"
          tabIndex={0}
        >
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
          <span className="services-cta-orbit" aria-hidden="true" />
          <div className="experience-footer-copy">
            <span>Expert support, shaped around your priorities</span>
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
