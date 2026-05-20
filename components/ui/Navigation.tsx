'use client';

import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { cn } from '@/lib/utils';
import { Menu, X, Phone } from 'lucide-react';

const links = [
  { href: '#cars', label: 'Авто в наявності' },
  { href: '#how', label: 'Як працюємо' },
  { href: '#reviews', label: 'Відгуки' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contacts', label: 'Контакти' },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-ink-900/80 backdrop-blur-xl border-b border-ink-500/40'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex h-[72px] items-center justify-between">
          <a href="#" aria-label="PRIME AUTO IMPORT — home">
            <Logo />
          </a>

          <nav className="hidden lg:flex items-center gap-9">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-[13px] font-medium tracking-wide text-ink-200 transition-colors hover:text-ink-100"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-signal-500 transition-all duration-500 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+380663338613"
              className="flex items-center gap-2 text-[13px] font-medium text-ink-100 hover:text-signal-500 transition-colors"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
              +380 66 333 86 13
            </a>
            <a
              href="#contacts"
              className="group relative inline-flex items-center gap-2 bg-signal-500 px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-signal-600"
            >
              Залишити заявку
              <span className="inline-block transition-transform group-hover:translate-x-0.5">
                →
              </span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden text-ink-100 p-2"
            aria-label="Меню"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-ink-900/95 backdrop-blur-xl border-t border-ink-500/40">
          <div className="px-6 py-6 flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-[15px] font-medium text-ink-100 py-2 border-b border-ink-500/40"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacts"
              onClick={() => setOpen(false)}
              className="mt-2 bg-signal-500 px-5 py-3.5 text-center text-[13px] font-semibold uppercase tracking-[0.15em] text-ink-900"
            >
              Залишити заявку →
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
