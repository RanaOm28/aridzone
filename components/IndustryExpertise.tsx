import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { industrySectors } from "./industry-data";

export default function IndustryExpertise() {
  return (
    <section
      className="industry-section"
      id="industries"
      aria-labelledby="industry-title"
    >
      <div className="industry-container">
        <div className="industry-heading">
          <div>
            <p className="industry-eyebrow">
              <span>Industries</span>
              <i aria-hidden="true" />
              Our industry expertise
            </p>
            <h2 id="industry-title">
              Different industries.
              <span> One sustainable future.</span>
            </h2>
          </div>
          <p className="industry-intro">
            Every industry faces its own sustainability challenges. We bring
            sector awareness and sustainability expertise together to help
            organisations navigate priorities, strengthen ESG practices and
            create lasting value.
          </p>
        </div>

        <div className="industry-index" aria-label="Sector expertise overview">
          {industrySectors.map(({ number, title }) => (
            <a
              className="industry-index-item"
              href={`#industry-${number}`}
              key={number}
            >
              <span>{number}</span>
              <strong>{title}</strong>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="industry-grid">
          {industrySectors.map(({ number, title, industries, image, icon: Icon }) => (
            <article
              className="industry-card"
              id={`industry-${number}`}
              key={number}
            >
              <Image
                className="industry-image"
                src={image}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 25vw"
              />
              <div className="industry-card-shade" />
              <div className="industry-card-top">
                <span>{number} / SECTOR</span>
                <Icon
                  className="industry-card-icon"
                  size={21}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </div>
              <div className="industry-card-content">
                <h3>{title}</h3>
                <p>{industries}</p>
                <span className="industry-card-action">
                  Sector-aware sustainability
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </div>
              <span className="industry-card-rule" aria-hidden="true" />
            </article>
          ))}
        </div>

        <div className="industry-note">
          <p>
            Our work is shaped around each organisation&apos;s priorities,
            sector and reporting context.
          </p>
          <Image
            src="/Aridzone-logo.png"
            alt="Aridzone"
            width={96}
            height={58}
            className="industry-logo"
          />
        </div>
      </div>
    </section>
  );
}
