"use client";

import { type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

const serviceOptions = [
  "ESG reporting",
  "ESG strategy",
  "Climate risk",
  "GHG / decarbonisation",
  "ESG audit / assurance readiness",
  "Training & capacity building",
  "ESG software / digital performance",
  "Other / Not sure yet",
];

const frameworkOptions = [
  "GRI",
  "IFRS S1 & S2",
  "TCFD",
  "SASB",
  "CSRD",
  "Other",
  "Not sure yet",
];

const timelineOptions = [
  "As soon as possible",
  "Within 1–3 months",
  "Within 3–6 months",
  "6+ months",
  "Exploring / not sure yet",
];

const referralOptions = [
  "Search engine",
  "LinkedIn",
  "Referral / recommendation",
  "Event / conference",
  "Existing relationship",
  "Other",
];

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const requestType =
    formData.get("requestType") === "requirement"
      ? "Send a requirement"
      : "Request a consultation";
  const fields = [
    ["What would you like to do?", requestType],
    ["Full name", formData.get("fullName")],
    ["Work email", formData.get("workEmail")],
    ["Company name", formData.get("companyName")],
    ["Job title", formData.get("jobTitle")],
    ["Country / region", formData.get("countryRegion")],
    ["Phone number", formData.get("phoneNumber")],
    ["Service required", formData.get("serviceRequired")],
    ["Reporting framework", formData.get("framework")],
    ["Expected start / timeline", formData.get("timeline")],
    ["How did you hear about Aridzone?", formData.get("referralSource")],
    ["Brief description", formData.get("description")],
  ];
  const body = fields
    .map(([label, value]) => `${label}: ${value || "Not provided"}`)
    .join("\n\n");
  const subject =
    requestType === "Send a requirement"
      ? "Sustainability requirement"
      : "Request a consultation";

  window.location.href = `mailto:info@aridzonessustainability.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function SelectField({
  id,
  label,
  name,
  options,
  required = false,
}: {
  id: string;
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="contact-field" htmlFor={id}>
      <span>
        {label} {required ? <b>*</b> : <small>Optional</small>}
      </span>
      <select id={id} name={name} required={required} defaultValue="">
        <option value="" disabled>
          Select an option
        </option>
        {options.map((option) => (
          <option value={option} key={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function ConsultationForm() {
  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-heading">
        <span className="contact-kicker">A considered first step</span>
        <h2>Tell us what you&apos;re working on.</h2>
        <p>
          Share a few details. Our team will review your enquiry and respond
          with the appropriate next step.
        </p>
      </div>

      <fieldset className="contact-intent">
        <legend>
          What would you like to do? <b>*</b>
        </legend>
        <div className="contact-intent-options">
          <label className="contact-intent-option">
            <input
              type="radio"
              name="requestType"
              value="consultation"
              defaultChecked
            />
            <span className="contact-radio-mark" aria-hidden="true" />
            <span>
              <strong>Request a consultation</strong>
              <small>Discuss your organisation&apos;s needs with our team.</small>
            </span>
          </label>
          <label className="contact-intent-option">
            <input
              type="radio"
              name="requestType"
              value="requirement"
              required
            />
            <span className="contact-radio-mark" aria-hidden="true" />
            <span>
              <strong>Send a requirement</strong>
              <small>Share a brief first. We&apos;ll review it and respond.</small>
            </span>
          </label>
        </div>
      </fieldset>

      <fieldset className="contact-fieldset">
        <legend>
          <span className="contact-step">01</span>
          <span>Your details</span>
        </legend>
        <div className="contact-fields-grid">
          <label className="contact-field" htmlFor="contact-name">
            <span>
              Full name <b>*</b>
            </span>
            <input
              autoComplete="name"
              id="contact-name"
              name="fullName"
              placeholder="Your full name"
              required
            />
          </label>
          <label className="contact-field" htmlFor="contact-email">
            <span>
              Work email <b>*</b>
            </span>
            <input
              autoComplete="email"
              id="contact-email"
              name="workEmail"
              placeholder="you@company.com"
              required
              type="email"
            />
          </label>
          <label className="contact-field" htmlFor="contact-company">
            <span>
              Company name <b>*</b>
            </span>
            <input
              autoComplete="organization"
              id="contact-company"
              name="companyName"
              placeholder="Organisation"
              required
            />
          </label>
          <label className="contact-field" htmlFor="contact-title">
            <span>
              Job title <small>Optional</small>
            </span>
            <input
              autoComplete="organization-title"
              id="contact-title"
              name="jobTitle"
              placeholder="Your role"
            />
          </label>
          <label className="contact-field" htmlFor="contact-region">
            <span>
              Country / region <b>*</b>
            </span>
            <input
              autoComplete="country-name"
              id="contact-region"
              name="countryRegion"
              placeholder="Country or region"
              required
            />
          </label>
          <label className="contact-field" htmlFor="contact-phone">
            <span>
              Phone number <small>Optional</small>
            </span>
            <input
              autoComplete="tel"
              id="contact-phone"
              name="phoneNumber"
              placeholder="+971"
              type="tel"
            />
          </label>
        </div>
      </fieldset>

      <fieldset className="contact-fieldset">
        <legend>
          <span className="contact-step">02</span>
          <span>Project details</span>
        </legend>
        <div className="contact-fields-grid">
          <SelectField
            id="contact-service"
            label="Service required"
            name="serviceRequired"
            options={serviceOptions}
            required
          />
          <SelectField
            id="contact-framework"
            label="Reporting framework"
            name="framework"
            options={frameworkOptions}
          />
          <SelectField
            id="contact-timeline"
            label="Expected project start / timeline"
            name="timeline"
            options={timelineOptions}
          />
          <SelectField
            id="contact-referral"
            label="How did you hear about Aridzone?"
            name="referralSource"
            options={referralOptions}
          />
          <label
            className="contact-field contact-field-wide"
            htmlFor="contact-description"
          >
            <span>
              Brief description of requirements <b>*</b>
            </span>
            <textarea
              id="contact-description"
              name="description"
              placeholder="Tell us about your priorities, challenges or desired outcomes."
              required
              rows={5}
            />
          </label>
        </div>
      </fieldset>

      <div className="contact-submit-row">
        <p>
          Your email app will open with your enquiry ready to send. Please don&apos;t
          include confidential or sensitive information.
        </p>
        <button className="contact-submit" type="submit">
          Request a consultation
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
