"use client";

import Image from "next/image";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { serviceFamilies, type ServiceFamily } from "./services-data";

function ServiceDetail({
  service,
  inline = false,
}: {
  service: ServiceFamily;
  inline?: boolean;
}) {
  const Icon = service.icon;

  return (
    <article
      className={`service-detail ${inline ? "service-detail-inline" : "service-detail-desktop"}`}
      id={inline ? `service-detail-${service.id}` : undefined}
      aria-live="polite"
    >
      <div className="service-visual" key={service.id}>
        <Image
          src={service.image}
          alt=""
          fill
          sizes="(max-width: 760px) 100vw, 65vw"
          className="service-visual-image"
          priority={service.id === serviceFamilies[0].id}
        />
        <div className="service-visual-shade" />
        <div className="service-visual-content">
          <p className="service-visual-kicker">
            <Icon size={16} aria-hidden="true" />
            Service family {service.number}
          </p>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
        <span className="service-visual-count" aria-hidden="true">
          {String(service.capabilities.length).padStart(2, "0")}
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
            {String(service.capabilities.length).padStart(2, "0")} services
          </span>
        </div>
        <ul>
          {service.capabilities.map((capability, index) => (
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
  );
}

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
              Sustainability Expertise That Delivers Business Value
            </h2>
          </div>
          <p className="services-intro">
            Explore five connected service families designed to turn
            sustainability priorities into clear, credible action.
          </p>
        </div>

        <div className="services-explorer">
          <div className="service-selector" role="group" aria-label="Choose a service">
            {serviceFamilies.map((service) => {
              const { id, number, title, capabilities, icon: ServiceIcon } = service;

              return (
                <div className="service-option-group" key={id}>
                  <button
                    className={`service-option${activeId === id ? " is-active" : ""}`}
                    id={`service-${id}`}
                    type="button"
                    aria-pressed={activeId === id}
                    aria-expanded={activeId === id}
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
                    <ChevronDown
                      className="service-option-chevron"
                      size={16}
                      aria-hidden="true"
                    />
                  </button>
                  {activeId === id && (
                    <ServiceDetail
                      service={service}
                      inline
                    />
                  )}
                </div>
              );
            })}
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

          <ServiceDetail service={activeService} />
        </div>

        <div className="services-cta">
          <div className="services-cta-copy">
            <span>Expert support, shaped around your priorities</span>
            <h3>Let&apos;s Build Your Sustainability Roadmap</h3>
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
