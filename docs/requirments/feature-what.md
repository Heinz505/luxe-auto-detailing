Feature Requirements — WHAT Page

Project: Luxe Auto Detailing
Project Type: SEO Developer Practical Assessment
Page: What Is Car Detailing?
HTML File: index.html (this page is the site's default page)
Primary Query: What is car detailing?
Search Intent: Informational
Priority: High — Above-the-fold experience
Revision: 2 — updated after reviewing the client's reference boards (see Section 12)

1. Project Objective

Develop a complete, responsive informational webpage explaining what car detailing is.

The page must satisfy the primary search intent immediately, establish a clear content hierarchy, and encourage visitors to explore the car detailing process.

The design should communicate a premium automotive detailing business while remaining informative rather than overly promotional.

Design principle (from the client's reference deck)

Answer the searcher first, then offer one clear next step.

The answer: the definition of car detailing, visible without scrolling.
The next step: the HOW page (how.html).
Primary objectives
Explain car detailing clearly and accurately.
Establish topical relevance through meaningful content hierarchy.
Provide a visually compelling above-the-fold experience.
Make the website feel like a complete, functioning business website.
Direct interested visitors to the HOW page.
2. Brand and Visual Identity

Brand: Luxe Auto Detailing

Visual direction

Premium automotive detailing.

The website should communicate:

Professionalism
Precision
Quality craftsmanship
Vehicle care and protection
Premium service
Visual characteristics
Clean, refined layouts.
Generous whitespace.
Strong typography.
High-quality automotive photography.
Restrained use of decorative elements.
Consistent spacing and alignment.

Avoid excessive gradients, unnecessary animations, and generic automotive templates.

Relationship to the client's reference boards

The reference boards use a navy and teal palette. This project must not copy that palette. Use an original colour system that suits premium automotive detailing (for example deep charcoal or near-black with one restrained accent colour). Layout structure and hierarchy may follow the references; the visual identity must be original.

3. Search Intent and Content Strategy
Primary search intent

Users searching "What is car detailing?" want to understand:

What car detailing means.
How it differs from an ordinary car wash.
What services it generally includes.
Why vehicle owners choose detailing.
Content approach

The definition must appear immediately within the hero section.

Supporting sections should expand on the subject without unnecessarily repeating the introduction.

Use natural language and concise paragraphs.

Do not force keywords into headings or paragraphs.

4. Page Architecture
Section 01 — Header / Navigation

Brand: Luxe Auto Detailing wordmark. It links to ./ and acts as the "home" link.

Desktop navigation:

What
How
Contact
Primary CTA: Get in Touch

Change from revision 1: the separate "Home" item is removed. This page is the home page, so a "Home" link and a "What" link would point to the same URL and create an unclear active state. The wordmark serves as the home link.

Mobile navigation:

Brand remains visible.
Hamburger menu.
Navigation expands when activated.
All desktop navigation destinations remain accessible.

Requirements:

Consistent header across WHAT and HOW pages.
Clear active-page indication (use aria-current="page" on the active link).
Functional navigation links.
Accessible mobile menu.
Appropriate keyboard interaction.
"Contact" and "Get in Touch" both point to #contact in the footer. Do not use mailto: or tel: links with invented values.
Section 02 — Hero (Above the Fold)

The hero follows this order of information:

Meta row
H1
Quick answer card (the definition)
Calls to action
Hero photograph with fact strip
Jump links

Meta row (above the H1):

Breadcrumb: Home / What Is Car Detailing? The current page is plain text with aria-current="page".
"Updated [DD/MM/YYYY]" — use a real date, marked up with <time datetime="...">.
"[X] min read" — calculate from the final page copy; do not guess.

H1: What Is Car Detailing?

Quick answer card

A card labelled "Quick answer" (the label is a <p>, not a heading) containing the definition:

Car detailing is a thorough cleaning and reconditioning process that improves a vehicle's appearance, both inside and out. It goes beyond a regular car wash by giving attention to smaller details and caring for different surfaces.

The definition is 36 words and must stay within 30 to 40 words. The subject comes first and the sentence answers the title query directly.

Calls to action

Primary CTA: How to Detail a Car → how.html
Secondary CTA: See What's Included → #includes (Section 03)

The primary CTA must be visually dominant. The secondary CTA is a lighter outline or text style.

Fact strip

Three short facts overlapping or attached to the hero photograph. Use only facts that the page itself supports. Do not add prices, durations, or results.

Label	Value
Covers	Inside and out
Main stages	3
Different from	A regular car wash

Jump links ("In this article")

A row of anchor links to the H2 sections:

What It Includes → #includes
Main Stages → #stages
Why It Matters → #importance
Learn the Process → #next

Visual direction:

Premium photograph of a professionally detailed vehicle.
Vehicle should be the primary visual subject.
Clean, refined photography.
Avoid imagery that looks like an ordinary car wash advertisement.

Desktop layout:

Two-column split hero.
Text content on the left.
Hero photograph on the right (4:3 or similar), fact strip overlapping its lower edge.
Balanced column proportions.
H1 must have strong visual prominence.
Jump links sit below the split hero.

Mobile layout:

Single-column composition.
Order: meta row, H1, quick answer card, CTAs, then hero image, then fact strip.
Fact strip becomes a compact stacked or horizontal layout.
Jump links scroll horizontally inside their own container so the page never scrolls sideways.
Maintain appropriate heading size and spacing.
Avoid excessive vertical padding.

Priority: Highest.

The page's primary purpose must be immediately understandable without scrolling.

Not included in the hero: author or reviewer blocks, credentials, sources-cited badges, or testimonials. The brief forbids unsupported claims and invented details, so these elements are omitted deliberately.

Section 03 — What Does Car Detailing Include?

Anchor: id="includes"

H2: What Does Car Detailing Include?

Introduction:

Car detailing focuses on two main areas of vehicle care: the exterior and the interior. Each requires specific cleaning methods and attention to different surfaces.

Content components:

H3: Exterior Detailing Cleaning and caring for paintwork, wheels, glass, and other exterior surfaces.
H3: Interior Detailing Cleaning and refreshing seats, carpets, dashboards, and other cabin surfaces.

Visual presentation:

Two content cards or columns on desktop.
Stacked cards on mobile.
One relevant photograph per category.
Section 04 — The Main Stages of Car Detailing

Anchor: id="stages"

H2: The Main Stages of Car Detailing

Introduction:

A detailing service may involve several stages depending on the vehicle's condition and the level of care required.

Three supporting components:

Cleaning Removing dirt, grime, and accumulated contaminants.
Restoration Improving the appearance of vehicle surfaces where appropriate.
Protection Applying suitable products to help maintain the vehicle's finish and surfaces.

Visual presentation:

Three-column layout on desktop.
Stacked or compact layout on mobile.
Simple icons or restrained visual elements.
Section 05 — Why Is Car Detailing Important?

Anchor: id="importance"

H2: Why Is Car Detailing Important?

Supporting copy:

Regular detailing helps maintain a vehicle's appearance, keeps interior surfaces cleaner, and provides additional care for exterior finishes. It also gives owners an opportunity to address accumulated dirt and signs of wear.

Keep this section short.

Section 06 — Related Information / Internal Navigation

Anchor: id="next"

H2: Want to Learn How to Detail a Car?

Supporting copy:

Explore the detailing process step by step, from preparing your vehicle to cleaning and caring for its interior and exterior.

CTA: Learn How to Detail a Car

Destination: how.html

Use a visually distinct section to encourage further exploration.

Section 07 — Footer

Anchor: id="contact" on the contact block.

Include:

Luxe Auto Detailing wordmark.
Short brand description.
Navigation links.
Contact block with clearly marked placeholder text (for example "Contact details coming soon").
Copyright notice.

Do not invent business addresses, telephone numbers, email addresses, or social media accounts. Do not include social icons.

5. Desktop Design Requirements
Full desktop content width with appropriate maximum width.
Horizontal navigation.
Two-column hero composition.
Prominent H1 and readable supporting text.
Strong visual balance between text and photography.
Consistent section spacing.
Multi-column supporting content where appropriate.
Clearly distinguishable CTAs.
Complete footer.

The above-the-fold section receives the highest design priority.

6. Mobile Design Requirements
Responsive layout with no horizontal overflow.
Compact expandable navigation.
Single-column content flow.
Hero text before hero image.
Readable typography and line lengths.
Touch-friendly interactive elements.
Appropriate image sizing and cropping.
Stacked supporting content.
Footer adapted for narrow screens.

Mobile must be treated as an independently considered layout.

7. SEO Requirements
Metadata

Proposed title tag:

What Is Car Detailing? A Complete Guide | Luxe Auto Detailing

Proposed meta description:

Learn what car detailing is, what it includes, and how it helps maintain your vehicle's interior and exterior.

Additional head requirements:

<link rel="canonical" href="./"> — use the final absolute URL once known.
Open Graph title, description, and type.
Single set of metadata with no duplicates.
Structured data
BreadcrumbList JSON-LD matching the visible breadcrumb.
Do not add LocalBusiness or Organization markup, because that would require invented business details.
Heading hierarchy
One H1: What Is Car Detailing?
H2: What Does Car Detailing Include?
H2: The Main Stages of Car Detailing
H2: Why Is Car Detailing Important?
H2: Want to Learn How to Detail a Car?
H3: Exterior Detailing
H3: Interior Detailing

Labels such as "Quick answer", fact-strip labels, and "In this article" are not headings and must not use heading tags.

Additional SEO requirements
Descriptive and unique page title.
Natural primary keyword placement.
Semantic HTML5 structure.
Descriptive image alt attributes.
Meaningful internal links, including anchor-link jump navigation.
Internal links to ./ rather than index.html, so the home page has one URL.
Logical heading hierarchy.
Appropriate image optimization.
Avoid keyword stuffing.
Avoid duplicate or unnecessary metadata.
8. Functional Requirements
Header navigation links must work.
WHAT and HOW pages must link to each other.
Mobile navigation must open and close correctly.
All CTA links must have valid destinations.
Jump links must scroll to the correct sections.
Contact links must not point to invented contact information.
Interactive elements must be keyboard accessible.
No dead buttons or misleading interactive elements.
9. Technical Requirements
HTML5.
CSS3.
Vanilla JavaScript where interaction is required (for example the mobile menu).
Semantic and maintainable code.
Responsive CSS.
Reusable visual patterns across both pages.
Design tokens (colours, type scale, spacing) defined as CSS variables, mirrored as styles in Figma.
Optimized image assets.
No unnecessary external dependencies.

Claude and GitHub Copilot may determine the implementation details, provided they satisfy these requirements.

10. Content Guidelines
Keep below-the-fold paragraphs short and natural.
Prioritize useful information.
Avoid lorem ipsum.
Avoid repetitive descriptions.
Maintain a professional and approachable tone.
Do not make unsupported claims about detailing results.
Acknowledge that specific detailing services vary by provider and vehicle condition.
Do not invent author names, reviewer names, credentials, statistics, prices, or testimonials.
11. Figma Deliverable Requirements

The Figma file is the graded output of the trial task. The code is a working prototype used to settle structure before designing.

Frames for this page

What – Desktop at 1440 px wide.
What – Mobile at 390 px wide.

Organisation

Named layers and Auto Layout throughout.
Colour styles and text styles matching the CSS variables.
Reusable components for header, buttons, cards, and the fact strip.
Placeholder text clearly marked (for example [Business address]).

Design-decision note

Place a short note next to the frames in the client's own format: what the searcher is asking, which element answers it before the first scroll, and what the next step is. Draft for this page:

The searcher asks "what is car detailing?", so the quick answer card gives the definition before the first scroll. The fact strip shows what it covers at a glance, and the jump links let them go straight to the part they want. The primary CTA leads to the HOW page as the single next step.

Sharing

Link access set to "Anyone with the link – Viewer".
12. Revision Notes (Revision 2)

Changes made after reviewing the client's reference boards (closest reference: Board 1, "Answer First"):

Added the quick answer card, meta row, fact strip, secondary CTA, and jump links to the hero.
Removed the "Home" nav item and made the wordmark the home link.
Replaced the reference boards' author and reviewer blocks with nothing, to avoid unsupported claims.
Added requirement for an original colour system, not the references' navy and teal.
Added anchor IDs, canonical tag, Open Graph tags, and BreadcrumbList JSON-LD.
Added the Figma deliverable section and design-decision note format.
13. Acceptance Criteria
Content
[ ] Primary search intent is satisfied.
[ ] Definition appears above the fold in the quick answer card (30 to 40 words).
[ ] All planned sections are present.
[ ] Content is natural, accurate, and concise.
[ ] No lorem ipsum remains.
[ ] No invented names, credentials, statistics, or contact details.
Design
[ ] Premium visual direction is evident.
[ ] Original colour system (not the reference navy and teal).
[ ] Desktop split hero is implemented.
[ ] Mobile hero is independently optimized.
[ ] Fact strip and jump links are present on desktop and adapted on mobile.
[ ] Navigation is consistent and functional.
[ ] Visual hierarchy is clear.
[ ] Page feels complete.
SEO
[ ] Appropriate title and meta description.
[ ] Canonical tag and Open Graph tags present.
[ ] Correct heading hierarchy.
[ ] Semantic HTML.
[ ] Descriptive image alternatives.
[ ] BreadcrumbList structured data matches the visible breadcrumb.
[ ] Functional internal linking.
Functionality
[ ] Navigation works.
[ ] Mobile menu works.
[ ] CTAs have valid destinations.
[ ] Jump links scroll to the right sections.
[ ] No horizontal overflow.
[ ] No broken images or links.
Figma
[ ] Desktop and mobile frames are separate, considered layouts.
[ ] Layers are named and use Auto Layout.
[ ] Colour and text styles are defined.
[ ] Design-decision note is included.
[ ] Sharing set to "Anyone with the link – Viewer".
Assessment
[ ] Search intent is reflected in the design.
[ ] Above-the-fold experience is prioritized.
[ ] Desktop and mobile layouts are complete.
[ ] Content hierarchy supports topical relevance.
[ ] Design is consistent with the overall project.

Document Status: Revision 2 — implementation specification
Page Status: Ready for implementation planning
Next Dependency: Corresponding HOW page requirements (feature-how.md) and shared design-system decisions.