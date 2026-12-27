import type { Metadata } from "next";
import { Check, Clock3 } from "lucide-react";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import FreeReviewForm from "./FreeReviewForm";

export const metadata: Metadata = {
  title: "Free ESG Report Review | Aridzone",
  description:
    "Request a free, confidential review of your ESG or sustainability report, with practical suggestions for your next reporting cycle.",
};

const reviewBenefits = [
  "Feedback on what works well in your current report.",
  "Key gaps and areas where disclosures could be clearer.",
  "Three practical recommendations to strengthen your next report.",
];

export default function FreeReviewPage() {
  return (
    <>
      <Navbar />
      <main className="contact-page review-page">
        <div className="contact-page-container">
          <a className="contact-breadcrumb" href="/#home">
            Home <span>/</span> ESG report review
          </a>

          <div className="contact-layout">
            <aside className="contact-overview review-overview">
              <span className="contact-kicker">ESG report review</span>
              <h1>Get a fresh perspective on your ESG report.</h1>
              <p className="contact-overview-intro">
                Could your sustainability report tell your story more clearly?
                Share your latest report with Aridzone and receive a free,
                confidential review with practical suggestions for your next
                reporting cycle.
              </p>

              <div className="review-benefits">
                <h2>What you&apos;ll receive</h2>
                <ul>
                  {reviewBenefits.map((benefit) => (
                    <li key={benefit}>
                      <span>
                        <Check size={14} aria-hidden="true" />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="review-delivery-note">
                <Clock3 size={17} aria-hidden="true" />
                <p>
                  We&apos;ll share our feedback in a one-page review, with an
                  optional 20-minute call to discuss the findings.
                </p>
              </div>

              <p className="contact-brand-line">
                Practical insight for your <strong>next reporting cycle.</strong>
              </p>
            </aside>

            <FreeReviewForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
