'use client';

import Image from 'next/image';

const principles = [
  ['01', 'Прямі контракти з Copart та IAAI — без агентів-перепродавців.'],
  ['02', 'Власна логістика через порт Гданська. Контейнерний фрахт без посередників.'],
  ['03', 'Юридичний договір ФОП/ТОВ. Штрафні санкції за зрив строків — у договорі.'],
  ['04', 'Фіксована вартість до старту торгів. Жодних "непередбачених" доплат.'],
];

export function About() {
  return (
    <section id="about" className="relative bg-ink-950 py-32 lg:py-44">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section tag */}
        <div className="flex items-center gap-3 mb-16">
          <span className="font-mono text-[10.5px] tracking-[0.3em] text-signal-500 uppercase">
            02
          </span>
          <span className="h-px flex-1 bg-ink-500/70 max-w-[60px]" />
          <span className="font-mono text-[10.5px] tracking-[0.3em] text-ink-300 uppercase">
            Про компанію
          </span>
        </div>

        {/* Editorial manifesto */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-24 lg:mb-32">
          <div className="lg:col-span-8">
            <h2 className="font-display font-medium text-[clamp(2.25rem,5vw,4.5rem)] leading-[1] tracking-tightest text-ink-100">
              Команда з шести інженерів імпорту.
              <br />
              <span className="text-ink-300">Шість років на ринку. Жодного зриву строків.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pt-4 space-y-5 text-[14.5px] leading-[1.7] text-ink-200">
            <p>
              PRIME AUTO IMPORT почали з одного авто для друга у 2020.
              Сьогодні — закрита команда, що обслуговує лише
              рекомендованих клієнтів.
            </p>
            <p className="text-ink-300">
              Не маркетингова агенція. Не дилер. Не посередник між
              посередником.
            </p>
          </div>
        </div>

        {/* Full-bleed image */}
        <div className="relative aspect-[21/9] w-full overflow-hidden mb-24 lg:mb-32 bg-ink-800">
          <Image
            src="https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&w=2400&q=85"
            alt="Контейнерний термінал"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/30" />
          <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="font-mono text-[10px] tracking-[0.3em] text-ink-300 uppercase mb-2">
                Port of Gdańsk · EU Hub
              </div>
              <div className="font-display text-[clamp(1.5rem,2.5vw,2.5rem)] font-medium text-ink-100 tracking-tighter leading-none">
                54°31′N · 18°34′E
              </div>
            </div>
            <div className="font-mono text-[11px] text-ink-200 tracking-[0.18em] uppercase">
              Контейнер · 40HC · 4 авто / місяць
            </div>
          </div>
        </div>

        {/* Inline numbered manifesto — no card grid */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <h3 className="font-display text-[clamp(1.5rem,2.2vw,2rem)] font-medium text-ink-100 tracking-tighter leading-[1.1]">
              Чотири правила, які ми не порушуємо.
            </h3>
          </div>
          <div className="lg:col-span-8 lg:border-l lg:border-ink-500/60 lg:pl-12">
            <ol className="divide-y divide-ink-500/60">
              {principles.map(([num, text]) => (
                <li key={num} className="grid grid-cols-[auto_1fr] gap-6 lg:gap-10 py-6 lg:py-7 first:pt-0 last:pb-0">
                  <span className="font-mono text-[11px] tracking-[0.28em] text-signal-500 pt-1.5">
                    {num}
                  </span>
                  <p className="font-display text-[clamp(1.15rem,1.6vw,1.5rem)] text-ink-100 leading-[1.3] tracking-tight">
                    {text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
