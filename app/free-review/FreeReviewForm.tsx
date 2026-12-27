"use client";

import { type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const body = [
    ["Full name", formData.get("fullName")],
    ["Work email", formData.get("workEmail")],
    ["Company name", formData.get("companyName")],
    ["ESG / sustainability report", formData.get("reportUrl")],
    ["Review focus", formData.get("reviewFocus") || "No specific focus"],
    [
      "Occasional ESG insights and updates",
      formData.get("marketingConsent") === "on" ? "Yes" : "No",
    ],
  ]
    .map(([label, value]) => `${label}: ${value || "Not provided"}`)
    .join("\n\n");

  window.location.href = `mailto:info@aridzonessustainability.com?subject=${encodeURIComponent("Request a free ESG report review")}&body=${encodeURIComponent(body)}`;
}

export default function FreeReviewForm() {
  return (
    <form className="contact-form review-form" onSubmit={handleSubmit}>
      <div className="contact-form-heading">
        <span className="contact-kicker">Private, practical feedback</span>
        <h2>Request your free review.</h2>
        <p>Required fields are marked <b>*</b>.</p>
      </div>

      <div className="contact-fields-grid">
        <label className="contact-field" htmlFor="review-name">
          <span>
            Full name <b>*</b>
          </span>
          <input
            autoComplete="name"
            id="review-name"
            name="fullName"
            placeholder="Your full name"
            required
          />
        </label>

        <label className="contact-field" htmlFor="review-email">
          <span>
            Work email <b>*</b>
          </span>
          <input
            autoComplete="email"
            id="review-email"
            name="workEmail"
            placeholder="you@company.com"
            required
            type="email"
          />
        </label>

        <label className="contact-field" htmlFor="review-company">
          <span>
            Company name <b>*</b>
          </span>
          <input
            autoComplete="organization"
            id="review-company"
            name="companyName"
            placeholder="Organisation"
            required
          />
        </label>

        <label className="contact-field" htmlFor="review-url">
          <span>
            Link to your latest ESG or sustainability report <b>*</b>
          </span>
          <input
            id="review-url"
            maxLength={1000}
            name="reportUrl"
            placeholder="https://yourorganisation.com/report.pdf"
            required
            type="url"
          />
        </label>

        <label className="contact-field review-focus" htmlFor="review-focus">
          <span>
            What would you like us to focus on? <small>Optional</small>
          </span>
          <textarea
            id="review-focus"
            maxLength={600}
            name="reviewFocus"
            placeholder="For example: clarity of disclosures, report structure or alignment with a framework."
            rows={4}
          />
        </label>
      </div>

      <label className="review-consent" htmlFor="review-consent">
        <input id="review-consent" name="marketingConsent" type="checkbox" />
        <span>
          I would like to receive occasional ESG insights and updates from
          Aridzone.
        </span>
      </label>

      <p className="review-privacy">
        We will use your details to respond to your request. Read our{" "}
        <a
          href="https://aridzonessustainability.com/privacy"
          rel="noopener noreferrer"
          target="_blank"
        >
          Privacy Notice
        </a>{" "}
        for more information.
      </p>

      <div className="contact-submit-row review-submit-row">
        <p>
          Your email app will open with the request details ready to send. This
          form does not upload your report.
        </p>
        <button className="contact-submit" type="submit">
          Request my free review
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>

      <p className="review-scope-note">
        This initial review covers your published report and does not include a
        full compliance assessment, data verification or assurance.
      </p>
    </form>
  );
}
