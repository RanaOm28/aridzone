import Image from "next/image";

const organizations = [
  {
    name: "ADNOC",
    src: "https://aridzonessustainability.com/brand/adnoc-secondary-brand-mark.png",
  },
  {
    name: "Future Pipe Industries",
    src: "https://aridzonessustainability.com/brand/fpi-logo-web.png",
  },
  {
    name: "Amlak",
    src: "https://aridzonessustainability.com/brand/amlak-english.svg",
  },
  {
    name: "Julphar",
    src: "https://aridzonessustainability.com/brand/julphar-logo.png",
  },
  {
    name: "Salama",
    src: "https://aridzonessustainability.com/brand/salama-primary-horizontal-logo.png",
  },
  {
    name: "Taaleem",
    src: "https://aridzonessustainability.com/brand/taaleem-logo.png",
  },
  {
    name: "Emperor",
    src: "https://aridzonessustainability.com/brand/emperor-logotype-black.svg",
  },
];

export default function TrustedOrganizations() {
  return (
    <section
      className="trusted-section"
      aria-labelledby="trusted-title"
    >
      <div className="trusted-container">
        <div className="trusted-heading">
          <p className="trusted-eyebrow">
            <i aria-hidden="true" />
            Partnerships built on trust
            <i aria-hidden="true" />
          </p>
          <h2 id="trusted-title">Building Partnerships With Leading Organisations</h2>
          <p>
            Supporting organisations across sectors with credible,
            decision-ready sustainability expertise.
          </p>
        </div>

        <div className="trusted-logo-viewport">
          <div className="trusted-logo-track" aria-hidden="true">
            {[0, 1].map((group) => (
              <div className="trusted-logo-group" key={group}>
                {organizations.map(({ name, src }) => (
                  <div className="trusted-logo" key={`${group}-${name}`}>
                    <Image
                      src={src}
                      alt=""
                      width={180}
                      height={90}
                      sizes="180px"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <ul className="sr-only">
          {organizations.map(({ name }) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <div className="trusted-footer">
          <span>Relationships shaped by long-term collaboration</span>
          <span>Client identities and confidential work remain protected</span>
        </div>
      </div>
    </section>
  );
}
