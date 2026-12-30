# Aridzone Website Assessment
## Extended 15-page PDF content

**Assessment task:** Aridzone website review and frontend experience overview  
**Prepared by:** Om Rana  
**Date:** 30 December 2026

> **PDF layout note:** This expanded report is organized into 15 suggested pages. Replace each `<!-- PAGE BREAK -->` marker with a page break when laying out the final PDF. Actual pagination depends on page size, font, margins and design.

<!-- PAGE BREAK -->

# Page 01 — Cover

## Aridzone Website Assessment
### A detailed review of the digital experience, frontend technology and visitor journey

**Prepared by Om Rana**  
**Assessment task — Aridzone Website**  
**30 December 2026**

### Purpose of this document

This report describes the current Aridzone website experience and its implementation at a practical, visitor-focused level. It reviews the site’s technology, navigation, visual language, homepage structure, services, industries, experience examples, team presentation, insights, enquiry forms, calls to action and performance considerations.

The report is intended to provide a clear content foundation for a polished PDF presentation. It distinguishes existing functionality from proposed next steps so that readers can understand what is already in place and what could be improved in a future phase. It does not claim that suggested enhancements have already been implemented, and it does not replace a technical audit based on production analytics or user testing.

### Assessment perspective

The website is considered as both a communication platform and a business-development journey. A prospective visitor should be able to understand what Aridzone does, identify the service or expertise relevant to their organisation, gain confidence in the people and experience behind the work, and find a clear next action. Visual polish is valuable when it supports that journey rather than distracting from it.

This document is written for a mixed audience of business stakeholders, designers and developers. Business readers can use it to understand how the site communicates its offer. Design readers can use it to evaluate hierarchy, spacing, motion and calls to action. Development readers can use it as a map of the current technology and interactive components. Recommendations are written as future opportunities so the report does not confuse planned work with work already completed.

<!-- PAGE BREAK -->

# Page 02 — Executive overview

The Aridzone website positions the organisation as a practical sustainability and ESG advisory partner. The homepage is organized to move visitors from an initial introduction to deeper information about services, industries, selected assignments, the team and sustainability insights. It finishes with routes into a consultation or a free ESG report review.

The site combines a blue-and-green visual identity with photography, icons, responsive layouts, motion and repeated calls to action. Interactive features include a sticky navigation bar, desktop dropdown behavior, a mobile menu, a headline that rotates through prepared phrases, a service explorer, linked industry navigation, assignment and team carousels, team-category filters and animated marquees. Dedicated consultation and free-review forms provide more specific conversion paths.

The team section is not a plain, ungrouped directory. It separates a featured CEO profile from a directory of 10 people across four professional categories. The directory uses category filters and a horizontally scrollable carousel with controls. This structure lets a visitor discover relevant capabilities while keeping the page organized.

The assessment identifies several strengths:

- A broad sustainability proposition is translated into named service families and capabilities.
- Sector groupings provide context for different organisational needs.
- Anonymised assignments show examples while respecting confidentiality.
- The team section presents professional backgrounds and areas of expertise.
- CTAs offer different levels of commitment, from exploring to requesting a review or consultation.
- Mobile layouts and reduced-motion considerations are part of the current implementation.

The next phase should focus on validating content, measuring performance, improving accessibility through practical testing, maintaining consistent spacing and making each action easy to understand. Any additional service, team or client information should be confirmed before publication.

The overall journey has a sensible progression: first establish relevance, then provide proof, and finally make it easy to contact the organization. The quality of that journey depends on consistency. A service description, an assignment example and a CTA should use compatible language so visitors can connect the need they recognize with the expertise they are being offered. A strong assessment should therefore consider content and interface together rather than treating visual design as separate from business messaging.

<!-- PAGE BREAK -->

# Page 03 — Technology and architecture

The project uses a modern React-based frontend with a clear separation between route-level pages, reusable components, data modules and styling. This structure supports incremental updates to content and interface elements without putting every feature in a single large file.

