import type { CityId, SuiteOption } from '../data/vesperData';

export function SuiteDiagramSvg({
  type,
  title,
}: {
  type: SuiteOption['diagramType'];
  title: string;
}) {
  return (
    <svg
      viewBox="0 0 320 140"
      className="h-32 w-full rounded border border-border bg-background/70 text-foreground"
      role="img"
      aria-label={`Architectural schematic for ${title}`}
    >
      <defs>
        <pattern id={`vgrid-${type}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M 16 0 L 0 0 0 16"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.06"
            strokeWidth="0.7"
          />
        </pattern>
      </defs>
      <rect width="320" height="140" fill={`url(#vgrid-${type})`} />

      {type === 'corner-loft' && (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <rect x="28" y="20" width="264" height="100" fill="var(--card)" fillOpacity="0.8" />
          <line x1="158" y1="20" x2="158" y2="88" strokeOpacity="0.45" />
          <rect x="44" y="34" width="64" height="52" strokeOpacity="0.7" />
          <rect x="176" y="34" width="98" height="38" strokeOpacity="0.55" />
          {/* Turntable acoustic console */}
          <circle cx="242" cy="98" r="10" stroke="var(--primary)" strokeWidth="1.4" />
          <circle cx="242" cy="98" r="2.5" fill="var(--primary)" stroke="none" />
          <text x="44" y="106" fill="currentColor" fillOpacity="0.7" stroke="none" fontSize="7.5">
            KING SLEEPING BAY
          </text>
          <text x="176" y="101" fill="var(--primary)" stroke="none" fontSize="7.5">
            HI-FI DECK
          </text>
        </g>
      )}

      {type === 'terrace-king' && (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <rect x="24" y="20" width="178" height="100" fill="var(--card)" fillOpacity="0.85" />
          <rect
            x="202"
            y="20"
            width="94"
            height="100"
            fill="var(--primary)"
            fillOpacity="0.12"
            strokeDasharray="3 2"
          />
          <rect x="40" y="36" width="66" height="54" strokeOpacity="0.7" />
          <rect x="122" y="36" width="58" height="36" rx="6" strokeOpacity="0.6" />
          <text x="128" y="57" fill="currentColor" fillOpacity="0.68" stroke="none" fontSize="7">
            SOAK TUB
          </text>
          <text x="216" y="72" fill="var(--primary)" stroke="none" fontSize="7.5">
            TERRACE
          </text>
        </g>
      )}

      {type === 'rooftop-table' && (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <rect x="28" y="24" width="264" height="92" fill="var(--card)" fillOpacity="0.8" />
          <rect x="52" y="44" width="144" height="24" fill="var(--primary)" fillOpacity="0.18" />
          <circle cx="72" cy="84" r="6" strokeOpacity="0.7" />
          <circle cx="102" cy="84" r="6" strokeOpacity="0.7" />
          <circle cx="132" cy="84" r="6" strokeOpacity="0.7" />
          <circle cx="162" cy="84" r="6" strokeOpacity="0.7" />
          <rect x="218" y="40" width="52" height="58" strokeOpacity="0.55" />
          <text x="68" y="59" fill="currentColor" fillOpacity="0.8" stroke="none" fontSize="7.5">
            OPEN-FIRE CHEF HEARTH
          </text>
          <text x="224" y="72" fill="var(--primary)" stroke="none" fontSize="7">
            VINYL BOOTH
          </text>
        </g>
      )}

      {type === 'thermal-circuit' && (
        <g stroke="currentColor" strokeWidth="1.2" fill="none">
          <rect x="28" y="22" width="264" height="96" fill="var(--card)" fillOpacity="0.8" />
          <rect x="44" y="36" width="96" height="68" fill="var(--primary)" fillOpacity="0.16" />
          <rect x="154" y="36" width="58" height="68" strokeOpacity="0.65" />
          <circle cx="250" cy="70" r="22" stroke="var(--primary)" strokeOpacity="0.75" />
          <text x="58" y="73" fill="currentColor" fillOpacity="0.8" stroke="none" fontSize="7.5">
            WARM CISTERN
          </text>
          <text x="163" y="73" fill="currentColor" fillOpacity="0.7" stroke="none" fontSize="7">
            SAUNA
          </text>
          <text x="234" y="73" fill="var(--primary)" stroke="none" fontSize="7">
            PLUNGE
          </text>
        </g>
      )}
    </svg>
  );
}

export function NeighborhoodMapSvg({ cityId, cityName }: { cityId: CityId; cityName: string }) {
  return (
    <svg
      viewBox="0 0 360 190"
      className="h-44 w-full rounded-lg border border-border bg-background text-foreground"
      role="img"
      aria-label={`Neighborhood walking map around Vesper House ${cityName}`}
    >
      <rect width="360" height="190" fill="var(--background)" />
      {/* Urban blocks */}
      <g stroke="currentColor" strokeOpacity="0.14" strokeWidth="1.2" fill="var(--card)">
        <rect x="22" y="20" width="76" height="48" rx="3" />
        <rect x="114" y="20" width="92" height="48" rx="3" />
        <rect x="222" y="20" width="112" height="48" rx="3" />
        <rect x="22" y="84" width="76" height="44" rx="3" />
        <rect x="114" y="84" width="92" height="44" rx="3" />
        <rect x="222" y="84" width="112" height="44" rx="3" />
        <rect x="22" y="142" width="184" height="30" rx="3" />
        <rect x="222" y="142" width="112" height="30" rx="3" />
      </g>

      {/* Avenue highlight */}
      <line
        x1="106"
        y1="10"
        x2="106"
        y2="180"
        stroke="var(--primary)"
        strokeOpacity="0.35"
        strokeWidth="3"
      />
      <line
        x1="16"
        y1="76"
        x2="344"
        y2="76"
        stroke="var(--primary)"
        strokeOpacity="0.35"
        strokeWidth="3"
      />

      {/* Walking pins */}
      <g fill="var(--primary)">
        <circle cx="106" cy="76" r="7" />
        <circle cx="106" cy="76" r="13" fill="none" stroke="var(--primary)" strokeOpacity="0.5" />
      </g>
      <circle cx="248" cy="44" r="4" fill="currentColor" fillOpacity="0.7" />
      <circle cx="58" cy="110" r="4" fill="currentColor" fillOpacity="0.7" />
      <circle cx="292" cy="112" r="4" fill="currentColor" fillOpacity="0.7" />

      <text x="122" y="72" fill="var(--primary)" fontSize="8.5" fontWeight="600">
        VESPER HOUSE · {cityName.toUpperCase()}
      </text>
      <text x="24" y="160" fill="currentColor" fillOpacity="0.65" fontSize="7.5">
        {cityId === 'lisbon' && '3–8 MIN WALK · BOTANICAL GARDEN & MIRADOURO'}
        {cityId === 'mexico-city' && '4–9 MIN WALK · PLAZA RÍO DE JANEIRO & MERCADO'}
        {cityId === 'austin' && '6–12 MIN · LAKE TRAIL & BARTON SPRINGS'}
        {cityId === 'tokyo' && '2–7 MIN WALK · YOYOGI PARK & KISSA CORRIDOR'}
      </text>
    </svg>
  );
}
