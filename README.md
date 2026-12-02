# Vesper House

**Classification:** `INDEPENDENT_CONCEPT` (Original Urban Boutique Hospitality Concept)

## Brief
Vesper House is a design-led urban boutique hotel platform spanning **Lisbon**, **Mexico City**, **Austin**, and **Tokyo**, combining soundproofed suites with rooftop wood-fired dining, vinyl listening rooms, and subterranean bathhouses. Built with an Espresso Dark Warm Paper default (`#161311` background, `#211c18` card, `#d97736` amber-terracotta accent) and a full Light `:root` Warm Paper toggle, pairing `Fraunces` display typography with `DM Sans`.

### Architectural & UX Improvements
- Single-row compact sticky header (`Properties`, `Suites`, `Dining`, `Book Stay`) with Stay Bag badge, theme toggle, and mobile drawer (`>= 44px` touch targets), eliminating multi-tier header bloat and bottom cookie occlusion.
- Full-bleed `/images/hero-vesper.jpg` hero paired with an interactive **City Property × Day-to-Night Experience Switcher** (`Suites`, `Rooftop & Dining`, `Bathhouse`).
- **Suite Comparison & Saved Stay Bag** supporting suite nights, rooftop hearth dining seats, and twilight bathhouse passes with live quantity steppers, itemized totals in `tabular-nums`, `localStorage` persistence (`vesper_house_v1`), and a simulation-only Stay Confirmation modal.
- **Neighborhood Guide & Listening Room Schedule** interactive tabs with bespoke walking maps, plus an accessible FAQ accordion.

## Asset & Rights Manifest
- `public/images/hero-vesper.jpg`: Local hero image asset provided in project directory.
- Suite schematics & neighborhood maps (`src/components/VesperVisuals.tsx`): Original bespoke inline SVG diagrams.
- Icons: `lucide-react` MIT-licensed SVG icon set.
- Fonts: Google Fonts (`Fraunces`, `DM Sans`).
- Brand, house addresses, schedules, and rates are original conceptual creations; no real bookings or payments occur.
