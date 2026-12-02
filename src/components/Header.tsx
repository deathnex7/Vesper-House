import { useState } from 'react';
import { Briefcase, Menu, Moon, Sun, X } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  bagCount: number;
  onOpenBag: () => void;
}

const LINKS = [
  { label: 'Properties', href: '#properties' },
  { label: 'Suites', href: '#suites' },
  { label: 'Dining', href: '#dining' },
  { label: 'Book Stay', href: '#suites' },
];

export function Header({ theme, onToggleTheme, bagCount, onOpenBag }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/94 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex min-h-[44px] items-center gap-2.5 text-foreground no-underline">
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-primary text-xs font-semibold text-primary"
          >
            V
          </span>
          <span className="font-display whitespace-nowrap text-base font-medium tracking-tight text-foreground sm:text-lg">
            Vesper House
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="vesper-transition inline-flex min-h-[44px] items-center whitespace-nowrap text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open Stay Bag (${bagCount} items)`}
            className="vesper-transition inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded border border-border bg-card px-2.5 text-xs font-medium text-foreground hover:border-primary sm:gap-2 sm:px-3.5"
          >
            <Briefcase className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="hidden sm:inline">Stay Bag</span>
            <span className="tabular-nums rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">
              {bagCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light warm paper mode' : 'Switch to espresso dark mode'}
            className="vesper-transition inline-flex h-11 w-11 items-center justify-center rounded border border-border bg-card text-foreground hover:border-primary"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={drawerOpen}
            className="vesper-transition inline-flex h-11 w-11 items-center justify-center rounded border border-border bg-card text-foreground md:hidden"
          >
            {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <nav
          aria-label="Mobile drawer"
          className="modal-rise border-t border-border bg-card px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="flex min-h-[44px] items-center rounded px-3 text-sm font-medium text-foreground hover:bg-secondary"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
