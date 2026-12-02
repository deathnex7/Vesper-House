import { useState } from 'react';
import { Briefcase, Check, Minus, Plus, Trash2, Volume2 } from 'lucide-react';
import { CATALOG_ITEMS, CITIES, type CityId, type SuiteOption } from '../data/vesperData';
import { SuiteDiagramSvg } from './VesperVisuals';

export interface BagLineItem {
  itemId: string;
  quantity: number;
}

interface SuiteBagSectionProps {
  selectedCity: CityId;
  bag: BagLineItem[];
  onAddToBag: (itemId: string) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveFromBag: (itemId: string) => void;
  onConfirmStay: () => void;
}

export function SuiteBagSection({
  selectedCity,
  bag,
  onAddToBag,
  onUpdateQty,
  onRemoveFromBag,
  onConfirmStay,
}: SuiteBagSectionProps) {
  const [filterScope, setFilterScope] = useState<'all' | 'city' | 'Suite' | 'Dining' | 'Bathhouse'>('all');

  const visibleItems = CATALOG_ITEMS.filter((item) => {
    if (filterScope === 'city') return item.cityId === selectedCity;
    if (filterScope === 'Suite' || filterScope === 'Dining' || filterScope === 'Bathhouse') {
      return item.category === filterScope;
    }
    return true;
  });

  const activeCityName = CITIES.find((c) => c.id === selectedCity)?.city ?? 'Lisbon';

  const bagDetails = bag
    .map((entry) => {
      const item = CATALOG_ITEMS.find((i) => i.id === entry.itemId);
      return item ? { ...entry, item } : null;
    })
    .filter((x): x is { itemId: string; quantity: number; item: SuiteOption } => x !== null);

  const subtotal = bagDetails.reduce((sum, line) => sum + line.item.rateUsd * line.quantity, 0);
  const hospitalityTax = Math.round(subtotal * 0.11);
  const grandTotal = subtotal + hospitalityTax;

  return (
    <section id="suites" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-5 border-b border-border pb-6 md:flex-row md:items-end">
        <div className="max-w-xl space-y-2">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
            Suite Comparison & Stay Bag
          </p>
          <h2 className="font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            Pair soundproofed suites with rooftop tables & thermal slots.
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Compare square footage, acoustic ratings, and room schematics, then build your Stay Bag
            persisted across refreshes.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter suites and slots">
          {[
            { id: 'all', label: 'All Houses' },
            { id: 'city', label: `${activeCityName} Only` },
            { id: 'Suite', label: 'Suites' },
            { id: 'Dining', label: 'Rooftop Dining' },
            { id: 'Bathhouse', label: 'Bathhouse' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterScope(tab.id as typeof filterScope)}
              aria-pressed={filterScope === tab.id}
              className={`vesper-transition min-h-[44px] rounded border px-3.5 text-xs font-medium sm:text-sm ${
                filterScope === tab.id
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-foreground hover:border-primary/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Left: Comparison Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          {visibleItems.map((item) => {
            const cityLabel = CITIES.find((c) => c.id === item.cityId)?.city ?? item.cityId;
            const inBag = bag.find((b) => b.itemId === item.id);

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-border bg-card p-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded bg-secondary px-2 py-0.5 text-[11px] font-medium text-primary">
                        {cityLabel} · {item.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-xl font-medium text-foreground">
                        {item.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="tabular-nums font-display text-xl font-medium text-foreground">
                        ${item.rateUsd}
                      </p>
                      <p className="text-[11px] text-muted-foreground">per {item.unitLabel}</p>
                    </div>
                  </div>

                  <SuiteDiagramSvg type={item.diagramType} title={item.name} />

                  <div className="flex flex-wrap items-center justify-between gap-2 border-y border-border py-2.5 text-xs text-muted-foreground">
                    <span className="tabular-nums font-medium text-foreground">
                      {item.sqft} sq ft · {item.bedOrCapacity}
                    </span>
                    <span className="inline-flex items-center gap-1 text-primary">
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.acousticRating}
                    </span>
                  </div>

                  <ul className="space-y-1.5 text-xs text-muted-foreground">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-2">
                  <button
                    type="button"
                    onClick={() => onAddToBag(item.id)}
                    className={`vesper-transition inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded px-4 text-sm font-medium ${
                      inBag
                        ? 'border border-primary bg-secondary text-foreground hover:bg-accent'
                        : 'bg-primary text-primary-foreground hover:opacity-92'
                    }`}
                  >
                    {inBag ? (
                      <>
                        <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                        <span>Add Another {item.unitLabel} ({inBag.quantity} in bag)</span>
                      </>
                    ) : (
                      <span>Add to Stay Bag</span>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Right: Persistent Stay Bag */}
        <aside
          aria-label="Saved Stay Bag"
          className="flex h-fit flex-col justify-between rounded-xl border border-border bg-card p-6 lg:sticky lg:top-24 lg:col-span-4"
        >
          <div>
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" aria-hidden="true" />
                <h3 className="font-display text-xl font-medium text-foreground">Saved Stay Bag</h3>
              </div>
              <span className="tabular-nums rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-foreground">
                {bagDetails.reduce((s, b) => s + b.quantity, 0)} units
              </span>
            </div>

            {bagDetails.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                Your Stay Bag is empty. Add a suite, rooftop dining table, or thermal bathhouse pass
                to assemble an itinerary.
              </p>
            ) : (
              <ul className="mt-4 space-y-4">
                {bagDetails.map(({ item, quantity }) => {
                  const cityLabel = CITIES.find((c) => c.id === item.cityId)?.city;
                  return (
                    <li
                      key={item.id}
                      className="rounded-lg border border-border bg-background p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-medium text-primary">
                            {cityLabel} · {item.category}
                          </p>
                          <p className="text-sm font-medium text-foreground">{item.name}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveFromBag(item.id)}
                          aria-label={`Remove ${item.name} from stay bag`}
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded border border-transparent text-muted-foreground hover:border-border hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease ${item.unitLabel}s for ${item.name}`}
                            className="inline-flex h-11 w-11 items-center justify-center rounded border border-border bg-card text-foreground"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums min-w-[4.2rem] text-center text-xs font-medium text-foreground">
                            {quantity} {item.unitLabel}
                            {quantity > 1 ? 's' : ''}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase ${item.unitLabel}s for ${item.name}`}
                            className="inline-flex h-11 w-11 items-center justify-center rounded border border-border bg-card text-foreground"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="tabular-nums text-sm font-semibold text-foreground">
                          ${(item.rateUsd * quantity).toLocaleString()}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="mt-6 border-t border-border pt-4">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="tabular-nums font-medium text-foreground">
                  ${subtotal.toLocaleString()}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">City & Hospitality Levy (11%)</dt>
                <dd className="tabular-nums font-medium text-foreground">
                  ${hospitalityTax.toLocaleString()}
                </dd>
              </div>
              <div className="flex justify-between border-t border-border pt-2.5">
                <dt className="font-display text-base font-medium text-foreground">Estimated Total</dt>
                <dd className="tabular-nums font-display text-xl font-medium text-foreground">
                  ${grandTotal.toLocaleString()}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              disabled={bagDetails.length === 0}
              onClick={onConfirmStay}
              className="vesper-transition mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-92 disabled:opacity-45"
            >
              Simulate Stay Confirmation
            </button>
            <p className="mt-2 text-center text-[11px] text-muted-foreground">
              Saved locally under <code>vesper_house_v1</code> · Simulation only.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
