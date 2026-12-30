# Aridzone Website Assessment

## A professional, responsive sustainability advisory experience

**Assessment task:** Aridzone website review and frontend experience overview  
**Prepared by:** Om Rana  
**Date:** 30 December 2026

---

## Executive summary

The Aridzone website presents the organisation as a practical sustainability and ESG advisory partner. Its homepage leads visitors through the company’s expertise, services, industries, selected assignments, team, insights and a free ESG report review. The design combines a clear blue-and-green visual identity with icons, imagery, motion, responsive layouts and several conversion-focused calls to action.

The site is built with Next.js, React, TypeScript, Tailwind CSS and custom CSS. Interactive experiences include a professional navigation menu with dropdown behavior, a rotating hero headline, service selection, industry links, assignment and team carousels, category filters, animated expertise and partner-logo marquees, and dedicated consultation and free-review forms. The team directory is already divided into four professional categories and uses a responsive carousel rather than a plain static list.

The main opportunity for future development is to keep improving clarity and performance together: make every action easy to understand, preserve consistent spacing and visual hierarchy across screen sizes, and continue reducing unnecessary media downloads without weakening the visual experience.

## 1. Technology and implementation

- **Next.js 16.5.3:** React framework using the App Router for pages, layouts, metadata and production builds.
- **React 19.3.1:** Component-based rendering and interactive interface behavior.
- **TypeScript 5:** Typed application code and data models.
- **Tailwind CSS 4.3.3:** Installed utility-first CSS framework.
- **Custom CSS:** Detailed visual styling, responsive breakpoints, animation, hover/focus states, carousel presentation and brand-specific layouts.
- **lucide-react:** Consistent outline icons used throughout the interface.
- **Next Image:** Image components provide responsive sizing and framework-managed image delivery; remote image paths are configured in Next.js.
- **ESLint:** Code-quality checks are available through the project scripts.

## 2. Header and navigation

The navbar is designed as a professional site-wide orientation and action area. It connects visitors to the main sections and consultation path while keeping the Aridzone identity visible.

- Sticky header behavior keeps navigation accessible as visitors scroll.
- Desktop navigation includes hover/focus dropdown behavior for grouped destinations such as services.
- Mobile navigation switches to a compact expandable menu.
- Navigation links connect to homepage sections and dedicated contact/review pages.
- A prominent consultation action helps visitors move from exploration to a conversation.
- Keyboard focus styling supports navigation without a mouse.

**Assessment:** The dropdown hover behavior and mobile menu are implemented. If adding a true character-by-character typewriter animation is desired, it should be treated as a separate enhancement: the current hero headline rotates between prepared phrases with a fade transition; it is not a literal typewriter effect.

## 3. Homepage sections and visitor journey

### 3.1 Hero — immediate context and primary action

The hero introduces Aridzone’s sustainability advisory positioning and uses a rotating headline to communicate the connection between credible strategy, reporting, data and business decisions.

- Large headline with changing message variants.
- Supporting description that explains the organisation’s work in ESG reporting, governance, climate risk, carbon and sustainability data.
- Focus-area icon row: ESG Strategy, Climate Risk and Sustainability Reporting.
- Primary CTA: **Request a consultation**.
- Secondary CTA: **Explore our expertise**.
- Evidence-led supporting message: “Evidence That Drives Better Decisions.”
- Decorative background video is conditionally loaded: it is omitted on small screens, when reduced motion is requested, and on data-saver connections.

**Visitor outcome:** Understand the offer quickly and choose either a direct conversation or a path to explore services.

### 3.2 Expertise marquee — concise service signals

A horizontal expertise strip reinforces key subjects directly after the hero.

- Sustainability Strategy
- ESG Reporting
- Governance
- Climate Risk
- Carbon
- ESG Data

Together, the hero and marquee cover the requested expertise themes: Sustainability Strategy, ESG Reporting, Governance, Climate Risk, Carbon and ESG Data.

The moving presentation is decorative and has reduced-motion handling so that visitors who prefer less animation are not forced to view continuous motion.

### 3.3 Buyer challenges — connect needs to services

The challenge section frames the business context before presenting service details.

- Heading: **Navigating Today’s Most Important ESG Challenges**.
- Explains that expectations are rising and strategy, reporting and trusted data need to keep pace.
- Uses visual cards with icons to present individual challenge topics.
- CTA: **Explore how we help**, linking visitors to the services area.

**Visitor outcome:** Recognize a relevant problem and continue to a solution rather than encountering a list of services without context.

### 3.4 Services — five connected families

The service explorer presents five service families with selectable details and capability lists.

