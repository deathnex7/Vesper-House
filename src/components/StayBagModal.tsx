import { AlertCircle, RotateCcw, X } from 'lucide-react';
import { CATALOG_ITEMS, CITIES } from '../data/vesperData';
import type { BagLineItem } from './SuiteBagSection';

interface StayBagModalProps {
  open: boolean;
  onClose: () => void;
  onResetBag: () => void;
  bag: BagLineItem[];
}

export function StayBagModal({ open, onClose, onResetBag, bag }: StayBagModalProps) {
  if (!open) return null;

  const lines = bag
    .map((entry) => {
      const item = CATALOG_ITEMS.find((i) => i.id === entry.itemId);
      return item ? { ...entry, item } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const subtotal = lines.reduce((sum, l) => sum + l.item.rateUsd * l.quantity, 0);
  const tax = Math.round(subtotal * 0.11);
  const total = subtotal + tax;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vesper-modal-title"
    >
      <div
        className="modal-rise max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-border bg-card p-6 text-foreground"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              Stay Simulation Summary
            </p>
            <h3 id="vesper-modal-title" className="mt-1 font-display text-2xl font-medium">
              Vesper House Itinerary
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close stay confirmation modal"
            className="vesper-transition inline-flex h-11 w-11 items-center justify-center rounded border border-border bg-background text-foreground hover:border-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex items-start gap-3 rounded-lg border border-primary/40 bg-secondary p-3.5 text-xs leading-relaxed text-foreground">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            <strong>Simulation Only:</strong> This is an independent boutique hotel concept
            demonstration. No real reservation, room hold, or payment processing takes place.
          </p>
        </div>

        {lines.length === 0 ? (
          <p className="py-6 text-sm text-muted-foreground">No items in your Stay Bag yet.</p>
        ) : (
          <div className="mt-5 space-y-3">
            {lines.map(({ item, quantity }) => {
              const city = CITIES.find((c) => c.id === item.cityId)?.city;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 border-b border-border/70 pb-2.5 text-sm"
                >
                  <div>
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="tabular-nums text-xs text-muted-foreground">
                      {city} · {quantity} {item.unitLabel}
                      {quantity > 1 ? 's' : ''} × ${item.rateUsd}
                    </p>
                  </div>
                  <span className="tabular-nums font-semibold text-foreground">
                    ${(item.rateUsd * quantity).toLocaleString()}
                  </span>
                </div>
              );
            })}

            <div className="flex justify-between pt-2 text-sm">
              <span className="text-muted-foreground">Hospitality Levy (11%)</span>
              <span className="tabular-nums font-medium">${tax.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-3">
              <span className="font-display text-lg font-medium">Simulated Stay Total</span>
              <span className="tabular-nums font-display text-2xl font-medium text-primary">
                ${total.toLocaleString()}
              </span>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onResetBag}
            className="vesper-transition inline-flex min-h-[44px] items-center gap-2 rounded border border-border bg-background px-4 text-sm font-medium text-foreground hover:border-primary"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset Stay Bag</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="vesper-transition inline-flex min-h-[44px] items-center rounded bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-92"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
