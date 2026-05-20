'use client';

import { useState } from 'react';
import { Phone, Mail, Send, MapPin, ArrowUpRight } from 'lucide-react';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contacts" className="relative bg-ink-950 py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Section tag */}
        <div className="flex items-center gap-3 mb-16">
          <span className="font-mono text-[10.5px] tracking-[0.3em] text-signal-500 uppercase">
            07
          </span>
          <span className="h-px flex-1 bg-ink-500/70 max-w-[60px]" />
          <span className="font-mono text-[10.5px] tracking-[0.3em] text-ink-300 uppercase">
            Контакти
          </span>
        </div>

        {/* Headline */}
        <div className="grid lg:grid-cols-12 gap-10 mb-20">
          <h2 className="lg:col-span-9 font-display font-medium text-[clamp(2.25rem,5vw,4.5rem)] leading-[1] tracking-tightest text-ink-100">
            Залиште заявку — <span className="text-ink-300">відповімо протягом 15 хвилин.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left — direct lines */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-7">
              <ContactRow
                icon={Phone}
                label="Телефон · щодня 09:00–21:00"
                value="+380 66 333 86 13"
                href="tel:+380663338613"
              />
              <ContactRow
                icon={Send}
                label="Telegram · 3 200+ підписників"
                value="@primeautoimport"
                href="https://t.me/primeautoimport"
                external
              />
              <ContactRow
                icon={Mail}
                label="Електронна пошта"
                value="info@primeautoimport.com"
                href="mailto:info@primeautoimport.com"
              />
              <ContactRow
                icon={MapPin}
                label="Видача · за попереднім записом"
                value="Київ · Одеса · Львів"
              />
            </div>
          </div>

          {/* Right — form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-7">
            <div className="grid md:grid-cols-2 gap-7">
              <Field label="Ім'я" name="name" placeholder="Артем" required />
              <Field label="Телефон" name="phone" placeholder="+380 __ ___ __ __" type="tel" required />
            </div>
            <div className="grid md:grid-cols-2 gap-7">
              <Field label="Марка / модель" name="car" placeholder="BMW X5, Tesla Model Y..." />
              <Field label="Бюджет, USD" name="budget" placeholder="30 000 – 50 000" />
            </div>
            <Field label="Коментар" name="message" placeholder="Рік, комплектація, побажання" textarea />

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-5">
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-3 bg-signal-500 hover:bg-signal-600 px-8 py-4 text-[13px] font-semibold tracking-[0.04em] text-white transition-colors"
              >
                {submitted ? 'Надіслано · дякуємо' : 'Надіслати заявку'}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
              </button>
              <p className="text-[12px] text-ink-400 max-w-xs leading-relaxed">
                Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: any;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <Icon className="h-5 w-5 text-signal-500 mt-1 shrink-0" strokeWidth={1.5} />
      <div>
        <div className="font-mono text-[10.5px] tracking-[0.22em] text-ink-300 uppercase mb-2">
          {label}
        </div>
        <div className="font-display text-[clamp(1.15rem,1.6vw,1.5rem)] font-medium text-ink-100 tracking-tight leading-snug group-hover:text-signal-400 transition-colors">
          {value}
        </div>
      </div>
    </>
  );
  const cls = 'group flex items-start gap-5 border-t border-ink-500/60 pt-6';
  return href ? (
    <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={cls}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = 'text',
  required,
  textarea,
}: {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const common =
    'w-full bg-transparent border-0 border-b border-ink-500 px-0 py-3 text-[15px] text-ink-100 placeholder:text-ink-400 focus:outline-none focus:border-signal-500 transition-colors';
  return (
    <label className="block">
      <span className="block font-mono text-[10px] tracking-[0.22em] text-ink-300 uppercase mb-2">
        {label}
      </span>
      {textarea ? (
        <textarea name={name} rows={3} placeholder={placeholder} className={`${common} resize-none`} />
      ) : (
        <input type={type} name={name} placeholder={placeholder} required={required} className={common} />
      )}
    </label>
  );
}