### Technology in use

- **Next.js 16.5.3:** App Router framework for pages, layouts, metadata and production rendering.
- **React 19.3.1:** Component-based interface and interactive behavior.
- **TypeScript 5:** Typed components and data structures that help identify mismatches during development.
- **Tailwind CSS 4.3.3:** Installed utility-first CSS framework.
- **Custom CSS:** Brand-specific styling, responsive breakpoints, visual effects, layout rules and interaction states.
- **lucide-react:** Icon library used for consistent, lightweight interface symbols.
- **Next Image:** Framework image component used for responsive image delivery and optimization.
- **ESLint:** Static code-quality checks available through the project scripts.

The homepage is assembled from distinct sections rather than one monolithic page component. Service, team, industry and insight content is also supported by data modules. This makes it easier to update structured information and maintain consistent UI patterns.

### Why the stack fits the site

A content-rich consultancy website needs both strong presentation and predictable structure. React components support repeated cards and page sections; TypeScript supports reliable content shapes; Next.js provides routing and metadata; and CSS provides control over the visual identity. The current approach is suitable for the site’s combination of static information and selected interactive features.

### Implementation note

Tailwind CSS is installed, while much of the site’s detailed presentation is expressed through custom CSS. That is a valid combination. Future work should follow existing conventions, avoid introducing duplicate styling systems for the same component, and keep global styles understandable as the website grows.

The existing component-based structure can make future content changes more manageable. A service family can be maintained as structured data, while the component controls its presentation; this reduces the chance that each service is styled or formatted differently. The same principle applies to category-driven team content and repeated insight cards. When a new feature is proposed, the team should first identify whether it belongs in shared data, a reusable component, route-level content or a global style. That decision helps keep the project predictable as the site expands.

For maintainability, dependencies should remain purposeful, build and lint checks should be run after meaningful changes, and responsive states should be reviewed in the browser rather than inferred only from desktop screenshots. Performance claims should be based on measured production behavior, not solely on framework capabilities or source file size.

<!-- PAGE BREAK -->

# Page 04 — Brand, visual system and responsive design

Aridzone’s visual system uses deep and bright blues, green accents, white surfaces and pale neutral backgrounds. The palette supports a professional advisory identity while giving the design enough contrast to distinguish headings, buttons, labels and supporting information. Icons reinforce subject matter and help visitors scan content blocks more quickly.

### Visual principles present in the interface

- Clear section headings establish a hierarchy from page-level messaging to cards and form fields.
- Service and industry content uses structured grids and cards rather than long unbroken text.
- Numbering and short labels help visitors understand lists and categories.
- Icons add visual recognition to expertise areas, challenges, actions and contact details.
- Buttons use action-oriented wording to signal what will happen next.
- Images are used to add context and visual interest to the content.

### Responsive behavior

The CSS includes desktop, medium and mobile breakpoints. Large multi-column sections adapt to narrower layouts; service details become inline mobile panels; card carousels adjust their visible width; and navigation switches to a compact expandable menu on smaller screens. The contact forms also move to a single-column layout on mobile.

### Spacing and readability

A polished responsive experience depends on consistent spacing, comfortable line lengths, legible type and sufficient touch targets. The current design already uses flexible widths and responsive typography in multiple areas. Ongoing reviews should check that section padding, card gaps and text density feel balanced at common viewport widths, especially where labels or long capability names wrap.

### Design direction

Maintain a consistent rhythm between sections without making every section look identical. Use color, iconography and motion to support meaning. On smaller screens, prioritize legibility and easy activation over fitting more content above the fold.

Visual balance is more than matching left and right margins. It also includes alignment between headings and supporting copy, consistent card padding, predictable distances between an eyebrow label and its heading, and balanced whitespace around CTA groups. A reusable spacing scale can help maintain this rhythm. For example, a small set of spacing values can be applied across section padding, card gaps and form controls instead of introducing a unique value for every element.

