import { useState } from 'react';
import { ChevronDown, Disc3, Footprints } from 'lucide-react';
import { CITIES, FAQS, type CityId } from '../data/vesperData';
import { NeighborhoodMapSvg } from './VesperVisuals';

interface CultureFaqSectionProps {
  selectedCity: CityId;
}

export function CultureFaqSection({ selectedCity }: CultureFaqSectionProps) {
  const [activeTab, setActiveTab] = useState<'guide' | 'vinyl'>('guide');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const city = CITIES.find((c) => c.id === selectedCity) ?? CITIES[0];

  return (
    <section id="dining" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Neighborhood Guide & Listening Room Schedule Tabs */}
        <div className="rounded-xl border border-border bg-card p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                {city.city} House Culture
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium text-foreground">
                Neighborhood Guide & Listening Room
              </h2>
            </div>

            <div className="flex gap-2" role="tablist" aria-label="House culture tabs">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'guide'}
                onClick={() => setActiveTab('guide')}
                className={`vesper-transition inline-flex min-h-[44px] items-center gap-2 rounded border px-3.5 text-xs font-medium sm:text-sm ${
                  activeTab === 'guide'
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-foreground hover:border-primary/50'
                }`}
              >
                <Footprints className="h-4 w-4" aria-hidden="true" />
                <span>Neighborhood</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'vinyl'}
                onClick={() => setActiveTab('vinyl')}
                className={`vesper-transition inline-flex min-h-[44px] items-center gap-2 rounded border px-3.5 text-xs font-medium sm:text-sm ${
                  activeTab === 'vinyl'
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-foreground hover:border-primary/50'
                }`}
              >
                <Disc3 className="h-4 w-4" aria-hidden="true" />
                <span>Vinyl Schedule</span>
              </button>
            </div>
          </div>

          {activeTab === 'guide' ? (
            <div className="mt-5 space-y-4">
              <NeighborhoodMapSvg cityId={city.id} cityName={city.city} />
              <div className="grid gap-3 sm:grid-cols-3">
                {city.walkSpots.map((spot) => (
                  <div
                    key={spot.name}
                    className="rounded-lg border border-border bg-background p-3.5"
                  >
                    <p className="tabular-nums text-[11px] font-semibold text-primary uppercase">
                      {spot.distance}
                    </p>
                    <h3 className="mt-1 font-display text-base font-medium text-foreground">
                      {spot.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {spot.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              <p className="text-sm text-muted-foreground">
                Every Vesper House listening bar runs dual custom horn speakers and rotary mixers.
                Upcoming selectors in <strong className="text-foreground">{city.neighborhood}</strong>:
              </p>
              <div className="divide-y divide-border rounded-lg border border-border bg-background">
                {city.vinylSchedule.map((slot) => (
                  <div
                    key={`${slot.day}-${slot.selector}`}
                    className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/50 bg-secondary text-xs font-semibold text-primary">
                        {slot.day}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-medium text-foreground">
                          {slot.selector}
                        </h3>
                        <p className="text-xs text-muted-foreground">{slot.genre}</p>
                      </div>
                    </div>
                    <span className="tabular-nums rounded border border-border bg-card px-2.5 py-1 text-xs font-medium text-foreground">
                      {slot.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: FAQ Accordion */}
        <div className="rounded-xl border border-border bg-card p-6 lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
            House Notes
          </p>
          <h2 className="mt-1 font-display text-2xl font-medium text-foreground">
            Frequently Asked Questions
          </h2>

          <div className="mt-5 divide-y divide-border rounded-lg border border-border bg-background">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="flex min-h-[48px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-foreground hover:bg-secondary/40"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`vesper-transition h-4 w-4 shrink-0 text-primary ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-xs leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
