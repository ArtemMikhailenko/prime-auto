'use client';

import { ArrowUpRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[100svh] bg-ink-950 overflow-hidden">
      {/* Full-bleed video */}
      <div className="absolute inset-0 hero-video-tint">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=2400&q=85"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-luxury-sports-car-on-the-road-at-night-39875-large.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12 min-h-[100svh] flex flex-col justify-between pt-32 pb-10">
        {/* Top row — small status line */}
        <div className="flex items-center justify-between text-ink-200">
          <div className="inline-flex items-center gap-3 font-mono text-[10.5px] tracking-[0.28em] uppercase">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal-500 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal-500" />
            </span>
            Активні торги · Copart / IAAI
          </div>
          <div className="hidden md:flex items-center gap-6 font-mono text-[10.5px] tracking-[0.28em] uppercase">
            <span>Київ · 03:42 LT</span>
            <span className="text-ink-300">/</span>
            <span>EUR → UAH · 44.12</span>
          </div>
        </div>

        {/* Center — single big statement */}
        <div className="max-w-[1100px]">
          <h1 className="font-display font-medium text-[clamp(2.75rem,7.5vw,7.5rem)] leading-[0.95] tracking-tightest text-ink-100">
            Авто із США.
            <br />
            Без посередників.
            <br />
            <span className="text-signal-500">Під ключ.</span>
          </h1>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contacts"
              className="group inline-flex items-center gap-3 bg-signal-500 hover:bg-signal-600 px-7 py-4 text-[13px] font-semibold tracking-[0.04em] text-white transition-colors"
            >
              Розрахувати вартість
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
            </a>
            <a
              href="#cars"
              className="group inline-flex items-center gap-3 border border-ink-200/30 hover:border-ink-100 backdrop-blur-sm px-7 py-4 text-[13px] font-semibold text-ink-100 transition-colors"
            >
              Каталог · <span className="font-mono text-ink-200">24</span>
            </a>
          </div>
        </div>

        {/* Bottom row — spec sheet */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-5 max-w-4xl">
          {[
            ['480+', 'Авто доставлено з 2020'],
            ['47', 'Днів середній цикл'],
            ['€2.4M', 'Економії клієнтам'],
            ['4.97', 'Оцінка / 5.00'],
          ].map(([v, l]) => (
            <div key={l} className="border-t border-ink-100/15 pt-3">
              <div className="font-display text-[28px] font-medium text-ink-100 tracking-tighter leading-none">
                {v}
              </div>
              <div className="mt-2 text-[11px] text-ink-200 font-mono tracking-[0.18em] uppercase">
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
