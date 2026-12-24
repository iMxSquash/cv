# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Certifications: `cv_certifications` table, `/admin/certifications` form, website list and printable resume list with verification links.
- Project showcase grouped by category on the website (`cv_projects.category`).
- "PDF resume" link in the top capsule menu.
- English headline (`cv_profile.headline_en`).
- Printable resume: one contact block (email, phone, age, address, portfolio and social links), skills and tools listed by category in the left column, work missions as dashes under each experience, a projects section before the education, and an "alternance" mention on the work-study roles. Navigo, remote work and French are left off the sheet.
- `cv_projects` table (RLS, `/admin/projects` form) and a `soft` skill category. Soft skills are printed only: the website, its structured data and `llms.txt` leave them out.
- Optional `BIRTH_DATE` environment variable: the age printed on `/print` is computed from it server-side, so the birth date is never stored in the public `cv_*` tables.
- `claude` icon key (Claude spark logo) available for tools in the admin and the CV.
- Printable resume skills adapt to their content: each category's width follows its number of skills, tiles wrap to fit, and a category without skills (or the whole section) is not printed.
- Portfolio link (elwen.dev) at the top of the links group in the printable A4 resume, so the PDF points back to the portfolio.
- Internal linking with the elwen.dev portfolio: a crawlable "Portfolio" link in the footer and in `/llms.txt`.
- SEO and GEO: the `Person` shares its `@id` with the elwen.dev portfolio (and lists it in `sameAs`) so engines see one identity across both sites; `WebSite` entity linked from the `ProfilePage` JSON-LD, experience descriptions in `/llms.txt`, and optional Google and Bing ownership meta tags (`GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION`).
- Availability title typed along a long curve: letters appear one by one on scroll while the camera keeps the letter being written at the center of the view, horizontally and vertically, then pulls back to frame the whole sentence (effect "Path text camera" of madewithgsap, plus the final pull-back). The orb is gone as soon as the section above ends, stays out while the sentence is typed, then appears at once, without animation, as a small full stop right after the last letter, just before the pull-back. It replaces the sentence sliding along the curve.
- Experiences journey text reveal: each step rises letter by letter in a slanted wave inside its own mask while the previous one leaves upward, replacing the fades (pattern "Up & Down" of madewithgsap).
- Wave page transition for section links: the orb flows out of the screen past the bottom-right corner, a wave made of its own gradient (same shader and grain, snapshotted by the WebGL scene) grows from there and covers the page, the section's name is spelled out, then a second wave sweeps the cover away while the orb flows in from the top-left. Skipped under reduced motion and for the current section.
- The WebGL orb becomes the page's protagonist, drawn as 2D metaballs that split and merge like drops: the hero monogram collapses into it; it splits in two three times, spins back together and swells until it covers the whole screen, then a lining circle hollows it out until it is gone, uncovering the word through that same circle, while the rest of the line rides in from the right and carries it along (the opening quote mark and the author rise in as it arrives, the first word only ripples once picked up); it shows up again only as the quote's full stop, drifts down the right of the about text, then glides to the middle of the screen and stretches into a full-width bar that splits into the experiences side panels. In the skills section it bursts into a cloud of dots shaped by the group on screen (a grid for design, a rolling wave for development, a torus for tools) before gathering back; in the infos section it sits in the middle of three rings of text (languages, mobility, availability) turning in alternate directions. It lands on the section titles as their full stop before trailing the closing sentence and opening the footer card. Gradient dots stand in for it without motion or WebGL. The hero gradient is now clipped to its frame on a transparent canvas.
- Gradient footer: a drifting arch of layered CSS gradients rises behind a giant name fitted to the page width, the contact block fades up on scroll and links get a slide-through underline. No WebGL, static under reduced motion.
- English version of the resume at `/en` (home, printable A4 page, legal notice, 404, `llms.txt`, Open Graph image), with nullable `*_en` columns in the `cv_*` tables that fall back to French, a typed message dictionary, hreflang alternates in metadata and sitemap and a FR/EN link in the top capsule. The `/admin` forms edit the English fields next to the French ones.
- Per-request nonce Content-Security-Policy set by the proxy (scripts via nonce and `strict-dynamic`, images and network limited to the site and Supabase), with unit tests.

