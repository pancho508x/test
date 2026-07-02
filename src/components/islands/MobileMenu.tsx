import { useEffect, useId, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

import type { NavigationLink } from '@/data/types';
import { trackEvent } from '@/lib/analytics';

type MobileMenuProps = {
  items: readonly NavigationLink[];
  pathname?: string;
};

export default function MobileMenu({ items, pathname = '/' }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstLinkRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-menu-panel"
        aria-label={isOpen ? 'Cerrar menu' : 'Abrir menu'}
        className="inline-flex items-center justify-center rounded-full border border-[var(--color-line)] bg-[color:var(--color-surface)] p-3 text-[color:var(--color-charcoal)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--color-charcoal)]"
        onClick={() => {
          setIsOpen((currentValue) => {
            const nextValue = !currentValue;
            trackEvent('menu_toggle', { state: nextValue ? 'open' : 'close' });
            return nextValue;
          });
        }}
      >
        {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
      </button>

      {isOpen ? (
        <div
          className="fixed inset-0 z-50 bg-[color:rgba(30,27,24,0.35)] backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            id="mobile-menu-panel"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="ml-auto flex h-full w-[min(22rem,86vw)] flex-col border-l border-[var(--color-line)] bg-[color:var(--color-bone)] p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <p id={titleId} className="font-[var(--font-display)] text-2xl text-[color:var(--color-charcoal)]">
                Menu
              </p>
              <button
                type="button"
                aria-label="Cerrar menu"
                className="inline-flex items-center justify-center rounded-full border border-[var(--color-line)] bg-[color:var(--color-surface)] p-3 text-[color:var(--color-charcoal)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--color-charcoal)]"
                  onClick={() => {
                    setIsOpen(false);
                    trackEvent('menu_toggle', { state: 'close' });
                  }}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Navegacion movil" className="mt-8">
              <ul className="space-y-3">
                {items.map((item, index) => {
                  const isCurrent = pathname === item.href;

                  return (
                    <li key={item.href}>
                      <a
                        ref={index === 0 ? firstLinkRef : null}
                        href={item.href}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`flex items-center justify-between rounded-2xl border px-4 py-4 text-sm uppercase tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--color-charcoal)] ${
                          isCurrent
                            ? 'border-[var(--color-charcoal)] bg-[color:var(--color-surface)] text-[color:var(--color-charcoal)]'
                            : 'border-[var(--color-line)] bg-transparent text-[color:var(--color-stone)] hover:text-[color:var(--color-charcoal)]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span aria-hidden="true">/</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      ) : null}
    </div>
  );
}