Icons should reinforce a label rather than replace it. The icon style, stroke weight and size should remain consistent, and decorative symbols should be hidden from assistive technology where they add no meaning. Photos and logos should be cropped carefully so they support the content and do not overwhelm the text. These choices help the site feel professional while keeping information easy to scan.

<!-- PAGE BREAK -->

# Page 05 — Navigation and site orientation

The navbar provides a persistent point of orientation as visitors explore the site. Its sticky behavior keeps key destinations available during scrolling. On desktop, navigation includes grouped dropdown behavior with hover and focus states; on mobile, it changes to a compact expandable menu.

### Navigation responsibilities

- Make the main areas of the site easy to discover.
- Keep the Aridzone identity visible.
- Provide routes to services and other homepage sections.
- Offer a direct path to consultation.
- Adapt interaction to pointer, keyboard and touch environments.

The desktop dropdown treatment uses visual feedback to communicate that a group can be opened. The mobile menu uses a different pattern appropriate for touch-sized layouts. Focus-visible styling helps keyboard users identify the active control rather than relying solely on hover.

### Improving navigation over time

The menu should remain concise. If additional destinations are added, group them by visitor intent rather than simply adding more links. Labels should be clear without requiring knowledge of internal company terminology. A dropdown should be easy to enter, remain open while the pointer moves into it, and support keyboard focus predictably.

Navigation should also preserve a visitor’s sense of place. Section links should lead to the intended content, deep links should select the relevant service when appropriate, and returning to the top should be straightforward. On mobile, menu items need comfortable touch areas and the menu should not obscure the page in a way that leaves visitors unsure how to close it. A useful QA pass tests the header on narrow screens, at increased text zoom, with keyboard focus and with touch input.

### Important distinction: rotating headline vs. typewriter

The homepage hero headline changes between prepared message variants using a fade transition. This is a rotating headline, not a character-by-character typewriter animation. If a typewriter effect is requested for a later version, it should be implemented as a deliberate enhancement and tested for readability, screen-reader clarity, reduced-motion settings and layout stability. The existing rotating copy may be preferable when the goal is to communicate full messages quickly without delaying comprehension.

<!-- PAGE BREAK -->

# Page 06 — Hero and initial visitor action

The hero is the first major storytelling and conversion area. It introduces Aridzone’s sustainability advisory positioning, describes the business value of strategy, reporting and data, and gives visitors two initial routes: request a consultation or explore the expertise in more detail.

### Current hero elements

- A large headline with rotating prepared phrases.
- Supporting copy about ESG reporting, governance, climate risk, carbon and sustainability data.
- Focus-area icon chips for ESG Strategy, Climate Risk and Sustainability Reporting.
- Primary CTA: **Request a consultation**.
- Secondary CTA: **Explore our expertise**.
- A supporting evidence message: **Evidence That Drives Better Decisions**.
- A decorative background video on eligible desktop experiences.

The animated headline can add energy, but the complete value proposition should remain understandable even if a visitor sees only one phrase. The CTA hierarchy is useful: one button supports immediate contact, while the other supports visitors who want more information first.

### Performance and motion behavior

The background video is decorative rather than essential to understanding the page. It is allowed to load on mobile and desktop, but is not loaded when reduced motion is requested or when the browser reports a data-saving preference. That keeps the visual experience available on phones while limiting avoidable media use for visitors who may have constrained bandwidth or motion preferences.

### Future improvements

Test the hero on real mobile devices and slower connections. Consider a lightweight poster or a more efficiently encoded video if the moving background remains important. Confirm that foreground text contrast is strong over every video frame and that the headline transition does not cause content to shift unexpectedly.

The hero should answer three questions quickly: what does Aridzone help with, what is distinctive about its approach, and what can a visitor do next? Supporting copy should complement rather than repeat the animated headline. If the headline rotates, the essential proposition should remain understandable when motion is disabled or when a visitor reads only the first phrase. The CTA should use a clear verb, be visually distinct from the secondary link and remain visible without requiring the visitor to scroll.

