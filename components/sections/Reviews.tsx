'use client';

import { useEffect, useState } from 'react';
import { testimonials } from '@/lib/data';

export function Reviews() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 6500);
    return () => clearInterval(t);
  }, []);

  const t = testimonials[idx];

  return (
    <section id="reviews" className="relative bg-ink-950 py-32 lg:py-44 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section tag */}
        <div className="flex items-center gap-3 mb-20">
          <span className="font-mono text-[10.5px] tracking-[0.3em] text-signal-500 uppercase">
            05
          </span>
          <span className="h-px flex-1 bg-ink-500/70 max-w-[60px]" />
          <span className="font-mono text-[10.5px] tracking-[0.3em] text-ink-300 uppercase">
            Клієнти — 480+ закритих угод
          </span>
        </div>

        {/* One huge featured quote */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 min-h-[40vh]">
          <div className="lg:col-span-9">
            <blockquote
              key={idx}
              className="font-display font-medium text-[clamp(1.75rem,4vw,3.75rem)] leading-[1.15] tracking-tighter text-ink-100"
              style={{ animation: 'review-cycle 6.5s ease-in-out' }}
            >
              <span className="text-signal-500 mr-2">“</span>
              {t.text}
              <span className="text-signal-500 ml-1">”</span>
            </blockquote>

            <div className="mt-10 flex items-center gap-5">
              <div className="font-display text-[18px] font-medium text-ink-100">
                {t.name}
              </div>
              <span className="h-4 w-px bg-ink-500" />
              <div className="font-mono text-[11px] tracking-[0.22em] text-ink-300 uppercase">
                {t.car}
              </div>
            </div>
          </div>

          {/* Right rail — counter + avatars selector */}
          <div className="lg:col-span-3 lg:border-l lg:border-ink-500/60 lg:pl-10">
            <div className="font-display text-[clamp(3rem,5vw,4.5rem)] font-medium text-signal-500 leading-none tracking-tightest">
              4.97
            </div>
            <div className="mt-3 font-mono text-[11px] tracking-[0.22em] text-ink-300 uppercase">
              Середня оцінка / 5.00
            </div>

            <div className="mt-10 space-y-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className="flex items-center gap-3 w-full text-left group"
                >
                  <span
                    className={`h-px transition-all duration-500 ${
                      idx === i ? 'w-10 bg-signal-500' : 'w-5 bg-ink-500 group-hover:w-7 group-hover:bg-ink-300'
                    }`}
                  />
                  <span
                    className={`font-mono text-[10.5px] tracking-[0.22em] uppercase transition-colors ${
                      idx === i ? 'text-ink-100' : 'text-ink-400 group-hover:text-ink-200'
                    }`}
                  >
                    №0{i + 1} · {testimonials[i].name.split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
