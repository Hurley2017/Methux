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
      <div className="animate-modal-in flex max-w-full items-center gap-3 rounded-full border border-[#d4af37]/50 bg-[#0d0b08]/95 px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.8)] backdrop-blur-md sm:px-5 sm:py-3">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#f1d48a]" />
        <span className="font-mono text-[11px] leading-snug tracking-[0.1em] break-words text-[#f4efe6] sm:tracking-[0.12em]">
          {message}
        </span>
      </div>
    </div>
  );
}
