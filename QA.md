# QA Report — Vesper House

- **Rights Mode:** `INDEPENDENT_CONCEPT` (design study inspired by https://www.properhotel.com/; distinct fictional brand, original copy, local assets)
- **TypeScript & Vite Build:** PASS (`tsc -b && vite build`)
- **DesignForge Static Audit (`audit-ui.mjs`):** PASS (`20/20`, `0` findings)
- **Live Preview & Browser QA (`375px`, `768px`, `1440px`):** PASS (`0` console errors, `0` failed requests, `0px` horizontal overflow after 375px mobile header spacing fix)
- **Local Preview URL:** http://127.0.0.1:4190/
- **Reduced Motion CSS:** Verified `@media (prefers-reduced-motion: reduce)` present in compiled CSS bundle
- **Observed Evidence:** Espresso Dark + Light toggle; /images/hero-vesper.jpg verified HTTP 200; city & pillar tabs, Stay Bag item/night updates, FAQ accordion, and 375px single-row header bounds verified.
- **Release Decision:** Ready for user-approved GitHub repo & Vercel deployment.
