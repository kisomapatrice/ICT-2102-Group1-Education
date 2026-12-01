# Upgrade notes — December 2026

This replacement package is based on the previously generated Bright Future Working Website Release archive, not a fresh clone of the live GitHub repository. Existing page content, school identity, photographs and useful components were retained and refined.

## Improvements in this rebuild

- Repaired Academics and Student Life sections that had been placed after the footer; all page content now sits inside the main landmark before the footer.
- Consolidated application JavaScript into `assets/js/main.js` and removed the unused duplicate legacy script directory.
- Rebuilt mobile navigation handling, including Escape, outside-click and resize behaviour.
- Removed demonstration course/registration fee amounts that could be mistaken for actual school fees. The calculator now adds two visitor-entered values only.
- Preserved course exploration and the local-only registration validation demonstration.
- Improved CTA contrast, keyboard focus visibility, mobile spacing, media sizing and reduced-motion handling.
- Replaced unrelated sample flower video and dinosaur sound with original educational photosynthesis video and study-skills audio resources. Local media files are included.
- Kept WhatsApp enquiry forms transparent: they prepare a message for the visitor to review and send; there is no website backend or database.
- Removed the unverified founding date from homepage structured data.

## Known constraints

- School photographs remain remotely hosted; they need internet access and may be unavailable if the third-party source changes.
- Google Maps and WhatsApp require internet access and third-party services.
- Static GitHub Pages cannot securely receive or store form submissions without an external backend. Forms therefore open a WhatsApp draft rather than pretending to submit to a server.
- No live GitHub deployment was performed from this environment. The owner must upload the package and verify the published result.

## 1 December 2026 — Responsive Refinement Release 2

Follow-up refinement after review feedback: improved top announcement-bar visibility and contrast, gave the information strip a distinct teal background, and retuned responsive behaviour for phones, Android desktop-mode viewport widths, tablets, laptops and desktops. Hamburger navigation now activates through 1100px and its resize handler uses the same breakpoint. See TESTING-REPORT.md for checks and limitations.
