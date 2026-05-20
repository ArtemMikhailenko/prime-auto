import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div className="h-7 w-7 bg-signal-500 flex items-center justify-center" aria-hidden>
        <span className="font-display font-bold text-[14px] text-white leading-none">
          P
        </span>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-tightest text-ink-100">
          PRIME AUTO
        </span>
        <span className="font-mono text-[9px] tracking-[0.28em] text-ink-300 mt-0.5">
          IMPORT · USA
        </span>
      </div>
    </div>
  );
}
