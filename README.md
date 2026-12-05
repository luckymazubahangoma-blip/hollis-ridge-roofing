# Hollis Ridge Roofing

A multi-page website concept for **Hollis Ridge Roofing**, a fictional roofing contractor based in Pittsburgh, Pennsylvania.

> **Concept project only:** Hollis Ridge Roofing is fictional and this repository is a demonstration project, not the website of a real business. The business name, location, phone number, service details and all related claims are illustrative. Do not use this site to contact a real contractor or present it as a real company.

## Project overview

The website is planned to help homeowners understand common roofing services and request an estimate through a clear, professional experience.

The supplied website copy covers five pages:

| Page | Purpose |
| --- | --- |
| Home | Introduce the company concept, key services and estimate action |
| Services | Give an overview of the roofing services |
| Roof Replacement | Explain the roof replacement process in detail |
| About | Present the company's fictional approach and working principles |
| Contact | Provide the estimate-request form and concept contact details |

## Services represented

- Roof replacement
- Roof repair
- Storm damage inspection
- Gutters

## Project workflow

This project follows the **Web Development Workflow**:

**Research → Copywriting → Design → Development → SEO and GEO → Quality Assurance → Launch**

Work proceeds phase by phase. The supplied copy is the starting content reference; design and implementation should follow the approved page sketches and project-owner decisions.

### Progress

- [x] GitHub repository created
- [x] Initial website copy supplied for all five pages
- [ ] Research and project assumptions documented
- [ ] Website copy reviewed and approved
- [x] Warm brown, stone and charcoal visual direction selected
- [x] Home page first implementation committed
- [ ] Home page visual review, responsive and accessibility QA
- [ ] Remaining pages developed and reviewed one at a time
- [ ] SEO and GEO foundations implemented
- [ ] Quality assurance completed
- [ ] Deployment and live-site checks completed

A checked item means the work has been completed, not merely planned. Update this list as each phase is verified.

## Planned repository structure

The exact structure may be adapted to the chosen implementation. The intended starting point is:

```text
hollis-ridge-roofing/
├── index.html
├── services.html
├── roof-replacement.html
├── about.html
├── contact.html
├── 404.html
├── sitemap.xml
├── robots.txt
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── images/
└── docs/
    ├── research.md
    ├── copy.md
    └── design-sketches/
```

Only create files and folders that the project actually needs. The five planned content pages are Home, Services, Roof Replacement, About and Contact. The home page uses `index.html` for GitHub Pages compatibility.

## Content and accuracy rules

- Do not invent customer reviews, testimonials, awards, statistics, certifications, licences, insurance status, warranties, team members or project results.
- Any claims in the supplied copy that require confirmation must remain clearly identified as concept assumptions.
- The supplied phone number, `(412) 555-0142`, is a fictional example number. The email and street address are placeholders.
- Pittsburgh and the named surrounding service areas are part of the fictional brief, not verified business coverage.
- Do not connect a live contact form to a real recipient or collect real personal information in this concept project.
- Use properly licensed imagery and provide meaningful alternative text.

## Visual direction and motion requirements

The visual direction is premium, graphic-led and photography-focused, with strong typography, carefully composed layouts, custom 2D graphics and polished transitions. The selected Home page palette uses warm limestone, deep espresso brown, muted taupe and charcoal.

### Motion requirements

- Use purposeful animations and transitions to improve storytelling, hierarchy and interaction.
- **Do not use 3D models, Three.js scenes, WebGL objects or decorative 3D assets.** The visual language is strictly 2D.
- Use GSAP with ScrollTrigger as the primary tool for coordinated timelines and scroll-driven effects.
- Use native CSS transitions for ordinary interface feedback and lightweight interactions.
- Evaluate Lenis for smooth scrolling only if it improves the experience without compromising native touch scrolling, keyboard access, anchor navigation or reduced-motion preferences.
- Use Anime.js only when a specific SVG or 2D path animation justifies an additional dependency.
- Prefer custom SVG, CSS masks, layered photography, clipping, typography and other 2D techniques for high-impact graphics.
- Respect `prefers-reduced-motion`; provide simpler or instant alternatives where appropriate.
- Avoid excessive motion, scroll hijacking, unnecessary dependencies and effects that reduce readability or performance.

### Page-by-page delivery

Build and review one page at a time. The Home page first implementation is now committed in index.html with shared styles in css/styles.css and interactions in js/main.js. Review and verify this page before moving to Services. Remaining pages are intentionally not built yet. Do not build all pages in one pass or silently change an approved page while working on another.

## SEO and GEO

The planned SEO work includes unique page titles and meta descriptions, logical heading structure, descriptive links and image alt text, canonical URLs when the final domain is known, an XML sitemap, an appropriate `robots.txt` file and accurate structured data.

The SEO/GEO implementation must not publish unverified business details as facts. Structured data should only contain information that is accurate and visible on the page. No search ranking, indexing, traffic or AI visibility is guaranteed.

## Development and quality standards

- Mobile-first, responsive layouts.
- Semantic, accessible HTML and clear keyboard focus.
- Readable, maintainable CSS and JavaScript.
- Working navigation and links.
- Forms that clearly communicate their demo status and do not transmit real personal data.
- Optimised images with dimensions to reduce layout shift.
- Respect for `prefers-reduced-motion`.
- Checks at mobile, tablet and desktop widths, including 320px.
- No unfinished sections, dead links or misleading placeholder claims in the finished concept.

## Deployment

GitHub Pages is the intended hosting option for this static concept site, subject to the final project setup. Deployment is not considered complete until the published site, page links, assets and relevant SEO files have been checked at the live URL.

## Source material

The initial page copy was supplied in **Roofer Concept Site Website Copy.docx**. The project workflow and phase-specific standards are defined in the supplied Web Development, Web Copywriting, Web Design, Web SEO/GEO and Web QA/Launch skills.

---

**Project status:** Setup and initial copy received. Research, design approval and implementation are still to be completed.
