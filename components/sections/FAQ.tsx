'use client';

import { faq } from '@/lib/data';

export function FAQ() {
  return (
    <section id="faq" className="relative bg-ink-900 py-32 lg:py-44">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section tag */}
        <div className="flex items-center gap-3 mb-16">
          <span className="font-mono text-[10.5px] tracking-[0.3em] text-signal-500 uppercase">
            06
          </span>
          <span className="h-px flex-1 bg-ink-500/70 max-w-[60px]" />
          <span className="font-mono text-[10.5px] tracking-[0.3em] text-ink-300 uppercase">
            Запитання та відповіді
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-16 lg:mb-20">
          <h2 className="lg:col-span-9 font-display font-medium text-[clamp(2.25rem,5vw,4.5rem)] leading-[1] tracking-tightest text-ink-100">
            Що питають перед першою угодою.
          </h2>
        </div>

        {/* Simple Q&A list — no accordion, all open */}
        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-14">
          {faq.map((item, i) => (
            <div key={i} className="border-t border-ink-500/60 pt-7">
              <div className="flex items-baseline gap-4 mb-4">
                <span className="font-mono text-[10.5px] tracking-[0.22em] text-signal-500 uppercase shrink-0">
                  {(i + 1).toString().padStart(2, '0')}
                </span>
                <h3 className="font-display font-medium text-[clamp(1.05rem,1.4vw,1.35rem)] text-ink-100 leading-[1.3] tracking-tight">
                  {item.q}
                </h3>
              </div>
              <p className="pl-9 text-[14.5px] leading-[1.7] text-ink-300 max-w-xl">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