1. **Sustainability Advisory** — 11 capabilities, including ESG strategy, materiality, governance, stakeholder engagement, gap assessments, procurement, social impact, roadmaps, UN Global Compact support, assurance readiness and ratings/index support.
2. **Reporting & Communications** — 7 capabilities, including data collection, sustainability/CSR reporting, framework alignment, content, design, Arabic localisation, proofreading and editing.
3. **Climate & Decarbonisation** — 6 capabilities, including climate risk, GHG inventories, carbon footprints, decarbonisation roadmaps, net-zero/SBTi readiness and IFRS S2/TCFD support.
4. **Aridzone Academy** — 6 capabilities, including corporate ESG training, board and leadership programmes, reporting standards, youth/school programmes, train-the-trainer and capacity building.
5. **Digital & ESG Performance** — 1 listed capability covering ESG data management and digital solutions, marked as coming soon.

- Selector buttons reveal the related service description and capabilities.
- Mobile layout uses expandable detail panels and a mobile-only chevron to communicate the open/closed state.
- The service section closes with a CTA: **Discuss Your Requirements**.

**Visitor outcome:** Compare service areas and understand the specific work available before contacting the team.

### 3.5 Industries — demonstrate sector awareness

The industry section explains that sustainability priorities differ by sector and presents four industry groupings.

- **Financial Services:** Banking, Insurance and Investment.
- **Energy & Industry:** Energy, Manufacturing, Infrastructure and Construction.
- **Public & Social Sectors:** Government, Healthcare and Education.
- **Consumer & Emerging Sectors:** Retail, Hospitality, Food and Technology.

The section pairs a short introductory statement with a linked industry index and sector cards. It emphasizes sector-aware sustainability support and notes that recommendations are shaped around the organisation’s priorities, sector and reporting context.

**Visitor outcome:** See that the advisory approach is informed by the visitor’s operating environment, not presented as one generic solution.

### 3.6 Experience — anonymised assignments

The experience section uses selected assignments to explain the kinds of challenges Aridzone supports while protecting client identities.

- 7 selected assignments are presented.
- Examples cover financial services, education, infrastructure and transport, healthcare and pharmaceuticals, insurance, investment, and industrial/manufacturing.
- Each assignment describes a challenge, Aridzone’s role and relevant capabilities.
- An interactive carousel lets visitors explore cases.
- CTA: **Discuss a similar challenge**.

**Visitor outcome:** Build confidence through relevant examples without disclosing confidential client identities or work.

### 3.7 Trusted organisations — partnership and credibility

A partner-logo marquee presents organisations associated with the company’s relationships and work.

- The section frames these relationships around trust and long-term collaboration.
- Supporting copy emphasizes credible, decision-ready sustainability expertise.
- A confidentiality note states that client identities and confidential work remain protected.

**Content governance:** Use partner names and logos only where publication is approved and usage rights are confirmed.

### 3.8 Team — expertise organized by category

The team section combines a leadership profile with a filterable, responsive people directory.

- Featured leadership profile: **Hanan Chaaibi, CEO & Senior Sustainability Manager**.
- The directory includes **10 people across 4 categories**; including the separate featured CEO profile, **11 profiles are shown**.
- Categories: **Strategic Leadership & Advisory (3)**, **Sustainability & ESG Consulting (3)**, **ESG Analysis & Research (2)** and **Digital & Creative (2)**.
- Category filters help visitors focus on the type of expertise they need.
- The people directory is a horizontally scrollable carousel with previous/next controls and responsive card sizing.
- Profile cards include roles, biographies, areas of expertise and LinkedIn links where provided.
- Leadership statement: sustainability creates real value when it becomes part of business operations, decisions and long-term planning.

**Visitor outcome:** Meet the people behind the work and find relevant expertise without facing an undifferentiated wall of profiles.

### 3.9 Insights — useful knowledge and authority

The insights section shares commentary and guidance around standards, strategy, regulation and reporting.

- Featured article: **The Beginner’s Guide to IFRS S1 and S2 Standards for Middle East Firms**.
- Other topics include ESG strategy integration, GCC regulatory compliance and sustainability reporting.
- Cards identify topic/category, publication date, reading time, title and author where available.

**Visitor outcome:** Explore practical information before deciding whether to contact Aridzone.

### 3.10 Free review — lower-friction conversion

The homepage promotes a free, confidential ESG report review as a focused first step.

- CTA: **Request a Free Review**.
- Benefits include confidential feedback, opportunities to strengthen the report and practical suggestions for the next reporting cycle.
- Reassurance: no obligation, practical guidance and confidential handling.
- The review form requests contact details, company name, report link and an optional review focus.
- The form opens the visitor’s email application with the request details; it does not upload the report.
- The scope note clarifies that the initial review is not a full compliance assessment, data verification or assurance.