- Next.js 16 project setup with TypeScript, Tailwind v4, ESLint, Prettier and Vitest.
- GSAP, Lenis, three.js, Supabase and Zod dependencies.
- Baseline security headers, including `frame-ancestors` for the elwen.dev portfolio embed.
- Project documentation, Claude Code skills, roadmap (`TODO.md`) and GitHub repository templates.
- Supabase schema for the resume (`cv_*` tables with row level security, `cv-assets` storage bucket) and initial content seeded from the Figma resume.
- Typed public Supabase client and `getCv()` loader; the home page now renders the profile from the database.
- Formatting helpers for the about text keywords and French date ranges, with unit tests.
- Design system from the Figma resume: color tokens with light and dark section themes, Outfit and DM Sans fonts, fluid type scale, skip link and focus styles.
- Base UI components (badge, card, skill chip, icons, flags) and a first server-rendered version of every resume section.
- Closing "next" section with an email call to action, and a site footer with contact links and a legal notice link.
- Legal notice page (`/mentions-legales`) and a custom 404 page.
- Machine-readable `<time>` dates on experiences and education.
- Scroll engine: a single Lenis smooth scroll driven by the GSAP ticker (native scroll under reduced motion), with trigger refresh once fonts and images are loaded.
- Side section navigation (scroll indicator) and a top capsule menu that hides while scrolling down; both follow the light or dark theme of the section on screen.
- WebGL background scene (three.js, single renderer on the GSAP ticker, lazy-loaded after first paint): animated mesh gradient in the hero with a luminance cap that keeps the text contrast, and a 3D "EC" monogram modelled in Blender that turns towards the pointer. Static frame under reduced motion, CSS gradient fallback without WebGL 2 or after a context loss.
- Intro loader that draws the "EC" monogram then wipes away, in pure CSS (1.4 s), played once per session and never without JS or under reduced motion.
- Pinned hero scene: a rounded frame over the WebGL gradient where the name splits apart and fades while the 3D monogram grows to the center. Stays in flow, without pin, under reduced motion or without JS.
- Manifesto scene: the quote crosses a pinned stage as one giant rippling line, then the about text lights up word by word as it scrolls into view.
- Experiences scene: the journey told one step at a time (roles and degrees in chronological order) between two gradient panels, then the detail cards rise into view.
- Skills scene (from 900 px wide): every skill and tool on one wheel, a ratchet turning one click per 250 px scrolled (a new gesture clicks at once, so a soft tick moves it, and a fast scroll goes on as far as it is pushed; keys and swipes click once), while a still orb on the right morphs into the logo of the item facing it (the logo's alpha becomes a signed distance field, so the outline moves continuously from the round orb to the logo). Smaller screens and reduced motion keep the grid.
- Optional flat logo (PNG, WebP, JPEG or AVIF, no SVG) on skills and tools in `/admin`, used as the orb's shape (`cv_skills.logo_url`, `cv_tools.logo_url`).
- Infos bento (availability, languages, mobility) whose tiles rise into view one after the other.
- Closing scene: the availability sentence travels along a gradient curve until it settles in the middle, trailed by a glowing WebGL orb, before the email call to action and the footer.
- Printable A4 version (`/print`, not indexed) laid out as the Figma resume from the same data, exactly one page, and a "Télécharger le CV (PDF)" button in the footer that opens it with the print dialog.
- Backoffice (`/admin`, not indexed, never framed cross-origin): Supabase sign-in, one page per resume entity (profile, experiences, education, skills, tools, languages, links, mobility) with create and edit forms, reordering, visibility toggle and confirmed deletion. Server-side validation with Zod schemas mirroring the database constraints.
- Avatar and logo uploads (PNG, JPEG, WebP or AVIF, 5 MB, checked by magic bytes): logos on the experience and education cards of the resume and the A4 version, avatar in the hero corner, the footer and the A4 sidebar, once uploaded.
- SEO and GEO: page metadata, canonical URLs, Open Graph and Twitter cards generated from the Supabase profile, a 1200×630 Open Graph image, `ProfilePage` + `Person` JSON-LD, `sitemap.xml`, `robots.txt` (blocks `/admin` and `/print`, allows AI crawlers), a Markdown `/llms.txt` of the whole resume, and the last update date in the footer.

### Changed

- Experience cards now display the job title before the company name.
- Printable resume: tighter sidebar, quote and freeCodeCamp row removed from the sheet, and "Éducation" renamed "Formation".
- Theme moves to a navy, mint and periwinkle palette with a soft off-white instead of pure white. The hero background and the orb share one fluid mesh gradient with a static film grain and no luminance cap; the experiences side panels are the orb split in two with that same gradient (no dedicated panel gradient). The top capsule sits lower.
- Pages are rendered per request (required by the nonce CSP); the resume reads are cached with the `cv` tag and dropped by every `/admin` write, with a daily expiry as a safety net. The "Actuel" badge is now always current.

### Fixed

- Empty "Design" heading in the skills section when rendered without motion.
- The tools section of the printable resume no longer spills onto a second page: the last timeline section has no bottom padding.
- Line breaks typed in the admin about text are kept on the page and in the printable resume.
- The hero gradient kept the shrunken frame size after jumping back to the hero through an anchor: the frame is now measured on the ticker, after the scrubbed timeline has rendered.
