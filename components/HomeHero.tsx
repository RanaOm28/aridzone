"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CloudSun,
  ClipboardCheck,
  Leaf,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

const videoPreferenceQuery =
  "(min-width: 641px) and (prefers-reduced-motion: no-preference)";

type NavigatorWithConnection = Navigator & {
  connection?: EventTarget & { saveData?: boolean };
};

function subscribeToVideoPreference(onChange: () => void) {
  const mediaQuery = window.matchMedia(videoPreferenceQuery);
  const connection = (navigator as NavigatorWithConnection).connection;
  mediaQuery.addEventListener("change", onChange);
  connection?.addEventListener("change", onChange);

  return () => {
    mediaQuery.removeEventListener("change", onChange);
    connection?.removeEventListener("change", onChange);
  };
}

function getVideoPreference() {
  const canPlayVideo = window.matchMedia(videoPreferenceQuery).matches;
  const isDataSaver = (navigator as NavigatorWithConnection).connection?.saveData;
  return canPlayVideo && !isDataSaver;
}

const heroPhrases = [
  "built on credible strategy, reporting and data.",
  "built into business.",
  "Turn ESG strategy, reporting and climate data into better business decisions.",
];

export default function HomeHero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [phraseVisible, setPhraseVisible] = useState(true);
  const videoEnabled = useSyncExternalStore(
    subscribeToVideoPreference,
    getVideoPreference,
    () => false,
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let swapTimeout: number | undefined;
    const interval = window.setInterval(() => {
      setPhraseVisible(false);
      swapTimeout = window.setTimeout(() => {
        setPhraseIndex((index) => (index + 1) % heroPhrases.length);
        setPhraseVisible(true);
      }, 200);
    }, 3200);

    return () => {
      window.clearInterval(interval);
      if (swapTimeout !== undefined) window.clearTimeout(swapTimeout);
    };
  }, []);

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      {videoEnabled && (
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
      )}
      <div className="hero-shade" />
      <div className="hero-content page-width">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Sustainability advisory
          </p>
          <h1
            id="hero-title"
            aria-label="Sustainability decisions built on credible strategy, reporting and data; built into business; and turning ESG strategy, reporting and climate data into better business decisions."
          >
            <span className="hero-title-lead" aria-hidden="true">
              Sustainability decisions
            </span>
            <span className="hero-highlight" aria-hidden="true">
              <span
                className={`hero-phrase${phraseIndex === 0 ? " hero-phrase-primary" : ""}${phraseIndex === 2 ? " hero-phrase-long" : ""}`}
                style={{ opacity: phraseVisible ? 1 : 0 }}
              >
                {heroPhrases[phraseIndex]}
              </span>
            </span>
          </h1>
          <div className="hero-supporting-content">
            <p className="hero-description">
              Aridzone helps organisations turn ESG reporting, governance, climate
              risk, carbon and sustainability data into practical business
              decisions.
            </p>
            <div className="hero-focus-areas" aria-label="Our focus areas">
              <span>
                <Leaf size={14} aria-hidden="true" />
                ESG Strategy
              </span>
              <span>
                <CloudSun size={14} aria-hidden="true" />
                Climate Risk
              </span>
              <span>
                <ClipboardCheck size={14} aria-hidden="true" />
                Sustainability Reporting
              </span>
            </div>
            <div className="hero-actions">
              <a className="button button-blue" href="/contact">
                Request a consultation <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a className="text-link" href="#services">
                Explore our expertise <ArrowRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <aside className="hero-note" aria-labelledby="hero-note-title">
          <span className="hero-note-icon">
            <ShieldCheck size={17} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <div>
            <span className="hero-note-label" id="hero-note-title">
              Evidence That Drives Better Decisions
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
