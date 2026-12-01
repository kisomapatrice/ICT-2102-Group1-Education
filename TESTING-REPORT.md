# Testing report — Bright Future Secondary School website

## Project inspection

- Starting point: the recovered `Bright_Future_Working_Website_Release.zip` from the user's previous project files.
- Compared the package structure and page content with the public GitHub repository and the currently published GitHub Pages site.
- Retained the eight existing page identities, the existing school details, credited school event photographs and useful content.
- The untouched recovered source archive remains separately preserved; this replacement package does not overwrite it or publish to GitHub.

## Checks completed

| Check | Result | Method |
|---|---|---|
| Eight required HTML pages present | PASS | File inventory |
| One main landmark and one footer per page | PASS | HTML parser inspection |
| Footer after all page content | PASS | HTML structure inspection |
| No page sections after footer | PASS | HTML structure inspection |
| Shared navigation on all eight pages | PASS | Compared all eight navigation link sets |
| Active navigation item matches current page | PASS | HTML attribute inspection |
| Shared stylesheet and one application script per page | PASS | Local reference inspection |
| Internal page links and fragment targets | PASS | Local link/anchor validation |
| Local asset references exist | PASS | Filesystem reference validation |
| Image alternative text | PASS | HTML inspection |
| Duplicate IDs | PASS | HTML inspection |
| JavaScript syntax | PASS | `node --check assets/js/main.js` |
| Educational video asset | PASS | `ffprobe`: H.264 video, 1280×720, AAC audio, 20 seconds |
| Study-skills audio asset | PASS | `ffprobe`: MP3, mono, 22.05 kHz, about 24 seconds |
| School photo source availability | PARTIAL PASS | Existing WordPress Campus Connect image URLs were opened and visually confirmed; they remain externally hosted |
| ZIP archive integrity | PASS | `zipfile.testzip()` |

## Features included in the package

- Responsive eight-page navigation and mobile menu logic.
- Admissions and contact forms with browser validation and WhatsApp message preparation.
- Learning-area explorer and pathway tabs.
- User-entered two-value UGX calculator; no official fee values are embedded.
- Local-only student registration validation demonstration.
- Gallery lightbox.
- Original educational photosynthesis video with narration and original study-skills audio.
- Accessible focus states, skip links, reduced-motion handling and mobile layout adjustments.

## Important limitations

1. This is a static GitHub Pages website. The enquiry forms do not save or deliver information to a school database; they prepare a WhatsApp draft for the visitor to review and send.
2. The student registration form is a local validation demonstration only. It does not submit applications.
3. The school photographs are externally hosted. They require internet access and continued availability of the original source. The school should confirm publication permission, particularly for identifiable learners, before official public use.
4. The map and WhatsApp actions require internet access and third-party services.
5. Browser automation could not be run in this build environment: the browser runtime blocked both local-file and localhost navigation. Therefore, interactive behaviour has been checked by source inspection and syntax/static validation, not claimed as end-to-end browser-tested. The owner should perform the manual device checks after uploading.
6. No GitHub files were changed and no deployment was triggered. The user will upload this ZIP manually.

## Manual checks after upload

- Open all eight pages on an Android phone and desktop browser.
- Test opening/closing the mobile menu, including Escape and tapping a navigation link.
- Switch both academic pathway tabs.
- Enter two values in the calculator and check their sum.
- Submit the academics demonstration form with valid and invalid values.
- Open and close several gallery images.
- Play the photosynthesis video and study-skills audio.
- Test admissions and contact forms, then verify that WhatsApp opens a draft addressed to the school's listed number. Do not send test messages unless intended.
- Confirm the school photographs and map load on mobile data or Wi-Fi.