The icon row is useful as a quick summary, but it should not become a substitute for the more detailed service descriptions below. Its topics should remain aligned with the services and expertise labels so the site does not appear to use different names for the same capabilities. The background treatment should never reduce text contrast or compete with the action buttons.

<!-- PAGE BREAK -->

# Page 07 — Expertise and buyer challenges

Immediately after the hero, the expertise marquee reinforces the subjects Aridzone works across. It includes Sustainability Strategy, ESG Reporting, Governance, Climate Risk, Carbon and ESG Data. This compact strip gives visitors a fast summary before they move into the buyer-challenge section.

The marquee is decorative and has reduced-motion handling. For visitors who prefer reduced animation, motion should not be required to discover the topics. The labels should remain clear and sufficiently spaced, and the strip should not compete with the hero’s main action.

### Buyer challenges section

The buyer-challenge section introduces the context behind the services. Its core message is that expectations are rising and strategy, reporting and trusted data need to keep pace. Visual cards present individual challenge topics with icons and descriptions, while a CTA — **Explore how we help** — leads visitors into the services section.

### Why this sequence works

A visitor often arrives with a business question rather than a precise service name. The challenge section helps them recognize a situation before asking them to select a solution. This creates a more natural path:

1. Understand Aridzone’s broad role.
2. Recognize a relevant business or ESG challenge.
3. Explore the service family that may address it.
4. Choose an appropriate next step.

### Content and interaction recommendations

Keep challenge titles specific and descriptions practical. Each card should explain the issue in language a business visitor understands. Avoid duplicating the exact same wording across the challenge, service and CTA sections; instead, connect them with consistent terminology and progressively more detailed information. Ensure the CTA is visible and keyboard-accessible on all screen sizes.

This section can be evaluated by asking whether a first-time visitor recognizes their situation within a few seconds. Card titles should be short enough to scan, while descriptions should explain why the issue matters. Icons can make cards easier to distinguish, but clear writing remains the primary source of meaning. If the number of challenge cards grows, keep the grid balanced and consider whether a visitor can compare the cards without excessive scrolling on mobile.

The transition from challenges into services is an important content handoff. A CTA such as “Explore how we help” should lead to the relevant solution area rather than to an unrelated page. If the service explorer supports a deep link to a particular service, this relationship can be strengthened by linking a challenge to the most relevant service family, provided that mapping is accurate and approved.

<!-- PAGE BREAK -->

# Page 08 — Services: advisory, reporting and climate

The service explorer presents five service families with selectable details. The first three cover advisory, reporting and climate work.

### 01 — Sustainability Advisory

The service family contains 11 capabilities: ESG and sustainability strategy; materiality assessments; ESG policies and governance; stakeholder engagement; ESG gap assessments; sustainable procurement; social impact assessments; ESG roadmaps and KPIs; UN Global Compact support; assurance readiness; and ESG ratings/index readiness or rating agency support. Its description emphasizes support for ESG requirements across tenders, sector programmes, property portfolios and IPO preparation, including gap reviews, evidence organization and disclosure support.

### 02 — Reporting & Communications

Seven capabilities cover ESG data collection and validation; sustainability, integrated and CSR reports; alignment to frameworks; ESG copywriting and content development; report design and infographics; Arabic translation/localisation; and proofreading/editing. The family description reflects support for education groups, customer ESG questionnaires and reporting needs in oil and gas operations.

### 03 — Climate & Decarbonisation

Six capabilities cover climate risk and opportunity assessments; Scope 1, 2 and 3 GHG inventories; carbon footprinting; decarbonisation strategies and roadmaps; net-zero and SBTi readiness; and IFRS S2/TCFD support. The family description references climate disclosures, aviation emissions and product emissions relevant to EU CBAM.

### Visitor value

A selectable family list keeps the overview scannable while exposing a detailed description and capability list after selection. The mobile layout places details inline with the selected service and displays a chevron to communicate the expandable state. Selection should remain predictable and explicit; the service should not change merely because a pointer passes over an item or because focus shifts.

