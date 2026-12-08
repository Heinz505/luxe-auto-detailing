# Feature Requirements — HOW Page

**Project:** Luxe Auto Detailing
**Project Type:** SEO Developer Practical Assessment
**Page:** How to Detail a Car
**HTML File:** `how.html`
**Primary Query:** How to detail a car
**Search Intent:** Instructional / process-oriented
**Revision:** 1

---

## 1. Objective

Create a practical, responsive guide that answers the query "How to detail a car" with a clear, sequential process. The page should be visually distinct from the WHAT page while sharing the same brand system and navigation.

The introductory answer and the five-step overview should be visible immediately. Detailed instructions follow below.

## 2. Design Direction

- Use the shared Luxe system: Charcoal (`#171B1F`), Warm Ivory (`#F7F5F0`), and Champagne Bronze (`#B58A56`) as the core palette.
- White (`#FFFFFF`) is a supporting card/panel surface. Mist (`#DCE2DF`) is a supporting neutral for small UI states or placeholders, not large section backgrounds.
- Use Manrope for headings and the wordmark; Inter for body text, navigation, labels, and buttons.
- Keep the page calm and process-led; do not reuse the WHAT page's full-bleed hero image, quick-answer card, or facts panel.
- Use restrained bronze accents and maintain readable text contrast.

## 3. Page Structure

### Section 01 — Shared header and navigation

Use the shared five-item navigation:

1. Home → `index.html`
2. Services → `#` (temporary placeholder; no page in this phase)
3. Our Process → `how.html`, marked `aria-current="page"`
4. About → `#` (temporary placeholder; no page in this phase)
5. Get in Touch → `#contact`, styled as a CTA link

Keep the accessible mobile menu and keyboard behavior from the shared script.

### Section 02 — Hero and process overview

**Eyebrow:** A practical, step-by-step guide
**H1:** How to Detail a Car
**Introduction:** Work from the wheels and exterior to the interior, using clean tools and products suited to each surface. Follow product directions and adjust the process to your vehicle's condition.
**Primary CTA:** Explore the steps → `#steps`

Place the introductory content and a translucent charcoal "The process at a glance" panel side by side on desktop. Stack them on mobile. The overview lists five links to the detailed steps.

### Section 03 — Detailed steps

Use a numbered, sequential list with these headings, in order:

1. **Prepare the vehicle** — Park in a shaded, well-ventilated area and let hot surfaces cool. Gather clean microfiber towels, wash tools, a vacuum, and products labelled for automotive surfaces. Keep separate tools for wheels and paint.
2. **Clean the wheels and tires** — Work on one wheel at a time. Use a wheel cleaner that is compatible with the wheel finish, follow its directions, and rinse thoroughly. Keep wheel brushes and towels separate from the tools used on paint.
3. **Wash the exterior** — Rinse loose dirt first, then wash from the upper surfaces downward with car-wash soap and a clean mitt. Rinse the mitt often and clean one section at a time. Avoid letting soap dry on the paint.
4. **Dry and protect the exterior** — Dry with a clean, soft towel. If applying wax or paint protectant, confirm it is suitable for the surface and follow product instructions. Clean exterior glass with a glass-safe product.
5. **Detail the interior** — Remove loose items, vacuum the cabin, and wipe surfaces with cleaners made for their materials. Test a product on a small, inconspicuous area first. Finish by cleaning interior glass and checking for missed dust or residue.

Include this guidance note after the steps: **Always check product labels and your vehicle care guidance before cleaning delicate, coated, or unfamiliar materials.**

### Section 04 — Related WHAT page

Provide a clear link back to `index.html` for visitors who want to learn what car detailing includes.

### Section 05 — Shared footer

Reuse the WHAT page footer. The header CTA points to the footer's `#contact` anchor.

## 4. SEO and Semantics

- Page title: `How to Detail a Car: A Step-by-Step Guide | Luxe Auto Detailing`
- Meta description: `Learn how to detail a car, from preparing your tools and washing the exterior to refreshing the interior and checking the finish.`
- Use one H1, followed by descriptive section headings and step headings.
- Include a visible Home / How to Detail a Car breadcrumb and matching `BreadcrumbList` structured data.
- Use a unique canonical URL matching the deployed route, `https://heinz505.github.io/luxe-auto-detailing/how.html`, and keep the breadcrumb structured data aligned.
- Use stable IDs: `#steps`, `#step-prepare`, `#step-wheels`, `#step-exterior`, `#step-finish`, and `#step-interior`.
- Display the updated date and a realistic reading-time estimate.

## 5. Content and Safety Requirements

- Keep all instructions general and surface-aware; recommend products compatible with the material and following manufacturer directions.
- Do not invent prices, durations, credentials, product guarantees, or claims that one product suits every surface.
- Link to the WHAT page and preserve meaningful, descriptive link text.

## 6. Responsive and Accessibility Requirements

- At desktop widths, show the intro and five-step overview in two columns.
- On mobile, stack the hero content and overview; avoid horizontal overflow.
- Keep all overview links and calls to action keyboard-accessible with visible focus.
- Preserve the shared skip link, accessible navigation toggle, Escape-to-close behavior, and mobile-menu link behavior.
- Keep text legible against every background and supporting surface.

## 7. Acceptance Checks

- [ ] The H1 and process overview immediately communicate instructional intent.
- [ ] Each overview link reaches the matching detailed step.
- [ ] Header navigation marks Our Process as the current page.
- [ ] Get in Touch reaches the footer contact section.
- [ ] Desktop and mobile layouts are responsive, with no horizontal overflow.
- [ ] The WHAT page remains unchanged by HOW-specific implementation.