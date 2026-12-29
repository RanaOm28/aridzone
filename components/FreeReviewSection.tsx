import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";

const reviewPoints = [
  "Confidential feedback from sustainability specialists",
  "Clear opportunities to strengthen your ESG report",
  "Practical suggestions for your next reporting cycle",
];

export default function FreeReviewSection() {
  return (
    <section
      className="free-review-section"
      id="free-review"
      aria-labelledby="free-review-title"
    >
      <div className="free-review-container">
        <div className="free-review-copy">
          <p className="free-review-eyebrow">
            <ShieldCheck size={16} aria-hidden="true" />
            Free, confidential ESG report review
          </p>
          <h2 id="free-review-title">Make Your Sustainability Reporting More Effective</h2>
          <p className="free-review-description">
            Get expert feedback, identify opportunities for improvement and
            make your next reporting cycle more effective.
          </p>
          <a className="free-review-button" href="/free-review">
            Request a Free Review
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <span className="free-review-reassurance">
            No obligation. Practical guidance. Your information stays
            confidential.
          </span>
        </div>

        <aside className="free-review-card" aria-label="What the review includes">
          <span className="free-review-card-kicker">What you can expect</span>
          <h3>A clearer path to your next report.</h3>
          <ul>
            {reviewPoints.map((point) => (
              <li key={point}>
                <span>
                  <Check size={14} aria-hidden="true" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <span className="free-review-card-orbit" aria-hidden="true" />
        </aside>
        <span className="free-review-orbit" aria-hidden="true" />
      </div>
    </section>
  );
}
