"use client";

import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { serviceFamilies } from "./services-data";

export default function ServicesExplorer() {
  const [activeId, setActiveId] = useState(serviceFamilies[0].id);
  useEffect(() => {
    const selectServiceFromHash = () => {
      const selectedService = serviceFamilies.find(
        (service) => `#service-${service.id}` === window.location.hash,
      );
      if (selectedService) setActiveId(selectedService.id);
    };

    selectServiceFromHash();
    window.addEventListener("hashchange", selectServiceFromHash);
    return () => window.removeEventListener("hashchange", selectServiceFromHash);
  }, []);

  const activeService =
    serviceFamilies.find((service) => service.id === activeId) ??
    serviceFamilies[0];
  const Icon = activeService.icon;

  return (
    <section className="services-section" id="services" aria-labelledby="services-title">
      <div className="services-container">
        <div className="services-heading">
          <div>
            <p className="services-eyebrow">
              <span>Services</span>
              <i aria-hidden="true" />
              Our expertise
              <strong className="services-eyebrow-stat">
                {String(serviceFamilies.length).padStart(2, "0")} service
                families
                <i aria-hidden="true" />
                {String(
                  serviceFamilies.reduce(
                    (total, service) => total + service.capabilities.length,
                    0,
                  ),
                ).padStart(2, "0")}{" "}
                capabilities
              </strong>
            </p>
            <h2 id="services-title">
              Practical expertise.
              <span> Sustainability that moves business forward.</span>
            </h2>
          </div>
          <p className="services-intro">
            Explore five connected service families designed to turn
            sustainability priorities into clear, credible action.
          </p>
        </div>

        <div className="services-explorer">
          <div className="service-selector" role="group" aria-label="Choose a service">
            {serviceFamilies.map(({ id, number, title, capabilities, icon: ServiceIcon }) => (
              <button
                className={`service-option${activeId === id ? " is-active" : ""}`}
                id={`service-${id}`}
                key={id}
                type="button"
                aria-pressed={activeId === id}
                onMouseEnter={() => setActiveId(id)}
                onFocus={() => setActiveId(id)}
                onClick={() => {
                  setActiveId(id);
                  window.history.replaceState(null, "", `#service-${id}`);
                }}
              >
                <span className="service-option-number">{number}</span>
                <span className="service-option-title">{title}</span>
                <ServiceIcon
                  className="service-option-icon"
                  size={18}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span className="service-option-count">
                  {String(capabilities.length).padStart(2, "0")}
                </span>
              </button>
            ))}
            <div className="service-selector-foot">
              <span>Designed around your priorities</span>
              <Image
                className="service-selector-logo"
                src="/Aridzone-logo.png"
                alt="Aridzone"
                width={90}
                height={54}
              />
            </div>
          </div>

          <article className="service-detail" aria-live="polite">
            <div className="service-visual" key={activeService.id}>
              <Image
                src={activeService.image}
                alt=""
                fill
                sizes="(max-width: 760px) 100vw, 65vw"
                className="service-visual-image"
                priority={activeService.id === serviceFamilies[0].id}
              />
              <div className="service-visual-shade" />
              <div className="service-visual-content">
                <p className="service-visual-kicker">
                  <Icon size={16} aria-hidden="true" />
                  Service family {activeService.number}
                </p>
                <h3>{activeService.title}</h3>
                <p>{activeService.description}</p>
              </div>
              <span className="service-visual-count" aria-hidden="true">
                {String(activeService.capabilities.length).padStart(2, "0")}
              </span>
              <span className="service-visual-corner" aria-hidden="true">
                <ArrowUpRight size={19} />
              </span>
            </div>

            <div className="service-capabilities">
              <div className="service-capabilities-heading">
                <div>
                  <p>What we provide</p>
                  <h4>Capabilities</h4>
                </div>
                <span>
                  {String(activeService.capabilities.length).padStart(2, "0")}{" "}
                  services
                </span>
              </div>
              <ul>
                {activeService.capabilities.map((capability, index) => (
                  <li key={capability}>
                    <span className="capability-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{capability}</span>
                    <Check size={14} aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        <div className="services-cta">
          <div className="services-cta-copy">
            <span>Expert support, shaped around your priorities</span>
            <h3>Looking for the Right Sustainability Solution?</h3>
            <p>
              Tell us what your organisation needs and let&apos;s find a
              practical way forward.
            </p>
          </div>
          <a
            className="services-cta-button"
            href="/contact"
          >
            Discuss Your Requirements
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <span className="services-cta-orbit" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
