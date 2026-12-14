# Ali Faour — Engineering Portfolio

A static portfolio for operational software, connected infrastructure, field delivery, and practical AI-assisted workflows.

**Website:** [faour.dev](https://faour.dev/)

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Introduction, independently owned Gridlock product, separate Royal Gas experience, defined program outcomes, credentials, and contact. |
| `Gridlock Case Study.html` | Ali Faour's independently owned software (2024–present): product definition, architecture, and development/pilot stage. |
| `Telemetry Case Study.html` | Infrastructure architecture, manufacturer and stakeholder coordination, integration boundaries, and validation. |
| `AI Workflow Case Study.html` | RELAAM document preparation, daily AI-assisted practice, quality control, and output-based throughput evidence. |
| `ADNOC Case Study.html` | A coordinated field-delivery program and its documentation workflow. |
| `DoE LPG Case Study.html` | The 2023–2025 LPG enhancement program, illustrated with existing field and tooling artifacts. |

## Run locally

No build step or JavaScript framework is required.

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000`. The site also uses relative URLs suitable for the repository’s GitHub Pages subpath.

## Verify changes

```sh
python3 scripts/check-site.py
node --check assets/scripts/portfolio.js
node --check assets/scripts/hero-motion.js
node --check assets/scripts/hero-blueprint.js
node --check assets/scripts/project-explorer.js
node --check assets/scripts/workflow-demo.js
node --check assets/scripts/redirect.js
```

The Python check uses only the standard library. It verifies local destinations and fragments, retained anchors, HTML structure, required form fields, shared asset references, page previews, qualification wording, and legacy redirects. It makes no network requests and never submits the contact form.

Before publishing visual or interaction changes, inspect desktop and narrow layouts in both themes. Check the mobile menu by keyboard, the skip link, visible focus, native required/email validation, reduced motion, and page content with JavaScript disabled. Exercise submission states with a stubbed network response; do not send test messages to the live endpoint as part of an automated check.

## Shared implementation

- `assets/styles/portfolio.css`: colors, typography, layout, responsive navigation, focus, scrollbars, and print styles.
- `assets/styles/fonts.css` and `assets/fonts/`: local Space Grotesk, Inter, and JetBrains Mono, with license notices and provenance.
- `assets/scripts/portfolio.js`: one theme controller, mobile-menu behavior, AUH clock, scroll progress, active sections, and progressively enhanced contact submission.
- `assets/scripts/hero-motion.js`: decorative signal animation with pause/play, static reduced-motion treatment, theme adaptation, and rendering suspended outside the visible hero.
- `assets/scripts/project-explorer.js` lets visitors switch field photos and trace a fictional Gridlock inspection. The first photo and all four records remain readable without JavaScript.
- `assets/styles/hero-blueprint.css` and `assets/scripts/hero-blueprint.js`: compact illustrative engineering drawing, with optional explanations of field, infrastructure, integration, and ownership. Its explanations start closed.
- `assets/styles/workflow-demo.css` and `assets/scripts/workflow-demo.js`: an optional, manually advanced AI workflow example inside the case study. All sample records are fictional; no documents are uploaded or services called.
- `assets/scripts/redirect.js`: preserves fragments and query strings on older page URLs.
- `.nojekyll`: publishes ordinary static files with GitHub Pages.

The core content, section links, images, CV, and native form work without JavaScript. Without enhancement, the form posts directly to its existing Formspree endpoint. With JavaScript, it reports sending/success/error status, prevents concurrent sends, and preserves text when delivery cannot be confirmed. Actual email delivery depends on the configured Formspree account.

The older `.dc.html` and `Ali Faour Portfolio.html` URLs redirect to the canonical pages, with a visible link and a meta-refresh fallback. Existing case-study section anchors remain available.

The optional explorations supplement the readable case studies. Check their closed and open states, keyboard access, stage navigation, source references, and missing-document follow-up. The hero drawing settles after its short construction sequence; the workflow does not advance itself. Native page cross-fades are brief and disabled for reduced-motion preferences, with ordinary navigation in browsers without support.

## Content maintenance

Keep the website and profile’s role title, qualification, product stack, and project status aligned. [The results ledger](docs/results-ledger.md) records the scope and definition of the figures used in the site.

Gridlock is presented as **independently owned by Ali Faour, in development, with pilot preparation underway**, updated 20 October 2026. Its diagrams explain product relationships and workflows; they are not product screenshots or a production demonstration. Add actual demonstration images only when they can be accurately captioned and shared.

The DoE page retains the previously published site photo, structured tracker, and Python-generator image. Preserve their context when changing captions. The updated CV page provides a two-page résumé PDF and editable DOCX (`Ali_Faour_Resume_Corrected.pdf` / `.docx`). The existing `Ali_Faour_Resume.pdf` dossier and its `uploads/` copy retain all 23 supporting-document pages after the corrected two-page résumé. Supporting certificates and letters are preserved as issued; the résumé describes ISO/IEC 27001:2022 Lead Auditor training without claiming individual auditor registration.

## Design

See [DESIGN.md](DESIGN.md) for the shared visual direction and interaction choices. All content is authored as ordinary semantic HTML. The former exported `support.js`/`theme.js` files are not used by the current public pages.
