import { Camera, Layers, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

const PILLARS = [
  {
    icon: Layers,
    title: 'Small-Batch Cuts',
    body: 'Curated drop volumes built offline first—no mass overproduction, just statement silhouettes released deliberately.',
  },
  {
    icon: ShieldCheck,
    title: 'Tactile Finishes',
    body: 'From raised puff prints to mineral acid washes and crimson overlock seams, every garment carries depth you feel immediately.',
  },
  {
    icon: Camera,
    title: 'Zero Stock Mockups',
    body: 'Every frame in this archive is captured in-house on the exact pieces dispatched to you—honest drape, color, and print.',
  },
];

export function BrandStorySection() {
  return (
    <section
      id="story"
      className="relative scroll-mt-20 overflow-hidden border-y border-[#d4af37]/15 bg-[#050403] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d4af37]/[0.07] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Emblem Showcase */}
          <div className="flex min-w-0 flex-col items-center lg:col-span-5">
            <div className="relative flex aspect-square w-full max-w-[260px] items-center justify-center rounded-full border border-[#d4af37]/20 bg-radial from-[#151107] via-[#070604] to-transparent p-7 sm:max-w-[360px] sm:p-10">
              <div className="pointer-events-none absolute inset-3 rounded-full border border-[#d4af37]/15 border-dashed" />
              <img
                src={BRAND_CONFIG.logoFull}
                alt="METHUX golden tree emblem logo"
                width={719}
                height={734}
                loading="lazy"
                decoding="async"
                className="animate-float-slow w-full max-w-[270px] object-contain drop-shadow-[0_0_32px_rgba(212,175,55,0.28)]"
              />
            </div>
            <p className="mt-5 font-mono text-[10px] tracking-[0.32em] text-[#9b8a5c] uppercase">
              Est. Offline · Now Online
            </p>
          </div>

          {/* Story Copy */}
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-[10px] tracking-[0.3em] text-[#d4af37] uppercase">
              The House of Methux
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.12] tracking-[0.06em] text-[#f4efe6] uppercase sm:text-5xl">
              From Street Rack to{' '}
              <span className="font-editorial italic tracking-normal text-gold-gradient lowercase">
                digital archive
              </span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-[#b2aa9c] sm:text-base">
              METHUX began as an offline clothing label driven by bold silhouettes,
              deep-black palettes, and motorsport &amp; court-inspired iconography—sold
              directly face-to-face to early believers. Now, Drop 01 opens our online
              doors: the same heavyweight garments, framed in black and gold, shipped
              straight from our studio rack to your wardrobe.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="min-w-0 rounded-sm border border-[#d4af37]/18 bg-[#0b0a08]/90 p-5 transition hover:border-[#d4af37]/45"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 text-[#f1d48a]">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.6} />
                    </div>
                    <h3 className="mt-4 font-display text-sm tracking-[0.12em] text-[#f4efe6] uppercase">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#9f9687]">
                      {pillar.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
