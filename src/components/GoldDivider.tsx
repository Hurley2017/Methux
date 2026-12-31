export function GoldDivider({ label }: { label?: string }) {
  return (
    <div className="mx-auto flex max-w-5xl items-center gap-3 overflow-hidden px-4 py-4 sm:gap-4 sm:px-6" aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d4af37]/40 to-[#d4af37]/65" />
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <span className="text-xs text-[#d4af37]">✦</span>
        {label && (
          <span className="whitespace-nowrap font-mono text-[9px] tracking-[0.22em] text-[#c7b483] uppercase sm:text-[10px] sm:tracking-[0.32em]">
            {label}
          </span>
        )}
        {label && <span className="text-xs text-[#d4af37]">✦</span>}
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#d4af37]/40 to-[#d4af37]/65" />
    </div>
  );
}
