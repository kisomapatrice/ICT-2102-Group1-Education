# Bright Future Secondary School Website

A responsive, static eight-page website for Bright Future Secondary School, Kaliro, Uganda. The project is designed for GitHub Pages and can also be hosted on any standard static web host.

## Pages

- `index.html` — Home and school overview
- `about.html` — School identity, values and background
- `academics.html` — Learning areas, pathway tabs, self-entered UGX calculator and local-only registration validation demonstration
- `admissions.html` — Admissions guidance, FAQs and WhatsApp enquiry form
- `contact.html` — Contact details, map and WhatsApp enquiry form
- `gallery.html` — School photographs and accessible image lightbox
- `news.html` — School updates and information links
- `student-life.html` — Student development and original science video/audio learning resources

## Project structure

```text
bright-future-school/
├── index.html
├── about.html
├── academics.html
├── admissions.html
├── contact.html
├── gallery.html
├── news.html
├── student-life.html
├── robots.txt
├── sitemap.xml
├── TESTING-REPORT.md
├── README.md
├── README-UPLOAD.txt
├── UPLOAD-GUIDE.txt
├── OWNER-HANDOVER-CHECKLIST.txt
├── PHOTO-SOURCES.txt
├── UPGRADE-NOTES.md
└── assets/
    ├── css/styles.css
    ├── js/main.js
    ├── images/
    └── media/
```

## Run locally

Open `index.html` in a modern browser. For a local web-server preview, run `python -m http.server 8000` in the project folder and open `http://localhost:8000`.

## Publish with GitHub Pages

1. Extract the ZIP on your phone or computer.
2. Open the existing repository: https://github.com/kisomapatrice/ICT-2102-Group1-Education/
3. Preserve a copy of the current repository before replacing files.
4. Upload the extracted project contents to the repository root. Keep the `assets/css`, `assets/js`, `assets/images`, and `assets/media` paths exactly as shown. Do not upload the enclosing folder as an extra nested folder.
5. Commit the changes to the branch configured for GitHub Pages (the repository's existing publishing branch).
6. Wait for the GitHub Pages deployment to finish, then open https://kisomapatrice.github.io/ICT-2102-Group1-Education/ and refresh.

## Functional behaviour and important limitations

- Navigation, mobile menu, tabs, image viewer, current-year footer, calculator and form validation run in the browser.
- Admissions and contact forms validate in the browser and prepare a WhatsApp message addressed to the number already listed on the school website. The visitor must review and press Send in WhatsApp. The static website does not receive, store, or email submissions.
- The academics registration form is explicitly a validation demonstration. It does not submit learner information to the school.
- The UGX calculator adds two amounts entered by the visitor. It does not contain a school fees schedule and must not be treated as an official quote.
- The school photographs are externally hosted and credited in `PHOTO-SOURCES.txt`; they require an internet connection. The original educational video and audio assets are included locally.
- The embedded map requires internet access and a third-party map service.
- Confirm current fees, admissions availability, subject combinations, term dates, staff information and other changeable details with the school before publishing official notices.

## Accessibility and responsive design

Includes semantic page landmarks, skip links, visible keyboard focus, labelled form fields, responsive navigation, reduced-motion handling, image alternative text, and responsive media. Test with the actual target devices and browsers before public launch.

## Maintenance

Update school notices only after they are confirmed. Replace external school photographs only with images the school is authorised to publish, and update `PHOTO-SOURCES.txt` when image sources change. Keep official fees, dates, achievements and staff details out of the site until verified by the school.
