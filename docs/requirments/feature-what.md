# Feature Requirements — WHAT Page

**Project:** Luxe Auto Detailing  
**Project Type:** SEO Developer Practical Assessment  
**Page:** What Is Car Detailing?  
**HTML File:** `index.html` (the site's default page)  
**Primary Query:** What is car detailing?  
**Search Intent:** Informational  
**Priority:** High — Above-the-fold experience  
**Revision:** 5 (visual refinements; changes marked in Section 12)

---

## 1. Project Objective

Develop a complete, responsive informational webpage explaining what car detailing is.

The page must satisfy the primary search intent immediately, establish a clear content hierarchy, and encourage visitors to explore the car detailing process.

The design should communicate a premium automotive detailing business while remaining informative rather than overly promotional.

**Design principle:** answer the searcher first, then offer one clear next step (the HOW page).

### Primary objectives

- Explain car detailing clearly and accurately.
- Establish topical relevance through meaningful content hierarchy.
- Provide a visually compelling above-the-fold experience.
- Make the website feel like a complete, functioning business website.
- Direct interested visitors to the HOW page.

### Scope

- **Graded:** the above-the-fold Figma designs (desktop and mobile), with a short design-decision note.
- **Portfolio extra:** the HTML/CSS page beneath the hero, built to look complete without being long.
- **Figma frames:** `What – Desktop` (1440x900) and `What – Mobile` (390x844). Named layers, Auto Layout, colour and text styles matching the CSS variables. Sharing set to "Anyone with the link – Viewer".

## 2. Brand and Visual Identity

**Brand:** Luxe Auto Detailing

### Visual direction

Premium automotive detailing.

The website should communicate:
- Professionalism
- Precision
- Quality craftsmanship
- Vehicle care and protection
- Premium service

### Visual characteristics

- Clean, refined layouts.
- Generous whitespace.
- Strong typography.
- High-quality automotive photography.
- Restrained use of decorative elements.
- Consistent spacing and alignment.
- Original colour system. Do not reuse the client reference boards' navy and teal.

### Design system (Revision 5)

Direction: modern luxury, in the spirit of an automotive editorial site. Charcoal, warm ivory, and champagne bronze are the core brand colours; white and mist are supporting surface neutrals.

| Token | Value | Use |
|---|---|---|
| Charcoal | `#171B1F` | Text, primary buttons, dark band and footer; foreground text on bronze |
| Warm Ivory | `#F7F5F0` | Page and header background |
| Champagne Bronze | `#B58A56` | Nav underline, quick-answer rule, button hover, and the Main Stages section background |
| Mist | `#DCE2DF` | Supporting neutral for image placeholders or small UI states; not for large section backgrounds |
| White | `#FFFFFF` | Quick answer, fact strip, cards |

- No red or burgundy anywhere. Do not use bronze as small foreground text on ivory or white. When bronze is used as a background, use charcoal foreground text for contrast.
- Typography: **Manrope** for headings and the wordmark; **Inter** for body text, navigation, labels, and buttons. No serif faces.
- Shapes: pill buttons; rounded photographs and cards; hairline borders and soft shadows only.
- Photography: the hero and category photographs are temporary placeholders until final images are chosen. The layout must crop any landscape or portrait photograph cleanly (`object-fit: cover`, adjustable crop focus).

Avoid excessive gradients, unnecessary animations, and generic automotive templates.

## 3. Search Intent and Content Strategy

### Primary search intent

Users searching "What is car detailing?" want to understand:

1. What car detailing means.
2. How it differs from an ordinary car wash.
3. What services it generally includes.
4. Why vehicle owners choose detailing.

### Content approach

The definition must appear immediately within the hero section.

Supporting sections should expand on the subject without unnecessarily repeating the introduction.

Use natural language and concise paragraphs.

Do not force keywords into headings or paragraphs.

## 4. Page Architecture

### Section 01 — Header / Navigation

**Brand:** Luxe Auto Detailing wordmark, linking to `./` (it acts as the home link).

**Desktop navigation:**
- Home → `index.html`
- Services → `#` (temporary placeholder; no page in this phase)
- Our Process → `how.html`
- About → `#` (temporary placeholder; no page in this phase)
- Get in Touch → `#contact` in the footer; style as the primary CTA

**Mobile navigation:**
- Brand remains visible.
- Hamburger menu.
- Navigation expands when activated.
- All five navigation items, including the CTA, remain accessible.

**Requirements:**
- Use the same navigation on WHAT and HOW pages; mark the current page with `aria-current="page"`.
- Functional navigation links.
- Accessible mobile menu.
- Appropriate keyboard interaction.
- Get in Touch is a link styled as a button and points to `#contact` in the footer.
- Services and About are intentionally unimplemented placeholders for the current phase; replace their `#` destinations before public launch.

### Section 02 — Hero (Above the Fold)

**Content order:**

1. **Meta row:** breadcrumb (Home / What Is Car Detailing?, current page as plain text), "Updated [date]", "[X] min read".
2. **H1: What Is Car Detailing?**
3. **Quick answer card** (labelled "Quick answer", not a heading):

   Car detailing is a thorough cleaning and reconditioning process that improves a vehicle's appearance, both inside and out. It goes beyond a regular car wash by giving attention to smaller details and caring for different surfaces.

4. **CTAs:**
   - Primary: How to Detail a Car → `how.html`
   - Secondary: See What's Included → `#includes`
5. **Hero photograph with fact strip:** Covers: Inside and out | Main stages: 3 | Different from: A regular car wash.
6. **Jump links ("In this article"):** What It Includes, Main Stages, Why It Matters, Learn the Process.

**Visual direction:**
- Premium photograph of a professionally detailed vehicle.
- Vehicle should be the primary visual subject.
- Clean, refined photography.
- Avoid imagery that looks like an ordinary car wash advertisement.

**Desktop layout:**
- Two-column split hero on a warm ivory background.
- Text content on the left.
- Large hero photograph on the right (about 55% of the width), fact strip overlapping its lower edge. The photograph is never a full-width background.
- Balanced column proportions.
- H1 must have strong visual prominence.
- Jump links below the split.

**Mobile layout:**
- Single-column composition.
- Order: meta row, H1, quick answer, CTAs, hero image, fact strip.
- Jump links scroll horizontally inside their own container.
- Maintain appropriate heading size and spacing.
- Avoid excessive vertical padding.

**Priority:** Highest.

The page's primary purpose must be immediately understandable without scrolling.

### Section 03 — What Does Car Detailing Include?

**Anchor:** `#includes`

**H2: What Does Car Detailing Include?**

**Introduction:**

Car detailing focuses on two main areas of vehicle care: the exterior and the interior. Each requires specific cleaning methods and attention to different surfaces.

**Content components:**

1. **H3: Exterior Detailing**

   Cleaning and caring for paintwork, wheels, glass, and other exterior surfaces.

2. **H3: Interior Detailing**

   Cleaning and refreshing seats, carpets, dashboards, and other cabin surfaces.

**Visual presentation:**
- Two content cards or columns on desktop.
- Stacked cards on mobile.
- One relevant photograph per category.

### Section 04 — The Main Stages of Car Detailing

**Anchor:** `#stages`

**H2: The Main Stages of Car Detailing**

**Introduction:**

A detailing service may involve several stages depending on the vehicle's condition and the level of care required.

**Three supporting components:**

1. Cleaning

   Removing dirt, grime, and accumulated contaminants.

2. Restoration

   Improving the appearance of vehicle surfaces where appropriate.

3. Protection

   Applying suitable products to help maintain the vehicle's finish and surfaces.

**Visual presentation:**
- Three-column layout on desktop.
- Stacked or compact layout on mobile.
- Simple icons or restrained visual elements.
- Champagne Bronze (`#B58A56`) full-width background, with Charcoal (`#171B1F`) text and icons.
- Do not use white or softened secondary text on the bronze background.

### Section 05 — Why Is Car Detailing Important?

**Anchor:** `#importance`

**H2: Why Is Car Detailing Important?**

**Supporting copy:**

Regular detailing helps maintain a vehicle's appearance, keeps interior surfaces cleaner, and provides additional care for exterior finishes. It also gives owners an opportunity to address accumulated dirt and signs of wear.

Keep this section short.

### Section 06 — Related Information / Internal Navigation

**Anchor:** `#next`

**H2: Want to Learn How to Detail a Car?**

**Supporting copy:**

Explore the detailing process step by step, from preparing your vehicle to cleaning and caring for its interior and exterior.

**CTA:** Learn How to Detail a Car

**Destination:** `how.html`

Use a visually distinct section to encourage further exploration.

### Section 07 — Footer

**Anchor:** `#contact`

Include:

- Luxe Auto Detailing wordmark.
- Short brand description.
- Navigation links.
- Contact block with a clearly marked placeholder (for example "Contact details coming soon").
- Copyright notice.

Do not invent business addresses, telephone numbers, email addresses, or social media accounts. No social icons.

---

## 5. Desktop Design Requirements

- Full desktop content width with appropriate maximum width.
- Horizontal navigation.
- Two-column hero composition.
- Prominent H1 and readable supporting text.
- Strong visual balance between text and photography.
- Consistent section spacing.
- Multi-column supporting content where appropriate.
- Clearly distinguishable CTAs.
- Complete footer.

The above-the-fold section receives the highest design priority.

## 6. Mobile Design Requirements

- Responsive layout with no horizontal overflow.
- Compact expandable navigation.
- Single-column content flow.
- Hero text before hero image.
- Readable typography and line lengths.
- Touch-friendly interactive elements.
- Appropriate image sizing and cropping.
- Stacked supporting content.
- Footer adapted for narrow screens.

Mobile must be treated as an independently considered layout.

## 7. SEO Requirements

### Metadata

**Proposed title tag:**

What Is Car Detailing? A Complete Guide | Luxe Auto Detailing

**Proposed meta description:**

Learn what car detailing is, what it includes, and how it helps maintain your vehicle's interior and exterior.

### Heading hierarchy

- One H1: What Is Car Detailing?
- H2: What Does Car Detailing Include?
- H2: The Main Stages of Car Detailing
- H2: Why Is Car Detailing Important?
- H2: Want to Learn How to Detail a Car?
- H3: Exterior Detailing
- H3: Interior Detailing

Labels such as "Quick answer", fact-strip labels, and "In this article" are not headings.

### Additional SEO requirements

- Descriptive and unique page title.
- Natural primary keyword placement.
- Semantic HTML5 structure.
- Descriptive image alt attributes.
- Meaningful internal links, linking to `./` rather than `index.html`.
- Canonical tag.
- Breadcrumb structured data matching the visible breadcrumb.
- Logical heading hierarchy.
- Appropriate image optimization.
- Avoid keyword stuffing.
- Avoid duplicate or unnecessary metadata.

## 8. Functional Requirements

- Header navigation links must work.
- WHAT and HOW pages must link to each other.
- Mobile navigation must open and close correctly.
- All CTA links and jump links must have valid destinations.
- Contact links must not point to invented contact information.
- Interactive elements must be keyboard accessible.
- No accidental dead links or misleading interactive elements. Services and About are documented temporary placeholders; replace them before public launch.

## 9. Technical Requirements

- HTML5.
- CSS3, with colours, type scale, and spacing as CSS variables.
- Vanilla JavaScript where interaction is required.
- Semantic and maintainable code.
- Responsive CSS.
- Reusable visual patterns across both pages.
- Optimized image assets.
- No unnecessary external dependencies. The only external resource is the Google Fonts stylesheet for Manrope and Inter, with system fonts as the fallback.

Claude and GitHub Copilot may determine the implementation details, provided they satisfy these requirements.

## 10. Content Guidelines

- Keep below-the-fold paragraphs short and natural.
- Prioritize useful information.
- Avoid lorem ipsum.
- Avoid repetitive descriptions.
- Maintain a professional and approachable tone.
- Do not make unsupported claims about detailing results.
- Acknowledge that specific detailing services vary by provider and vehicle condition.
- Do not invent author names, credentials, statistics, prices, or testimonials.

## 11. Acceptance Criteria

### Content
- [ ] Primary search intent is satisfied.
- [ ] Definition (30 to 40 words) appears above the fold in the quick answer card.
- [ ] All planned sections are present.
- [ ] Content is natural, accurate, and concise.
- [ ] No lorem ipsum or invented details remain.

### Design
- [ ] Premium visual direction is evident, with an original colour system.
- [ ] Desktop split hero is implemented.
- [ ] Mobile hero is independently optimized.
- [ ] Navigation is consistent and functional.
- [ ] Visual hierarchy is clear.
- [ ] Page feels complete.

### SEO
- [ ] Appropriate title and meta description.
- [ ] Correct heading hierarchy.
- [ ] Semantic HTML.
- [ ] Descriptive image alternatives.
- [ ] Functional internal linking.

### Functionality
- [ ] Navigation works.
- [ ] Mobile menu works.
- [ ] CTAs and jump links have valid destinations.
- [ ] No horizontal overflow.
- [ ] No broken images or links.

### Assessment
- [ ] Search intent is reflected in the design.
- [ ] Above-the-fold experience is prioritized.
- [ ] Desktop and mobile layouts are complete.
- [ ] Content hierarchy supports topical relevance.
- [ ] Figma file is organised, shared as Viewer, and includes the design-decision note.

## 12. Changes from the Original

**Revision 4 (visual refinement):**
- Replaced the graphite/silver/oxblood system with the palette in Section 2; removed all burgundy.
- Replaced the serif display face with Manrope; body and navigation use Inter.
- Larger hero photograph (wider column, taller crop); pill buttons; quick answer restyled as a white surface with a bronze rule instead of a thick left border.
- Dark band for the "Want to Learn How" section now uses charcoal.
- Content, headings, SEO elements, navigation, and structure are unchanged.

**Revision 5 (palette refinement):**
- Changed the Main Stages section background from Mist to Champagne Bronze, with Charcoal foreground text and icons.
- Kept Mist as a supporting neutral for image placeholders or small UI states, not as a large-area background.

**Revision 3:**

- Hero: added meta row, quick answer card, secondary CTA, fact strip, and jump links.
- Nav: removed the separate "Home" item; the wordmark is the home link.
- Removed author and reviewer elements from the client's references, to avoid invented claims.
- Added anchor IDs, canonical tag, breadcrumb markup, and the Figma frames and note in Section 1.

---

**Document Status:** Revision 5 — implementation specification  
**Page Status:** Ready for implementation planning  
**Next Dependency:** Corresponding HOW page requirements and shared design-system decisions.