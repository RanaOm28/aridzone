import {
  CloudSun,
  ClipboardCheck,
  Database,
  Leaf,
  ShieldCheck,
  Wind,
} from "lucide-react";

const expertise = [
  { label: "Sustainability Strategy", icon: Leaf },
  { label: "ESG Reporting", icon: ClipboardCheck },
  { label: "Governance", icon: ShieldCheck },
  { label: "Climate Risk", icon: CloudSun },
  { label: "Carbon", icon: Wind },
  { label: "ESG Data", icon: Database },
];

export default function ExpertiseMarquee() {
  return (
    <section
      className="expertise-marquee"
      id="expertise"
      aria-label="Aridzone expertise"
    >
      <div className="expertise-viewport">
        <div className="expertise-track" aria-hidden="true">
          {[0, 1].map((group) => (
            <div className="expertise-group" key={group}>
              {expertise.map(({ label, icon: Icon }) => (
                <span className="expertise-item" key={`${group}-${label}`}>
                  <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <ul className="sr-only">
        {expertise.map(({ label }) => (
          <li key={label}>{label}</li>
        ))}
      </ul>
    </section>
  );
}