The capability counts provide a useful orientation, but they should not be read as a measure of quality or depth. The actual list should be the source of truth for the service scope. Long capability names need special attention on narrow screens: they should wrap cleanly, retain readable spacing and avoid pushing icons or counts beyond the container. Every option should have a clear active state, and the active detail panel should stay connected to its selector for assistive technology.

<!-- PAGE BREAK -->

# Page 09 — Services: academy, digital and conversion

### 04 — Aridzone Academy

The Academy lists six learning capabilities: corporate ESG training; board and leadership programmes; ESG reporting and standards training; youth and school sustainability programmes; train-the-trainer programmes; and sustainability awareness and capacity building. The description focuses on building practical sustainability knowledge and confidence for teams, leaders, boards and young people.

### 05 — Digital & ESG Performance

This family currently lists one capability: ESG data management and digital solutions, marked as coming soon. The description positions it as a digital approach to ESG data management and performance. Because the capability is explicitly future-facing, the page should avoid implying that a fully available software product can already be purchased unless that status changes.

### Service explorer interactions

- Visitors select a service family from a numbered list.
- The selected family’s image, description and capabilities are revealed.
- Service counts help visitors compare the breadth of each family.
- On mobile, a chevron signals the expanded/collapsed state.
- The family selection can be reflected in the page URL hash for deep links.

### Conversion after service discovery

The section’s CTA — **Discuss Your Requirements** — appears after the details. This is a useful point to ask for action because visitors have just seen what the team provides. The button should remain visually prominent without overpowering the service information. Its label is specific enough to suggest a practical conversation rather than a generic form submission.

### Future content opportunities

If more service detail is added, prioritize verified descriptions, client-relevant outcomes and clear boundaries. Additional capabilities should be approved before publication and should not inflate the list with repeated or overlapping labels. Concise descriptions and scannable lists are particularly important on small screens.

One way to expand service content responsibly is to answer the questions a visitor is likely to have: what does the service include, which organizations may need it, what information might be needed to start, and what is outside the stated scope? These details can be expressed in a short overview and optional deeper content rather than adding dense paragraphs to every card. Any examples, deliverables or timeframes should be confirmed by the service owner before they are presented as standard commitments.

<!-- PAGE BREAK -->

# Page 10 — Industries and sector relevance

The industry section explains that sustainability challenges vary by sector and that Aridzone combines sector awareness with sustainability expertise. It presents four main groups:

- **Financial Services:** Banking, Insurance and Investment.
- **Energy & Industry:** Energy, Manufacturing, Infrastructure and Construction.
- **Public & Social Sectors:** Government, Healthcare and Education.
- **Consumer & Emerging Sectors:** Retail, Hospitality, Food and Technology.

An industry index links visitors to corresponding sector cards. Each card reinforces the idea of sector-aware sustainability support. The section closes with a statement that work is shaped around each organisation’s priorities, sector and reporting context.

### Why industry grouping matters

Sector organization helps a prospective client find context without needing to read every service description first. It also signals that the company’s advice is intended to account for different operating environments, stakeholders and reporting circumstances. The most useful presentation is specific without suggesting that every organization in a sector faces the same priorities.

### UX and content recommendations

- Keep industry group names consistent between the index and the detailed cards.
- Use readable sub-sector labels and avoid overly dense text at mobile widths.
- Make index links identifiable as links and provide clear focus states.
- Use supporting imagery that is relevant, licensed and optimized.
- Explain the relationship between sector context and service capabilities where possible.

The section’s role is not only to list markets; it should help visitors understand why the advisory approach may be relevant to their organization. A clear CTA nearby can then connect sector relevance to a conversation without interrupting exploration.

The industry groupings should make sense to both regional and international visitors. Explain abbreviations where needed and avoid assuming that every organization in a category has identical reporting obligations. If the site later adds dedicated industry pages, each should offer genuinely useful context rather than simply repeating a shared service list under a different title. Sector-specific insight, relevant challenges and carefully approved examples can make a deeper page worthwhile.

