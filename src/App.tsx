import { useEffect, useState } from 'react';
import { type CityId, type ExperiencePillar } from './data/vesperData';
import { Header } from './components/Header';
import { HeroSwitcher } from './components/HeroSwitcher';
import { SuiteBagSection, type BagLineItem } from './components/SuiteBagSection';
import { CultureFaqSection } from './components/CultureFaqSection';
import { StayBagModal } from './components/StayBagModal';

const STORAGE_KEY = 'vesper_house_v1';

interface PersistedVesperState {
  theme: 'light' | 'dark';
  selectedCity: CityId;
  selectedPillar: ExperiencePillar;
  bag: BagLineItem[];
}

const DEFAULT_STATE: PersistedVesperState = {
  theme: 'dark',
  selectedCity: 'lisbon',
  selectedPillar: 'suites',
  bag: [
    { itemId: 'lisbon-corner-loft', quantity: 3 },
    { itemId: 'rooftop-chefs-table', quantity: 2 },
  ],
};

function loadState(): PersistedVesperState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedVesperState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      bag: Array.isArray(parsed.bag) ? parsed.bag : DEFAULT_STATE.bag,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function App() {
  const [state, setState] = useState<PersistedVesperState>(loadState);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const handleAddToBag = (itemId: string) => {
    setState((prev) => {
      const existing = prev.bag.find((b) => b.itemId === itemId);
      if (existing) {
        return {
          ...prev,
          bag: prev.bag.map((b) =>
            b.itemId === itemId ? { ...b, quantity: b.quantity + 1 } : b
          ),
        };
      }
      return {
        ...prev,
        bag: [...prev.bag, { itemId, quantity: 1 }],
      };
    });
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      bag: prev.bag
        .map((b) => (b.itemId === itemId ? { ...b, quantity: b.quantity + delta } : b))
        .filter((b) => b.quantity > 0),
    }));
  };

  const handleRemoveFromBag = (itemId: string) => {
    setState((prev) => ({
      ...prev,
      bag: prev.bag.filter((b) => b.itemId !== itemId),
    }));
  };

  const handleResetBag = () => {
    setState(DEFAULT_STATE);
    setModalOpen(false);
  };

  const totalUnits = state.bag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <Header
        theme={state.theme}
        onToggleTheme={() =>
          setState((prev) => ({
            ...prev,
            theme: prev.theme === 'dark' ? 'light' : 'dark',
          }))
        }
        bagCount={totalUnits}
        onOpenBag={() => setModalOpen(true)}
      />

      <main>
        <HeroSwitcher
          selectedCity={state.selectedCity}
          selectedPillar={state.selectedPillar}
          onSelectCity={(selectedCity) => setState((prev) => ({ ...prev, selectedCity }))}
          onSelectPillar={(selectedPillar) => setState((prev) => ({ ...prev, selectedPillar }))}
        />

        <SuiteBagSection
          selectedCity={state.selectedCity}
          bag={state.bag}
          onAddToBag={handleAddToBag}
          onUpdateQty={handleUpdateQty}
          onRemoveFromBag={handleRemoveFromBag}
          onConfirmStay={() => setModalOpen(true)}
        />

        <CultureFaqSection selectedCity={state.selectedCity} />
      </main>

      <footer className="border-t border-border bg-card py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-base font-medium text-foreground">Vesper House</p>
            <p className="mt-1">
              Independent Urban Hospitality Concept · Lisbon · Mexico City · Austin · Tokyo
            </p>
          </div>
          <p className="max-w-md text-left sm:text-right">
            Original conceptual showcase inspired by design-led urban hotels. All Stay Bag items
            and totals are simulated locally under <code>vesper_house_v1</code>.
          </p>
        </div>
      </footer>

      <StayBagModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onResetBag={handleResetBag}
        bag={state.bag}
      />
    </div>
  );
}

export default App;
