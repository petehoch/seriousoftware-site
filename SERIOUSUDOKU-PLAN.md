# Seriousudoku website implementation plan

## Structure and decisions

- Keep the static GitHub Pages setup, shared stylesheet, and existing FetchBag URLs. Each Seriousudoku route uses a directory with an index page. The shared privacy policy stays at `/privacy/`.
- Use the company name as the home link. The home page uses “Our Apps are no joke” and shows one product button per card. FetchBag’s home page tagline is “Everything. Relevant. Connected.”
- Keep the tighter spacing below the home page header and above its footer. Use one company support page at `/support/`, with a single contact address and links to both app FAQs. The previous app support URLs redirect there. The FetchBag product page omits the extra support and home sentence.

## Stage status

1. Repository review complete. The static structure supports the required paths. The source review found no broken local references.
2. Structure and home page refinements implemented. The Seriousudoku landing page and seven supporting routes exist locally.
3. Seriousudoku 1.0 is available for iPhone and iPad. The landing page links to https://apps.apple.com/app/id6839914165 and Acknowledgments. The beta invitation is removed. The FAQ confirms that one purchase includes all features. Keep regional pricing off the page.
4. Drafted the documentation hub, Getting Started overview, rules with a board diagram, five techniques with candidate examples, and the FAQ for review. Checked the gameplay reference, keyboard commands, and accessibility descriptions against the 1.0 Release configuration in the app repository at `d7b84a5`.
5. Shared support guidance, Seriousudoku privacy disclosures, and acknowledgments with the exact SplitMix64 notice are ready for review. Verify the app and App Store Connect URLs against their configured values when available.
6. The landing page uses the existing icon, hero artwork, symbol-set screenshots, and Magic Pencil and Magic Undo comparisons.

## Stage 2 documentation review

- Both guides use the same five navigation destinations. FetchBag’s documentation index is at `/fetchbag/manual/`.
- How to Play and Solving Techniques use original SVG boards and expandable answers. The techniques page includes the starting grid as text. Read the clues back from the SVG and confirmed one solution per board, all marked candidates, the beginner placement, the five deductions, and the second way to solve row 5.
- The reference reuses the Magic Pencil and Magic Undo comparisons. The accessibility section describes implemented behavior. Formal assistive technology testing is still open.
- Local checks covered internal references, SVG targets, image descriptions, guide heading levels, keyboard focus and disclosures, and Chrome layouts in light and dark appearance at 320, 390, 768, and 1280 pixels.

### Safari verification

- Safari 27 on macOS passed 72 layout checks in the active dark appearance and 72 with the light palette forced in a local test page across all 18 local URLs at 320, 390, 768, and 1280 pixels. The checks included both support redirects, image loading, expandable answers, and same-page links.
- macOS WebKit passed 144 layout checks in light and dark appearances at the same widths. The narrow-screen How to Play and Naked Pairs diagrams were visually checked in both modes.
- Include Safari in future browser checks. Verify native light appearance and keyboard navigation in Safari. SafariDriver timed out creating a session after remote automation was enabled. Check touch and keyboard navigation on physical iPhone and iPad hardware.

## Recommended screenshots

Use real release captures with sample data. Add each image only after approval.

| Requested path | Screen and state | Purpose |
| --- | --- | --- |
| `assets/images/seriousudoku/custom-symbol-set.png` | New Symbol Set with nine distinct values, one spoken label, and the live preview visible before Save | Show how values map to reference positions and how to check legibility. |
| `assets/images/seriousudoku/hint-deduction.png` | Active puzzle with the hint deduction and Candidate evidence expanded for a placement, showing Place Suggested Value | Connect the highlighted cells to the reasoning and the optional placement. |
| `assets/images/fetchbag/manual/document-recovery.png` | FetchBag 1.1.2 Document Item with access to a referenced file lost and Reconnect File visible | Show where to restore access to the original document. |

## Stage 3 review

Stages 1 and 2 are published. Stage 3 is local and awaiting review.

- Checked the September 8, 2026 FetchBag launch and December 16, 2026 Seriousudoku launch against Apple’s U.S. release dates. The ZIP overviews reflect FetchBag 1.1.2 and Seriousudoku 1.0.
- The sitemap covers 19 canonical pages. Both legacy support URLs redirect to the shared support page. Registration instructions are in README.md.
- Existing square product icons supply social previews. On the homepage, services that choose one image may show only FetchBag. Keep previews and original downloadable artwork separate.
- Safari checked both palettes across 21 local URLs at four widths. The light palette was forced in a test page. WebKit also checked both system appearances. Validate real sharing service previews after publication.

### Requested social artwork

Supply 1200 × 630 pixel images with key elements centered and room for cropping. Save under `assets/images/social/`. Prioritize the company artwork because FetchBag is currently the first homepage preview. These images can follow publication.

| File | Content |
| --- | --- |
| `assets/images/social/seriousoftware.png` | Company name and both app icons. Prioritize this image for the homepage. |
| `assets/images/social/fetchbag.png` | FetchBag icon, name, tagline, and a representative application screenshot using sample data. |
| `assets/images/social/seriousudoku.png` | Seriousudoku icon, name, Sudoku Beyond Numbers tagline, and a legible board with shapes. |

### Press kit artwork follow-up

Use the owner’s supplied App Store captures. Keep the instructional images. When press text or assets change, rebuild the affected archive, verify its integrity and overview, and compare all PNGs with their individual downloads.

- [ ] Seriousudoku — Add traditional Sudoku in light mode, shapes with colored backgrounds, emoji gameplay, and iPad gameplay.
- [ ] Seriousudoku — Add native Mac and Apple Vision Pro gameplay captures only after each respective release.
- [ ] FetchBag — Obtain a current 1024 × 1024 application icon.
- [ ] FetchBag — Refresh screenshots and product information when 1.2 ships.

## Website TODO

- [ ] Review the final Stage 3 revisions before committing, pushing, or deploying. Check the guide on physical devices in Safari, including keyboard navigation, reduced motion and contrast.
- [ ] Verify the live pages, links, and download button after authorized deployment.
- [ ] Update the landing page, metadata, and FAQ as each native Mac and Apple Vision Pro version becomes available after Apple approval.
- [ ] Capture and review the screenshots listed above.
- [ ] Check keyboard shortcuts and VoiceOver on an iPad. When the native Mac version ships, update Keyboard Support. The 1.0 source shares board keys, Undo, Redo, and Hint across both platforms. macOS also exposes New Game, Current Games…, and Statistics… in the menu bar without assigning shortcuts. Escape also acts as the Mac cancel action during the celebration.
- [ ] Replace temporary icon previews when dedicated artwork arrives. Update image URLs, dimensions, alt text, and Twitter card sizes. Consider a smaller web export of the 2.47 MB Seriousudoku icon while retaining the original press download.
- [ ] After publication, test the two ZIP downloads, validate the live structured data, and check previews in LinkedIn, Facebook, and Messages.
- [ ] Register the domain and sitemap with Google and Bing using README.md. Check indexing and canonical selection for the guides and product pages.

Pause after each stage for review. Commit, push, and deploy only with explicit authorization.
