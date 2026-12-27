import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";

export default function HomeHero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/aridzone-hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-shade" />
      <div className="hero-content page-width">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Sustainability advisory
          </p>
          <h1
            id="hero-title"
            aria-label="Sustainability decisions built on credible strategy, reporting and data."
          >
            <span className="hero-title-lead" aria-hidden="true">
              Sustainability decisions
            </span>
            <span className="hero-highlight" aria-hidden="true">
              <span>built on credible strategy, reporting and data.</span>
              <span>built into business.</span>
              <span>built for a better future.</span>
            </span>
          </h1>
          <p className="hero-description">
            Aridzone helps organisations turn ESG reporting, governance, climate
            risk, carbon and sustainability data into practical business
            decisions.
          </p>
          <div className="hero-actions">
            <a
              className="button button-blue"
              href="/contact"
            >
              Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a
              className="text-link"
              href="#services"
            >
              Explore our expertise <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <aside className="hero-note" aria-labelledby="hero-note-title">
          <span className="hero-note-icon">
            <ShieldCheck size={23} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <div>
            <span className="hero-note-label" id="hero-note-title">
              Evidence you can trust
            </span>
            <p>
              Clear sustainability data for confident reporting and better
              decisions.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
