# Habeeb Amoo — Portfolio & Research Dossier

Formal portfolio and research dossier for **Habeeb Amoo**, Data Analyst and final-year Agricultural Economics undergraduate (500 Level) at the University of Ilorin, Nigeria.

Built with React, TypeScript, Vite, and Tailwind CSS v4.

## Overview

- **Editorial Research Design** — Light-first ivory canvas (`Source Serif 4`, `Inter`, and `IBM Plex Mono` for code/tabular data) with restrained forest-green accents and an optional dark mode toggle.
- **Featured Academic Research** — Final-year thesis dossier covering abstract, research problem, methodology, findings with explicit methodological caveats, log-linearized Cobb-Douglas specification, and a copyable `statsmodels` OLS / HC3 / VIF Python reference snippet.
- **Applied Projects** — Filterable case-study rows (`AgriTech & Econometrics`, `AI Data & QA`) structured by problem, key outcome, caveats, and tools.
- **Illustrative Model Simulator** — Interactive Cobb-Douglas production economics demonstration with assumed elasticities (explicitly labeled as pedagogical, not raw survey data), adaptive SVG yield-response curve, live-computed Pearson correlation matrix, and CSV export.
- **Experience, Education & Skills** — Formal CV-style experience ledger, University of Ilorin coursework, certifications without inflated verification claims, and a calibrated 2×2 skills matrix (`Core`, `Proficient`, `Working Knowledge`).
- **Printable Curriculum Vitae** — Modal dynamically driven by `src/data/portfolioData.ts` with dedicated `@media print` A4 formatting, Markdown/text copy, and optional direct PDF download.
- **Resilient Contact Section** — Direct copyable email, LinkedIn, GitHub, and an inquiry form supporting an optional backend endpoint with a `mailto:` + copy-message fallback.

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm run lint     # TypeScript type-check (tsc --noEmit)
npm run build    # Production build to dist/
```

## Customization & Assets

Centralized configuration lives in `src/data/portfolioData.ts`:

- `SITE_CONFIG.avatarUrl` — Set to `"/headshot.jpg"` after placing a portrait in `public/`.
- `SITE_CONFIG.resumePdfUrl` — Set to `"/Habeeb_Amoo_CV.pdf"` after placing a compiled PDF in `public/`.
- `SITE_CONFIG.contactFormEndpoint` — Add a Formspree or Web3Forms endpoint for direct form submission.
- Project `repoUrl` / `reportUrl` and certification `credentialUrl` / `period` — Populate as public repositories, papers, and verification links are published.
