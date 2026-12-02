import { BedDouble, Clock, Flame, MapPin, Waves } from 'lucide-react';
import {
  CITIES,
  type CityId,
  type ExperiencePillar,
} from '../data/vesperData';

interface HeroSwitcherProps {
  selectedCity: CityId;
  selectedPillar: ExperiencePillar;
  onSelectCity: (city: CityId) => void;
  onSelectPillar: (pillar: ExperiencePillar) => void;
}

const PILLARS: { id: ExperiencePillar; label: string; icon: typeof BedDouble }[] = [
  { id: 'suites', label: 'Suites', icon: BedDouble },
  { id: 'rooftop', label: 'Rooftop & Dining', icon: Flame },
  { id: 'bathhouse', label: 'Bathhouse', icon: Waves },
];

export function HeroSwitcher({
  selectedCity,
  selectedPillar,
  onSelectCity,
  onSelectPillar,
}: HeroSwitcherProps) {
  const activeCity = CITIES.find((c) => c.id === selectedCity) ?? CITIES[0];
  const activePillarData = activeCity.pillars[selectedPillar];

  return (
    <section id="properties" className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-xl border border-border bg-secondary">
        <div className="relative min-h-[470px] sm:min-h-[540px]">
          <img
            src="/images/hero-vesper.jpg"
            alt="Vesper House rooftop lounge and warm architectural interior at dusk"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(22, 19, 17, 0.25) 0%, rgba(22, 19, 17, 0.50) 45%, rgba(22, 19, 17, 0.92) 100%)',
            }}
          />

          <div className="relative z-10 flex min-h-[470px] flex-col justify-between p-6 sm:min-h-[540px] sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-3.5 py-1.5 text-xs font-medium text-[#f4ece3] backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-[#d97736]" aria-hidden="true" />
                <span>
                  {activeCity.city} · {activeCity.neighborhood}
                </span>
              </span>
              <span className="tabular-nums rounded-full border border-white/20 bg-black/50 px-3 py-1.5 text-xs text-[#e5d9c9] backdrop-blur-sm">
                {activeCity.address} · {activeCity.timezone}
              </span>
            </div>

            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#e89861] uppercase">
                Urban Boutique Houses
              </p>
              <h1 className="font-display text-4xl leading-[1.08] font-medium tracking-tight text-[#fdfaf5] sm:text-5xl lg:text-[3.35rem]">
                Rooms for deep rest, rooftops for open fire & late vinyl.
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-[#e8dfd4] sm:text-base">
                {activeCity.headline}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#suites"
                  className="vesper-transition inline-flex min-h-[44px] items-center rounded bg-[#d97736] px-5 text-sm font-semibold text-[#161311] hover:bg-[#e3884c]"
                >
                  Compare Suites & Slots
                </a>
                <a
                  href="#dining"
                  className="vesper-transition inline-flex min-h-[44px] items-center rounded border border-white/30 bg-black/45 px-5 text-sm font-medium text-[#fdfaf5] backdrop-blur-sm hover:bg-black/65"
                >
                  Listening Room Schedule
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive City Property + Day-to-Night Experience Switcher */}
      <div className="mt-6 rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
                1. Choose City House
              </p>
              <div
                className="mt-2.5 flex flex-wrap gap-2"
                role="group"
                aria-label="Choose Vesper House city property"
              >
                {CITIES.map((city) => {
                  const active = city.id === selectedCity;
                  return (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => onSelectCity(city.id)}
                      aria-pressed={active}
                      className={`vesper-transition min-h-[44px] rounded border px-3.5 text-sm font-medium ${
                        active
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-foreground hover:border-primary/60'
                      }`}
                    >
                      {city.city}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
                2. Day-to-Night Pillar
              </p>
              <div
                className="mt-2.5 flex flex-wrap gap-2"
                role="group"
                aria-label="Choose day to night experience pillar"
              >
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  const active = pillar.id === selectedPillar;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => onSelectPillar(pillar.id)}
                      aria-pressed={active}
                      className={`vesper-transition inline-flex min-h-[44px] items-center gap-2 rounded border px-3.5 text-sm font-medium ${
                        active
                          ? 'border-primary bg-secondary text-foreground'
                          : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
                      }`}
                    >
                      <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span>{pillar.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-border bg-background p-5 lg:col-span-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-primary uppercase">
                  {activeCity.city} · {activeCity.neighborhood}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{activePillarData.hours}</span>
                </span>
              </div>
              <h2 className="font-display text-2xl font-medium text-foreground">
                {activePillarData.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {activePillarData.summary}
              </p>
            </div>
            <p className="mt-4 border-t border-border pt-3 text-xs font-medium text-foreground">
              {activePillarData.highlight}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
