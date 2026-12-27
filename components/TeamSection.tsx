"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import {
  ceoProfile,
  teamCategoryOptions,
  teamMembers,
  type TeamCategory,
} from "./team-data";

type TeamFilter = TeamCategory | "All";

export default function TeamSection() {
  const [selectedCategory, setSelectedCategory] = useState<TeamFilter>("All");
  useEffect(() => {
    const selectCategoryFromHash = () => {
      const selectedOption = teamCategoryOptions.find(
        (option) => `#team-category-${option.id}` === window.location.hash,
      );
      if (selectedOption) setSelectedCategory(selectedOption.label);
      if (window.location.hash === "#team") setSelectedCategory("All");
    };

    selectCategoryFromHash();
    window.addEventListener("hashchange", selectCategoryFromHash);
    return () => window.removeEventListener("hashchange", selectCategoryFromHash);
  }, []);

  const LeaderIcon = ceoProfile.icon;
  const visibleMembers =
    selectedCategory === "All"
      ? teamMembers
      : teamMembers.filter((member) => member.category === selectedCategory);

  return (
    <section className="team-section" id="team" aria-labelledby="team-title">
      <div className="team-container">
        <div className="team-heading">
          <div>
            <p className="team-eyebrow">
              <span>Team</span>
              <i aria-hidden="true" />
              The people behind the work
            </p>
            <h2 id="team-title">
              Expertise with purpose.
              <span> People who make it happen.</span>
            </h2>
          </div>
          <p>
            Meet the leaders and specialists bringing strategic insight,
            sustainability expertise and practical experience to every
            engagement.
          </p>
        </div>

        <article className="team-leader">
          <div className="team-leader-photo">
            <Image
              src={ceoProfile.image}
              alt={`Portrait of ${ceoProfile.name}`}
              fill
              sizes="(max-width: 760px) 100vw, 36vw"
              className="team-leader-image"
            />
            <div className="team-leader-shade" />
            <span className="team-leader-label">Leadership / CEO</span>
            <LeaderIcon
              className="team-leader-mark"
              size={24}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </div>
          <div className="team-leader-content">
            <span className="team-leader-kicker">Expert authority</span>
            <h3>{ceoProfile.name}</h3>
            <p className="team-leader-role">{ceoProfile.role}</p>
            <p className="team-leader-bio">{ceoProfile.bio}</p>
            <div className="team-principle">
              <span>Leadership principle</span>
              <p>{ceoProfile.principle}</p>
            </div>
            <a
              className="team-linkedin team-leader-link"
              href={ceoProfile.linkedIn}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${ceoProfile.name}'s LinkedIn profile`}
            >
              <ArrowUpRight size={16} aria-hidden="true" />
              Connect on LinkedIn
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </article>

        <div className="team-directory">
          <div className="team-directory-heading">
            <div>
              <span>Specialists across every engagement</span>
              <h3>The team behind the work</h3>
            </div>
            <p>{teamMembers.length} people · 4 areas of expertise</p>
          </div>

          <div className="team-filters" aria-label="Filter team by expertise">
            <button
              className={`team-filter${selectedCategory === "All" ? " is-active" : ""}`}
              type="button"
              aria-pressed={selectedCategory === "All"}
              onClick={() => {
                setSelectedCategory("All");
                window.history.replaceState(null, "", "#team");
              }}
            >
              All team <span>{teamMembers.length}</span>
            </button>
            {teamCategoryOptions.map(({ id, label: category }) => {
              const count = teamMembers.filter(
                (member) => member.category === category,
              ).length;

              return (
                <button
                  className={`team-filter${selectedCategory === category ? " is-active" : ""}`}
                  id={`team-category-${id}`}
                  type="button"
                  aria-pressed={selectedCategory === category}
                  key={id}
                  onClick={() => {
                    setSelectedCategory(category);
                    window.history.replaceState(null, "", `#team-category-${id}`);
                  }}
                >
                  {category} <span>{count}</span>
                </button>
              );
            })}
          </div>

          <div className="team-grid" aria-live="polite">
            {visibleMembers.map((member, index) => {
              const MemberIcon = member.icon;

              return (
                <article className="team-card" key={member.name}>
                  <div className="team-card-photo">
                    <Image
                      src={member.image}
                      alt={`Portrait of ${member.name}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
                      className="team-card-image"
                    />
                    <div className="team-card-photo-shade" />
                    <span className="team-card-count">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <MemberIcon
                      className="team-card-icon"
                      size={22}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    {member.linkedIn && (
                      <a
                        className="team-card-linkedin"
                        href={member.linkedIn}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${member.name}'s LinkedIn profile`}
                      >
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <div className="team-card-content">
                    <span className="team-card-category">{member.category}</span>
                    <h4>{member.name}</h4>
                    <p className="team-card-role">{member.role}</p>
                    <p className="team-card-bio">{member.bio}</p>
                    <ul className="team-expertise-list">
                      {member.expertise.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {member.linkedIn && (
                      <a
                        className="team-linkedin team-card-link"
                        href={member.linkedIn}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <ArrowUpRight size={14} aria-hidden="true" />
                        LinkedIn profile
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
