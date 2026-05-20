'use client';

import Image from 'next/image';
import { processSteps } from '@/lib/data';

const stepImages = [
  'https://images.unsplash.com/photo-1614026480209-cb7d61a9e6f8?auto=format&fit=crop&w=1600&q=85',
  'https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1600&q=85',
  'https://images.unsplash.com/photo-1577094819-7d5d3cffc88e?auto=format&fit=crop&w=1600&q=85',
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=85',
];

export function Process() {
  return (
    <section id="how" className="relative bg-ink-900 py-32 lg:py-44">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section tag */}
        <div className="flex items-center gap-3 mb-16">
          <span className="font-mono text-[10.5px] tracking-[0.3em] text-signal-500 uppercase">
            03
          </span>
          <span className="h-px flex-1 bg-ink-500/70 max-w-[60px]" />
          <span className="font-mono text-[10.5px] tracking-[0.3em] text-ink-300 uppercase">
            Як ми працюємо
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-20 lg:mb-28">
          <h2 className="lg:col-span-9 font-display font-medium text-[clamp(2.25rem,5vw,4.5rem)] leading-[1] tracking-tightest text-ink-100">
            Чотири етапи.
            <br />
            <span className="text-ink-300">Один договір. Один менеджер.</span>
          </h2>
        </div>

        {/* Timeline — alternating image/text rows */}
        <div className="space-y-px bg-ink-500/40">
          {processSteps.map((step, i) => (
            <div
              key={step.num}
              className="grid lg:grid-cols-12 gap-0 bg-ink-900 group"
            >
              {/* Number col */}
              <div className="lg:col-span-2 p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-ink-500/40 flex lg:flex-col items-baseline lg:items-start justify-between lg:justify-start gap-2">
                <div className="font-display text-[clamp(3.5rem,5.5vw,5.5rem)] font-medium text-ink-100 leading-none tracking-tightest">
                  {step.num}
                </div>
                <div className="font-mono text-[10.5px] tracking-[0.22em] text-signal-500 uppercase lg:mt-4">
                  {step.duration}
                </div>
              </div>

              {/* Text col */}
              <div className="lg:col-span-6 p-8 lg:p-10 lg:border-r border-ink-500/40 flex flex-col justify-center">
                <h3 className="font-display font-medium text-[clamp(1.5rem,2.4vw,2.25rem)] text-ink-100 mb-4 tracking-tighter leading-[1.1]">
                  {step.title}
                </h3>
                <p className="text-[14.5px] leading-[1.7] text-ink-300 max-w-md">
                  {step.desc}
                </p>
              </div>

              {/* Image col */}
              <div className="lg:col-span-4 relative aspect-[16/10] lg:aspect-auto lg:min-h-[260px] bg-ink-800 overflow-hidden">
                <Image
                  src={stepImages[i]}
                  alt={step.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-ink-950/30 group-hover:bg-ink-950/10 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
