import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import ConsultationForm from "./ConsultationForm";

export const metadata: Metadata = {
  title: "Contact Aridzone | Request a Sustainability Consultation",
  description:
    "Tell Aridzone about your sustainability priorities and request a consultation with our advisory team.",
};

const officeMapUrl = "https://share.google/9sdnpVmrv8ssNOWlV";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="contact-page">
        <div className="contact-page-container">
          <a className="contact-breadcrumb" href="/#home">
            Home <span>/</span> Contact
          </a>

          <div className="contact-layout">
            <aside className="contact-overview">
              <span className="contact-kicker">Contact Aridzone</span>
              <h1>Tell us what you&apos;re working on.</h1>
              <p className="contact-overview-intro">
                Share a few details. Our team will review your enquiry and
                respond with the appropriate next step.
              </p>

              <div className="contact-advisory">
                <span>Start with a focused conversation</span>
                <h2>Sustainability advisory.</h2>
                <p>
                  A focused first step for ESG reporting, governance, climate
                  risk, carbon and sustainability data enquiries.
                </p>
              </div>

              <div className="contact-details">
                <h2>Aridzone Sustainability Management Consulting</h2>
                <a className="contact-detail-link" href="mailto:info@aridzonessustainability.com">
                  <Mail size={17} aria-hidden="true" />
                  <span>info@aridzonessustainability.com</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a className="contact-detail-link" href="tel:+97144272158">
                  <Phone size={17} aria-hidden="true" />
                  <span>+971 4 427 2158</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
                <div className="contact-office">
                  <MapPin size={17} aria-hidden="true" />
                  <address>
                    <strong>Registered office</strong>
                    <span>Sahaa Offices, Block B, Office 532,</span>
                    <span>Souk Al Bahar, Dubai, UAE</span>
                  </address>
                </div>
                <a
                  className="contact-map-link"
                  href={officeMapUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  View Aridzone on Google Maps
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>

              <p className="contact-brand-line">
                Sustainability. <strong>Built into Business.</strong>
              </p>
            </aside>

            <ConsultationForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
