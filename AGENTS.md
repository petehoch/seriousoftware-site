# Seriousoftware Website — Agent Instructions

## Quick Reference

| Resource | Location |
| --- | --- |
| Website repository | `/Users/petehoch/Dev/seriousoftware-site` |
| Public site | https://seriousoftware.com |
| FetchBag | https://seriousoftware.com/fetchbag/ |
| FetchBag Xcode repository | `/Users/petehoch/Dev/hackaton2026` |
| Seriousudoku | https://seriousoftware.com/seriousudoku/ |
| Seriousudoku Xcode repository | `/Users/petehoch/Dev/seriousudoku` |
| Media and support | support@seriousoftware.com |
| Maintenance | `README.md` for indexing and release procedures, `SERIOUSUDOKU-PLAN.md` for the website TODO list |

GitHub Pages serves this repository at the custom domain specified by `CNAME`. GoDaddy handles domain registration and DNS only. A push to `main` publishes automatically. Keep changes local for review unless the user authorizes publication.

## Current Status

The company homepage, both product pages, online documentation, FAQs, shared support, and privacy policy are published. The Stage 3 review includes News & Releases, two press kits, search and sharing metadata, robots.txt and a sitemap. The current tree has 19 canonical pages and two legacy support redirects.

- **FetchBag 1.1.2** — Everything. Relevant. Connected. Organize reusable text, links, images, and document references. Find Items through remembered context, QuickBag, saved FetchBags, and Apple Shortcuts.
- **Seriousudoku 1.0** — Sudoku Beyond Numbers. Play offline using built-in or custom symbols. The site includes a game reference and standalone lessons for people learning Sudoku.

Use released app source and official listings to verify changes. Keep both app repositories independent. Do not copy application source into the website or modify either application as part of website work. Use approved artwork and real screenshots with sample data.

## Website structure

Directory URLs use `index.html`. Preserve the three existing FetchBag manual filenames, all published URLs, and anchors used by the apps and support.

```text
index.html
fetchbag/
  index.html
  manual/{index,getting-started,keyboard-support,shortcuts}.html
  faq/index.html
  support/index.html  → /support/
  press/{index.html,fetchbag-press-kit.zip}
seriousudoku/
  index.html
  documentation/index.html
  getting-started/index.html
  how-to-play/index.html
  techniques/index.html
  faq/index.html
  acknowledgments/index.html
  support/index.html  → /support/
  press/{index.html,seriousudoku-press-kit.zip}
news/index.html
privacy/index.html
support/index.html
assets/css/site.css
assets/images/{fetchbag,seriousudoku}/
robots.txt
sitemap.xml
CNAME
```

## Website Goals
The site should feel like the public presence of a small, thoughtful independent Apple software company.

Prioritize:
- Professional, restrained design
- Fast page loads
- Accessibility
- Responsive layout
- Excellent typography
- Clear navigation
- Minimal visual clutter
- Easy maintenance

Explain both products clearly without excessive marketing language. Documentation should help users accomplish tasks quickly.

## Technical Direction
Keep the stack simple.
- Semantic HTML
- CSS
- Minimal vanilla JavaScript only where clearly useful
- GitHub Pages

Do **not** introduce React, Next.js, Vue, a database, CMS, npm build tooling, or another framework unless there is a demonstrated need and the change is discussed first.

Avoid third-party dependencies merely for convenience. The site should work as static files served directly by GitHub Pages.

## HTML & CSS Conventions

**General approach:**
- Use semantic HTML elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, etc.)
- Organize CSS in a single `assets/css/site.css` file (until project scale justifies splitting)
- Use CSS custom properties for colors, spacing, typography scales
- Mobile-first responsive design with media queries
- Prefer system fonts. Justify any web fonts by performance benefit

**Naming conventions:**
- BEM-style class names for components: `.component__element--modifier`
- Data attributes for JS hooks: `data-action="fetch-item"`
- File paths follow directory structure: `/fetchbag/manual/getting-started.html`

**Accessibility built-in:**
- Sufficient color contrast (WCAG AA minimum)
- Keyboard-navigable interactive elements
- Meaningful link text (avoid "click here")
- Alt text on images (describe purpose/content)
- Visible `:focus` states for all interactive elements
- ARIA labels where semantic HTML isn't sufficient

## Design Direction
Aim for a modern Apple-productivity aesthetic without imitating Apple's website.

Prefer:
- Strong typography
- Generous whitespace
- Clear hierarchy
- Subtle borders/material effects where appropriate
- Excellent readability
- Responsive layouts
- Useful current screenshots
- Minimal chrome