Images in this section should support the identity of each industry without relying on stereotyped or misleading visuals. The card should remain understandable if an image fails to load, and text should retain sufficient contrast over any overlay. The order of the industry index and cards should remain consistent so visitors can move from a summary to a detail without confusion.

<!-- PAGE BREAK -->

# Page 11 — Experience and trusted organizations

### Anonymised assignments

The experience section presents seven selected assignments from different sectors. Examples cover financial services, education, infrastructure and transport, healthcare and pharmaceuticals, insurance, investment, and industrial/manufacturing. Each example describes a challenge, Aridzone’s role and relevant capabilities while protecting client identities.

The assignments carousel lets visitors explore cases without turning the entire page into a long static list. The prompt **Discuss a similar challenge** creates a bridge from an example to a relevant conversation. Each case should remain clear about the nature of the work performed and avoid implying an outcome that has not been verified.

### Trusted organizations

A partner-logo marquee presents names including ADNOC, Future Pipe Industries, Amlak, Julphar, Salama, Taaleem and Emperor. Supporting copy emphasizes partnerships, long-term collaboration and decision-ready sustainability expertise. A confidentiality statement reinforces that client identities and confidential work remain protected.

### Trust and content governance

Logos and references can create credibility, but only when their use is accurate and authorized. Before publishing or retaining any organization’s name or logo, confirm permission, brand guidelines and the exact relationship being represented. Do not imply endorsement or a specific engagement if that is not approved.

### Presentation recommendations

- Preserve readability when marquees move or logos vary in size.
- Pause or reduce motion where appropriate and maintain a usable static experience.
- Use accessible text alternatives for meaningful logos.
- Keep assignment details anonymised when confidentiality requires it.
- Review every case study for factual accuracy, client permissions and appropriate claims.

Together, examples and partnerships support confidence by showing breadth while respecting privacy and professional responsibility.

An assignment example works best when it has a consistent structure: a concise context, a clearly stated challenge, the role performed and the capabilities involved. This makes examples easier to compare and reduces the temptation to rely on vague claims. Where a result cannot be published, the report can still explain the type of work and the practical contribution without inventing performance outcomes. A direct discussion CTA should invite a similar conversation but should not imply that every project will have the same scope or result.

Marquee motion should remain secondary to the information itself. Provide pauses or reduced-motion behavior where available, and make sure a visitor can still understand the organizations represented without needing to follow moving content. Logo sizing and whitespace should be handled consistently so one large or visually dark logo does not dominate the sequence.

<!-- PAGE BREAK -->

# Page 12 — Team, leadership and specialist categories

The team section introduces the people behind Aridzone’s work and organizes profiles by professional focus. A featured leadership profile presents Hanan Chaaibi as CEO & Senior Sustainability Manager. The profile describes oversight across advisory work and includes a leadership principle that sustainability creates value when it becomes part of operations, decisions and long-term planning.

The separate directory includes **10 people across four categories**. With the featured CEO profile, the page presents **11 profiles in total**:

1. **Strategic Leadership & Advisory — 3 people.** Strategic, legal, government-relations and corporate-services capabilities.
2. **Sustainability & ESG Consulting — 3 people.** ESG partnerships, sustainability consulting, strategy, reporting and environmental-baseline expertise.
3. **ESG Analysis & Research — 2 people.** ESG data, materiality, disclosures, research, risk assessment, benchmarking and reporting.
4. **Digital & Creative — 2 people.** Digital solutions, integrations, IT support, editorial design, data visualization and creative storytelling.

### Directory interaction

The directory uses category filters and a horizontally scrollable carousel with previous/next controls. Responsive card sizing allows the presentation to adapt to screen width. Profile cards can include a person’s title, biography, skill tags and LinkedIn destination where provided.

### Why categories improve the experience

