'use client';

import Image from 'next/image';
import { useState } from 'react';
import { cars, type Car } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Filter = 'all' | 'in-stock' | 'on-the-way';

const filters: { value: Filter; label: string; count: (cars: Car[]) => number }[] = [
  { value: 'all', label: 'Усі авто', count: (c) => c.length },
  { value: 'in-stock', label: 'У наявності', count: (c) => c.filter((x) => x.status === 'in-stock').length },
  { value: 'on-the-way', label: 'В дорозі', count: (c) => c.filter((x) => x.status === 'on-the-way').length },
];

export function Cars() {
  const [filter, setFilter] = useState<Filter>('all');

  const visible = cars.filter((c) =>
    filter === 'all' ? true : c.status === filter
  );

  return (
    <section id="cars" className="relative bg-ink-900 py-28 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 lg:mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-12 bg-ink-500" />
              <span className="font-mono text-[10.5px] tracking-[0.28em] text-ink-300 uppercase">
                — Каталог / 04
              </span>
            </div>
            <h2 className="font-display font-normal text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[1] tracking-tightest text-ink-100">
              Авто{' '}
              <span className="text-signal-500">в наявності</span>
            </h2>
            <p className="mt-4 font-sans text-[14px] text-ink-300 max-w-xl">
              Машини, які зараз доступні до купівлі або вже в дорозі до України.
              Більше варіантів — у нашому Telegram-каналі.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-px bg-ink-500/40">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={cn(
                  'group flex items-center gap-2 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.15em] transition-all',
                  filter === f.value
                    ? 'bg-ink-100 text-ink-900'
                    : 'bg-ink-800 text-ink-200 hover:bg-ink-700 hover:text-ink-100'
                )}
              >
                {f.label}
                <span
                  className={cn(
                    'font-mono text-[10px] tabular-nums',
                    filter === f.value ? 'text-ink-500' : 'text-ink-300'
                  )}
                >
                  / {f.count(cars).toString().padStart(2, '0')}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((car, i) => (
            <CarCard key={car.id} car={car} index={i} />
          ))}
        </div>

        {/* Bottom link */}
        <div className="mt-16 flex items-center justify-center">
          <a
            href="#contacts"
            className="group inline-flex items-center gap-3 font-mono text-[12px] tracking-[0.2em] text-ink-200 uppercase border-b border-ink-500 hover:border-signal-500 hover:text-ink-100 pb-1 transition-colors"
          >
            Не знайшли потрібну модель? — Підберемо під замовлення
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

function CarCard({ car, index }: { car: Car; index: number }) {
  return (
    <a
      href="#contacts"
      className="group block editorial-card lift overflow-hidden"
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-ink-800">
        <Image
          src={car.image}
          alt={`${car.brand} ${car.model}`}
          fill
          className="object-cover transition-all duration-1000 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" />

        {/* Status badge — top-left, sharp not rounded */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <div
            className={cn(
              'flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-[9px] tracking-[0.2em] uppercase backdrop-blur-sm',
              car.status === 'in-stock'
                ? 'bg-ink-900/80 text-signal-500 border border-ink-500'
                : 'bg-ink-900/80 text-amber-400 border border-amber-400/30'
            )}
          >
            <span
              className={cn(
                'h-1 w-1 rounded-full',
                car.status === 'in-stock' ? 'bg-signal-400' : 'bg-amber-400'
              )}
            />
            {car.status === 'in-stock' ? 'У наявності' : 'В дорозі'}
          </div>
        </div>

        {/* Index — top-right corner */}
        <div className="absolute top-4 right-4 font-mono text-[10px] tracking-[0.2em] text-ink-200 uppercase">
          /{(index + 1).toString().padStart(2, '0')}
        </div>

        {/* Highlight — bottom-left */}
        {car.highlight && (
          <div className="absolute bottom-4 left-4 font-mono text-[10px] tracking-[0.15em] text-ink-100 uppercase">
            {car.highlight}
          </div>
        )}
      </div>

      <div className="relative p-6">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-ink-300 uppercase mb-1.5">
              {car.brand} · {car.year}
            </div>
            <h3 className="font-display text-2xl text-ink-100 leading-tight">
              {car.model}
            </h3>
            <div className="font-sans text-[12px] text-ink-300 mt-1">
              {car.trim}
            </div>
          </div>
        </div>

        <div className="divider-dots h-px my-5" />

        <div className="flex items-end justify-between">
          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-ink-300 uppercase mb-1">
              Пробіг
            </div>
            <div className="font-sans text-[14px] text-ink-100 tabular-nums">
              {car.mileage}
            </div>
          </div>
          <div className="text-right">
            <div className="font-mono text-[10px] tracking-[0.2em] text-ink-300 uppercase mb-1">
              Вартість
            </div>
            <div className="font-display text-2xl text-signal-400 tabular-nums leading-none">
              ${car.price.toLocaleString('en-US')}
            </div>
          </div>
        </div>

        {/* Hover-revealed arrow */}
        <div className="absolute right-6 top-6 opacity-0 group-hover:opacity-100 transition-opacity">
          <ArrowUpRight className="h-5 w-5 text-signal-400" strokeWidth={1.5} />
        </div>
      </div>
    </a>
  );
}
