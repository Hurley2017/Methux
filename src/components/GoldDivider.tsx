export function GoldDivider({ label }: { label?: string }) {
  return (
    <div className="mx-auto flex max-w-5xl items-center gap-4 px-6 py-4" aria-hidden="true">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#d4af37]/40 to-[#d4af37]/65" />
      <div className="flex items-center gap-3">
        <span className="text-xs text-[#d4af37]">✦</span>
        {label && (
          <span className="font-mono text-[10px] tracking-[0.32em] text-[#c7b483] uppercase">
            {label}
          </span>
        )}
        {label && <span className="text-xs text-[#d4af37]">✦</span>}
      </div>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#d4af37]/40 to-[#d4af37]/65" />
    </div>
  );
}