Avoid:
- Heavy animation
- Visual gimmicks
- Stock photography
- Generic SaaS landing-page patterns
- Excessive gradients
- Fake dashboard mockups
- Cute dog imagery based on “Fetch”
- Unnecessary tracking

Accessibility is required. Use semantic elements, sufficient contrast, keyboard-accessible interactions, meaningful alt text, and visible focus states.

## Content Guidelines

**Tone and voice:**
- Professional but not corporate
- Clear and direct
- Honest about limitations; don't oversell
- Knowledgeable without being condescending

**What to write about:**
- Problems each product solves and how
- Features that exist (never speculative ones)
- Usage examples grounded in real workflows
- Troubleshooting and FAQ

**What NOT to write about:**
- Testimonials, case studies, or social proof (invent nothing)
- Unreleased features or roadmap items
- Comparisons to competitors
- Excessive marketing language
- Statistics or usage claims without data
- Cute dog branding (no puns about "fetch")

**Documentation integrity:**
- Match app terminology exactly
- Keep docs in sync with app behavior
- Prefer screenshots over mockups
- Link to official resources (support, privacy policy, App Store)

## Documentation and accessibility

- Preserve the company header, footer, product cards, and unobtrusive guide navigation. Link each guide to the product, documentation index, Getting Started, FAQ, and shared support.
- Keep Getting Started concise. Put details, settings, keyboard behavior, and exceptions in the appropriate reference. Match app labels and check platform differences against the shipped version.
- Distinguish implemented accessibility behavior from formal testing. Only claim support that has been verified. Respect the system’s light, dark, and reduced motion settings.
- Keep Sudoku instruction useful without an app purchase. Use original responsive HTML or SVG diagrams, descriptive text, and cues beyond color. Verify puzzle uniqueness, candidates, clue positions, and deductions after changes. Keep exercises and answers separate.
- Check privacy disclosures against actual app behavior, storage, synchronization, subscriptions, and third-party services. Preserve required acknowledgments. Avoid tracking, analytics, advertising scripts, and unnecessary cookies.

## Releases and press kits

- Confirm release dates, current pricing by region, availability, and feature claims with Apple and the release source. Distinguish iPad compatibility from a native Mac release. Check the landing page, FAQ, documentation, support, privacy, and press materials together.
- Add major launches, platform releases, and significant features to `news/index.html` only when public. Use a stable article ID, verified date in a time element, and relevant product and press links. Preserve historical dates and anchors.
- Keep each press page and its downloadable overview in sync. When text or images change, regenerate the corresponding ZIP with the overview and original icon at its root and original screenshots in `screenshots/`. Verify archive integrity, compare every archived image byte-for-byte to its individual download, and check file sizes and contact information.
- Preserve original image quality. Specify dimensions and meaningful alt text, lazy-load below-the-fold images, and keep ZIP downloads directly accessible.

## Search and sharing

- Give each page one primary heading, a unique descriptive title and description, and an absolute HTTPS canonical URL. Link related pages naturally and keep the guide navigation consistent.
- Maintain Organization, SoftwareApplication, and BreadcrumbList JSON-LD where applicable. Keep prices, versions, and URLs accurate. Never invent reviews or ratings.
- Keep Open Graph and Twitter card titles, descriptions, image URLs, dimensions, and alternative text current on the homepage and both product pages. Use only available assets.
- Update `sitemap.xml` for every new, removed, or moved canonical page. Exclude redirects, fragments, and downloads. Keep both legacy support URLs canonicalized to `/support/` and preserve the sitemap reference in `robots.txt`.

## Validation and publication

Inspect files and Git status before editing. Preserve existing staged and unstaged work. Serve the static files locally from the repository root so absolute paths resolve. No build step is required.

1. Check HTML structure, links, anchors, images, redirects, downloads, JSON-LD, and sitemap coverage.
2. Test Safari first and check another browser. Review phone, tablet, and desktop layouts in light and dark appearance, including diagrams, contrast, keyboard focus, and expandable answers. State any limits of automated or device testing.
3. Update the website TODO list, review the diff and ZIP contents, and report outstanding issues. Do not commit, push, or deploy without authorization.
4. After an authorized push to `main`, verify the public pages, asset downloads, sitemap, and share previews. Follow the search registration instructions in `README.md` as needed.

## Repository Practices
- Preserve Git history.
- Make focused, incremental changes.
- Keep the site deployable throughout development.
- Never commit secrets, credentials, API keys, certificates, or private user information.
- Do not change DNS, GitHub Pages configuration, or deployment architecture unless explicitly requested.
- Avoid third-party dependencies unless strongly justified.
- Explain substantial architectural changes before implementing them.
- Keep generated/build artifacts out of Git unless intentionally required by GitHub Pages.