A categorized team section helps visitors navigate to relevant expertise instead of scanning a flat list of names. The carousel preserves a focused layout, while category controls expose the breadth of the organization. The featured leader remains distinct from the directory so that leadership context is visible without confusing the directory count.

### Future improvements

Keep category counts synchronized with actual profile data. Review biographies, role titles, skills and links with each person. Maintain keyboard-accessible controls and clear focus indicators, and ensure the carousel does not hide essential information on mobile.

The profiles should communicate complementary strengths rather than repeat a generic biography template. A useful profile answers who the person is, what experience they bring and how that experience contributes to client work. Skill labels should be concise and consistent, and LinkedIn links should have descriptive accessible names. If a team member has no public profile link, the card should still feel complete and should not display a nonfunctional placeholder.

Category filters should have a visible selected state and should expose their state to assistive technology. Carousel buttons should indicate direction, respect disabled states when no further movement is possible, and not trap keyboard focus. On touch screens, the carousel should support natural swiping while retaining obvious controls for visitors who prefer buttons. The featured leadership profile and the 10-person directory should be counted and described separately to avoid confusion.

<!-- PAGE BREAK -->
# Page 13 — Insights, free review and enquiry forms

### Insights

The insights section shares commentary and practical guidance on standards, sustainability strategy, regulation and reporting. The featured article is **The Beginner’s Guide to IFRS S1 and S2 Standards for Middle East Firms**. Additional topics include strategy integration, GCC regulatory compliance and sustainability reporting. Cards provide publication details such as category, date, reading time, title and author where available.

The section supports the website’s authority and gives visitors useful material before they make contact. Article dates, standards references and regulatory summaries should be reviewed regularly because reporting requirements and guidance can change.

### Free ESG report review

The homepage offers a free, confidential review as a focused first step. It promises practical feedback, opportunities to strengthen a published ESG report and suggestions for a future reporting cycle. The scope notice is important: the initial review is not a full compliance assessment, data verification or assurance.

The review form requests name, work email, company, a report link and an optional focus area. It also includes optional consent for occasional ESG insights and updates. The form prepares an email draft in the visitor’s email app and does not upload the report.

### Consultation form

The consultation form lets visitors choose between requesting a consultation and sending a requirement. It collects contact and company details, country/region, service required and optional project context such as reporting framework, timeline, referral source and a brief description. Required fields are marked and optional fields are labeled.

Both forms communicate what happens next and discourage the inclusion of confidential or sensitive information. This transparency helps visitors make an informed decision before submitting a request.

Forms are part of the service experience, not merely a technical endpoint. Labels should remain visible when a field is filled, required status should be clear, and native validation should be understandable. Select menus should use meaningful options and include a clear initial prompt. On mobile, fields should be large enough to tap and should request appropriate autocomplete behavior. The submit button should describe the action and should not suggest that a request has been sent to a server when it actually opens a mail application.

Because the current forms use an email-draft flow, successful completion depends on the visitor having a configured email app and choosing to send the draft. The interface should state this before submission, which the current explanatory copy does. If a server-backed form is considered later, privacy, security, spam prevention, retention and confirmation behavior should be designed explicitly rather than added as an afterthought.

<!-- PAGE BREAK -->

# Page 14 — Calls to action, accessibility and visitor confidence

The website uses multiple CTAs to match visitor readiness. A visitor who is still learning can explore expertise or services; someone with a specific need can discuss requirements; and someone with a published report can request a free review. This is more helpful than repeating the same generic contact button in every section.

### CTA map

- **Request a consultation:** Direct route to discuss organizational needs.
- **Explore our expertise:** Lower-commitment route from the hero.
- **Explore how we help:** Connects challenges to services.
- **Discuss Your Requirements:** Follow-up after service exploration.
- **Discuss a similar challenge:** Follow-up to an anonymised assignment.
- **Request a Free Review:** Focused route for a published ESG report.
- **Let’s Discuss:** Closing action in the footer.

### CTA quality principles

Use action verbs and a label that describes the next step. Keep strong contrast and adequate button size. Place the most relevant CTA close to the content that motivates it. Avoid placing multiple equally prominent actions together if that makes the visitor choose without enough context.