**Visitor outcome:** Offer a specific, low-commitment way to start a conversation.

### 3.11 Footer — repeat the next step and provide useful destinations

The footer closes the page with another action and practical navigation.

- CTA: **Let’s Discuss**.
- Links to Services, Industries, Experience, Team, Insights and Free Review.
- Contact details include email, phone, registered office and LinkedIn.
- Includes a return-to-top link and the Aridzone brand statement.

## 4. Contact and form experience

The site provides dedicated consultation and free-review pages.

- Consultation form supports **Request a consultation** or **Send a requirement**.
- Fields cover personal and company details, country/region, service required, reporting framework, timeline, referral source and project description.
- Free-review form requests a report URL and optional review focus.
- Required fields are clearly marked; optional fields are identified.
- Privacy and confidentiality notices set expectations.
- Forms prepare an email draft rather than uploading information to the website.
- Form typography has been increased by 2px for readability.

## 5. Design, responsiveness and accessibility

- The visual system uses a consistent blue, green, white and neutral palette.
- Icons add visual cues to services, expertise, challenges and calls to action.
- Layouts adapt across desktop, tablet and mobile breakpoints.
- Card grids and carousels change visible card widths to suit available space.
- Focus-visible outlines and semantic buttons/links support keyboard use.
- Reduced-motion preferences are considered for major animations and hero video behavior.
- Headings, section labels and CTA placement create a scannable information hierarchy.

**Design direction:** Keep margins and spacing consistent across sections, preserve readable line lengths, maintain comfortable mobile tap targets and avoid adding motion that obscures content or delays a visitor’s decision.

## 6. Frontend performance and future opportunities

### Improvements already present

- Next Image is used for site imagery with responsive sizing in relevant components.
- Remote image optimization paths are configured in Next.js.
- The large decorative hero video is not loaded on small screens, for data-saver connections or for reduced-motion preferences.
- The unused Geist Mono font setup was removed.
- A below-the-fold service image no longer receives priority loading.
- Production build and TypeScript validation completed successfully after the performance updates.

### Recommended next steps

- Review hero video encoding and provide a lightweight poster or optimized version; test actual network transfer before/after.
- Audit large source images and convert/resize where quality permits, while checking the optimized files delivered by Next Image.
- Keep above-the-fold assets prioritized and defer non-critical imagery below the fold.
- Test on slower mobile networks and mid-range devices, not only desktop broadband.
- Measure Core Web Vitals and bundle/network behavior before making broad CSS or component changes.
- Continue separating static content from client-side interaction where it meaningfully reduces hydration work.
- Confirm that every animation respects reduced-motion preferences and that carousels remain usable with keyboard and touch.

## 7. Calls to action and conversion approach

The site uses multiple CTAs to match visitor readiness rather than relying on a single generic contact link.

- **Request a consultation** — for visitors ready to discuss organisational needs.
- **Discuss Your Requirements** — for a service-specific conversation.
- **Request a Free Review** — for visitors seeking practical feedback on a published ESG report.
- **Explore our expertise** and **Explore how we help** — for visitors who need more context first.
- **Discuss a similar challenge** — connects an assignment example to a relevant conversation.
- **Let’s Discuss** — repeats the next step at the end of the journey.

**CTA principle:** Use clear action verbs, keep button labels specific, preserve strong contrast, and place the next relevant action close to the information that motivates it. Avoid adding too many competing buttons in a single view.

## 8. Suggested next phase

1. Review the content and verify every service, team biography, date, logo and client relationship with its owner.
2. Agree on any additional service capabilities or team categories before expanding the page; publish only approved, accurate information.
3. Review mobile navigation, form completion and carousel behavior on common devices and keyboard-only navigation.
4. Measure image transfer, video cost, Core Web Vitals and client bundle size in a production build.
5. Refine spacing, icon consistency and CTA hierarchy using real user feedback and analytics.
6. Re-test build, accessibility, responsive behavior and form flows after each release.

## Closing statement

Aridzone’s website brings together sustainability advisory services, sector context, selected experience, team expertise and practical educational content in one responsive journey. Its interactive navigation, service explorer, category-filtered team carousel and targeted calls to action help visitors move from understanding a challenge to identifying a useful next step. Continued attention to performance, mobile usability, content accuracy, visual consistency and clear conversion paths can strengthen that experience while preserving the professional character of the brand.

---

**Prepared by Om Rana**  
**Assessment task — Aridzone Website**
