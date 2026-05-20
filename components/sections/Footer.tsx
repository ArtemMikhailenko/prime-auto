import { Logo } from '../ui/Logo';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const nav = [
  ['Авто в наявності', '#cars'],
  ['Як працюємо', '#how'],
  ['Про нас', '#about'],
  ['Відгуки', '#reviews'],
  ['FAQ', '#faq'],
  ['Контакти', '#contacts'],
];

const socials = [
  ['Telegram', 'https://t.me/primeautoimport'],
  ['Instagram', 'https://instagram.com/primeautoimport'],
  ['YouTube', 'https://youtube.com/@primeautoimport'],
  ['TikTok', 'https://tiktok.com/@primeautoimport'],
];

export function Footer() {
  return (
    <footer className="bg-ink-950 border-t border-ink-500/40">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16 lg:py-20">
        {/* Top — CTA banner */}
        <div className="border border-ink-500/60 bg-ink-800/40 p-7 lg:p-10 mb-14 lg:mb-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display font-semibold text-[clamp(1.5rem,2.2vw,2rem)] text-ink-100 tracking-tighter leading-tight">
              Готові підібрати авто?
            </h3>
            <p className="mt-2 text-[14px] text-ink-300 max-w-md">
              Безкоштовна консультація — 15 хвилин. Розрахунок під вашу
              модель і бюджет.
            </p>
          </div>
          <a
            href="tel:+380663338613"
            className="group inline-flex items-center gap-2.5 bg-signal-500 px-7 py-4 text-[13px] font-semibold text-white hover:bg-signal-600 transition-colors whitespace-nowrap"
          >
            <Phone className="h-4 w-4" strokeWidth={2} />
            +380 66 333 86 13
          </a>
        </div>

        {/* Columns */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 pb-10">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 text-[13.5px] leading-[1.6] text-ink-300 max-w-xs">
              Імпорт автомобілів із США під ключ. Підбір, аукціон, доставка,
              розмитнення, постановка на облік.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 border border-ink-500 bg-ink-800/40 px-3 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-500 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal-500" />
              </span>
              <span className="font-mono text-[10.5px] tracking-[0.22em] text-ink-200 uppercase">
                Працюємо 09:00 – 21:00
              </span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="font-mono text-[10.5px] tracking-[0.22em] text-ink-300 uppercase mb-5">
              Навігація
            </div>
            <ul className="grid grid-cols-1 gap-2.5">
              {nav.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-[14px] text-ink-200 hover:text-ink-100 transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="font-mono text-[10.5px] tracking-[0.22em] text-ink-300 uppercase mb-5">
              Контакти
            </div>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+380663338613"
                  className="inline-flex items-start gap-2.5 text-[14px] text-ink-100 hover:text-signal-500 transition-colors"
                >
                  <Phone className="h-4 w-4 mt-0.5 shrink-0 text-ink-300" strokeWidth={1.75} />
                  +380 66 333 86 13
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@primeautoimport.com"
                  className="inline-flex items-start gap-2.5 text-[13.5px] text-ink-200 hover:text-signal-500 transition-colors"
                >
                  <Mail className="h-4 w-4 mt-0.5 shrink-0 text-ink-300" strokeWidth={1.75} />
                  info@primeautoimport.com
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5 text-[13.5px] text-ink-200">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-ink-300" strokeWidth={1.75} />
                Київ · Одеса · Львів
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="font-mono text-[10.5px] tracking-[0.22em] text-ink-300 uppercase mb-5">
              Соцмережі
            </div>
            <ul className="space-y-2.5">
              {socials.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[13.5px] text-ink-200 hover:text-signal-500 transition-colors"
                  >
                    {label === 'Telegram' && <Send className="h-3.5 w-3.5" strokeWidth={1.75} />}
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-ink-500/40 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="font-mono text-[10.5px] tracking-[0.18em] text-ink-400 uppercase">
            © 2026 · PRIME AUTO IMPORT · ФОП Михайленко А. А.
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="font-mono text-[10.5px] tracking-[0.18em] text-ink-400 hover:text-ink-200 uppercase transition-colors"
            >
              Конфіденційність
            </a>
            <a
              href="#"
              className="font-mono text-[10.5px] tracking-[0.18em] text-ink-400 hover:text-ink-200 uppercase transition-colors"
            >
              Договір оферти
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