### Accessibility and interaction

The interface includes semantic headings and controls, focus-visible styling, responsive navigation and reduced-motion considerations. Continued testing should include keyboard-only navigation, screen-reader checks for carousel controls, touch use on phones, zoomed text, contrast, and clear form error feedback. Visual state should not be communicated by color alone; selected tabs and expanded service panels should be programmatically and visually understandable.

### Visitor confidence

Privacy notes, anonymised assignments, clear service descriptions and explicit review scope all contribute to trust. Keep these details easy to find and consistent across homepage cards, dedicated pages and footer content.

Accessible behavior is also a confidence signal. A person should be able to understand what is selected, where a link leads and what a form requires, whether they use a mouse, keyboard, touch screen or assistive technology. Consistency between visible labels and screen-reader labels matters. Motion should not be the only indication that a headline changed, and important content should not disappear for visitors who disable animation.

Operational credibility depends on maintaining the content after launch. Review report dates, article references, service availability, team roles, office details and client references on a schedule. A website can look polished and still undermine trust if information is outdated or a CTA leads to an unexpected flow. A simple ownership and review process is therefore part of the user experience strategy.

<!-- PAGE BREAK -->

# Page 15 — Performance, recommendations and conclusion

### Current performance measures

The site uses Next Image for imagery and configures supported remote image paths in Next.js. The large decorative hero video is available on small and large screens, and is omitted for data-saver connections or when reduced motion is preferred. The unused Geist Mono font setup was removed, and the below-the-fold service image no longer receives priority loading. The production build and TypeScript checks completed successfully after those updates.

These are implementation improvements, not a substitute for measured production performance. Image transfer size, Core Web Vitals and bundle behavior should be measured on the deployed site and on representative mobile devices before making broader claims.

### Recommended next phase

1. Confirm all service descriptions, team profiles, dates, logos and client references with the appropriate owners.
2. Measure page load and image/video transfers on slower connections and mid-range phones.
3. Review hero video encoding and consider a lightweight poster or smaller optimized video where quality allows.
4. Audit image source dimensions and formats while checking the actual optimized files delivered to visitors.
5. Test navigation, forms, service panels and carousels with mouse, touch and keyboard.
6. Review visual spacing, mobile text wrapping, CTA clarity and section rhythm using real feedback.
7. Consider further separation of static content from client-side interactions where measurements show a meaningful benefit.
8. Re-test accessibility, responsiveness, production build and form behavior after releases.

### Suggested success measures

- Visitors can identify the core offer and a relevant CTA without navigating multiple unrelated sections.
- Mobile visitors can open and close navigation, select a service and use the team carousel without accidental changes.
- Form visitors understand which fields are required and what happens after they submit.
- Image and video transfers are measured on both desktop and mobile, and non-essential media does not delay the primary content.
- Keyboard focus remains visible and follows a logical order through navigation, filters, cards and forms.
- Content owners can verify service descriptions, team profiles and organization references before publication.

These are practical evaluation criteria, not claims that a particular conversion or performance result has already been achieved. Baseline measurements should be recorded before changes and compared after release. A small controlled improvement that is measured is more useful than a broad redesign with no evidence of impact.

### Final assessment

Aridzone’s website brings together sustainability services, sector context, selected experience, team expertise and educational content in a responsive visitor journey. Its interactive navigation, selectable service details, anonymised assignment carousel, categorized team directory and targeted CTAs help visitors move from understanding a challenge toward an appropriate next step.

The strongest future improvements will be those that preserve this clarity while increasing performance, accuracy and usability: use verified content, maintain balanced margins and readable type, keep motion purposeful, ensure mobile interactions remain predictable and measure the impact of technical changes. With that ongoing attention, the site can continue to communicate credible sustainability expertise and make it straightforward for visitors to begin a useful conversation.

**Prepared by Om Rana**  
**Assessment task — Aridzone Website**
