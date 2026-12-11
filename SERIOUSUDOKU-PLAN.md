# Seriousudoku website implementation plan

## Structure and decisions

- Keep the static GitHub Pages setup, shared stylesheet, and existing FetchBag URLs. Each Seriousudoku route uses a directory with an index page. The shared privacy policy stays at `/privacy/`.
- Use the company name as the home link. The home page uses “Our Apps are no joke” and shows one product button per card. FetchBag’s home page tagline is “Everything Connected.”
- Keep the tighter spacing below the home page header and above its footer. Use one company support page at `/support/`, with a single contact address and links to both app FAQs. The previous app support URLs redirect there. The FetchBag product page omits the extra support and home sentence.

## Stage status

1. Repository review complete. The static structure supports the required paths. The source review found no broken local references.
2. Structure and home page refinements implemented. The Seriousudoku landing page and seven supporting routes exist locally.
3. Landing page copy implemented for review. It covers platforms, symbol sets, difficulty, the Magic features, design, offline play, privacy, and the one-time purchase model. Keep price and regional pricing details off the page. Confirm Discover Seriousudoku and device-specific optimization before describing them, and verify release status before adding the App Store link.
4. Drafted the documentation hub, Getting Started overview, rules with a board diagram, five techniques with candidate examples, and the FAQ for review. The verified app inventory is still needed for exact controls, keyboard shortcuts, accessibility, and tour instructions.
5. Shared support guidance, Seriousudoku privacy disclosures, and acknowledgments with the exact SplitMix64 notice are ready for review. Verify the app and App Store Connect URLs against their configured values when available.
6. Asset check complete. The repository and supplied attachments contain no approved Seriousudoku artwork or official App Store URL. The landing page has development placeholders that show the expected file paths under `assets/images/seriousudoku/`. Supply the files or remove any unused placeholders before publishing. Add the supplied icon and hero artwork first, then any symbol-set or platform screenshots and Magic feature demonstrations. Add the official App Store badge once its destination and release status are confirmed.
7. Check all public paths, FetchBag regressions, links and anchors, desktop and mobile layouts, keyboard access, contrast, reduced motion, metadata, release claims, and the final Git diff. Verify the live site after authorized deployment.

## Missing inputs

- Approved product icons, hero artwork, symbol-set and platform screenshots, cropped documentation screenshots, and any Magic feature demonstrations.
- Official App Store product URL, release confirmation, and final regional pricing.
- Verified app documentation inventory covering controls, tour availability, supported layouts, preferences, shortcuts, accessibility, and hint behavior.

Pause after each stage for review. Commit, push, and deploy only with explicit authorization.
