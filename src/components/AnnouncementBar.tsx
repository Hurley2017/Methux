import { BRAND_CONFIG } from '../config/brand';

export function AnnouncementBar() {
  const repeated = [...BRAND_CONFIG.announcementItems, ...BRAND_CONFIG.announcementItems];

  return (
    <div
      className="relative z-40 overflow-hidden border-b border-[#d4af37]/20 bg-[#090806] py-2"
      aria-label="Store announcements"
    >
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
        {repeated.map((text, idx) => (
          <div key={idx} className="flex items-center gap-10">
            <span className="font-mono text-[10px] tracking-[0.26em] text-[#e6d19a] uppercase">
              {text}
            </span>
            <span className="text-[10px] text-[#d4af37]" aria-hidden="true">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
