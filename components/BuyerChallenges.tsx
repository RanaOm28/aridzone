import { ArrowUpRight } from "lucide-react";
import { challengeTopics } from "./challenge-data";

export default function BuyerChallenges() {
  return (
    <section
      className="challenge-section"
      id="challenges"
      aria-labelledby="challenge-title"
    >
      <div className="challenge-layout">
        <div className="challenge-panel">
          <div className="challenge-panel-main">
            <p className="challenge-kicker">
              <span>Context</span>
              <i aria-hidden="true" />
              Buyer challenges
            </p>
            <h2 id="challenge-title">
              Organisations are being asked to answer harder sustainability
              questions.
            </h2>
          </div>
          <div className="challenge-panel-side">
            <p className="challenge-panel-copy">
              Expectations are rising. Strategy, reporting and trusted data
              need to keep pace.
            </p>
          </div>
          <a
            className="challenge-cta"
            href="#services"
          >
            Explore how we help <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <span className="challenge-panel-orbit" aria-hidden="true" />
        </div>

        <div className="challenge-grid">
          {challengeTopics.map(({ number, title, description, icon: Icon }) => (
            <article
              className="challenge-card"
              id={`challenge-${number}`}
              key={number}
            >
              <div className="challenge-card-top">
                <span className="challenge-number">{number}</span>
                <Icon
                  className="challenge-icon"
                  size={20}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="challenge-card-rule" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
