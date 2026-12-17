# Seriousudoku website implementation plan

## Structure and decisions

- Keep the static GitHub Pages setup, shared stylesheet, and existing FetchBag URLs. Each Seriousudoku route uses a directory with an index page. The shared privacy policy stays at `/privacy/`.
- Use the company name as the home link. The home page uses “Our Apps are no joke” and shows one product button per card. FetchBag’s home page tagline is “Everything. Relevant. Connected.”
- Keep the tighter spacing below the home page header and above its footer. Use one company support page at `/support/`, with a single contact address and links to both app FAQs. The previous app support URLs redirect there. The FetchBag product page omits the extra support and home sentence.

## Stage status

1. Repository review complete. The static structure supports the required paths. The source review found no broken local references.
2. Structure and home page refinements implemented. The Seriousudoku landing page and seven supporting routes exist locally.
3. Seriousudoku 1.0 is available for iPhone and iPad. The landing page links to https://apps.apple.com/app/id6839914165 and Acknowledgments. The beta invitation is removed. The FAQ confirms that one purchase includes all features. Keep regional pricing off the page.
4. Drafted the documentation hub, Getting Started overview, rules with a board diagram, five techniques with candidate examples, and the FAQ for review. The verified app inventory is still needed for exact controls, keyboard shortcuts, accessibility, and tour instructions.
5. Shared support guidance, Seriousudoku privacy disclosures, and acknowledgments with the exact SplitMix64 notice are ready for review. Verify the app and App Store Connect URLs against their configured values when available.
6. The landing page uses the existing icon, hero artwork, symbol-set screenshots, and Magic Pencil and Magic Undo comparisons.

## Website TODO

- [ ] Review the 1.0 website changes before committing, pushing, or deploying. Check desktop and mobile layouts, keyboard access, contrast, reduced motion, and the final diff.
- [ ] Verify the live pages, links, and download button after authorized deployment.
- [ ] Update the landing page, metadata, and FAQ as each native Mac and Apple Vision Pro version becomes available after Apple approval.
- [ ] Gather approved platform and documentation screenshots.
- [ ] Verify the app documentation inventory covering controls, tour availability, supported layouts, preferences, shortcuts, accessibility, and hint behavior.

Pause after each stage for review. Commit, push, and deploy only with explicit authorization.
