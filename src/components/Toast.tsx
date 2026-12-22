import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      className="pointer-events-none fixed top-[84px] right-4 left-4 z-[60] flex justify-center sm:top-auto sm:right-auto sm:bottom-6 sm:left-6 sm:justify-start"
      aria-live="polite"
    >
      <div className="animate-modal-in flex items-center gap-3 rounded-full border border-[#d4af37]/50 bg-[#0d0b08]/95 px-5 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.8)] backdrop-blur-md">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#f1d48a]" />
        <span className="font-mono text-[11px] tracking-[0.12em] text-[#f4efe6]">
          {message}
        </span>
      </div>
    </div>
  );
}
