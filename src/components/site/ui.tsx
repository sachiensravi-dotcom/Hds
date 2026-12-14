import { Link } from "react-router";
import type { ReactNode } from "react";

/** Shared page width + side padding for every homepage section. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-geist-mono text-[12px] sm:text-[13px] uppercase tracking-[0.16em] text-[#989898] ${className}`}>
      {children}
    </p>
  );
}

export function SectionTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.12] tracking-[-0.01em] text-white ${className}`}>
      {children}
    </h2>
  );
}

/** Primary orange CTA button. */
export function PrimaryButton({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center rounded-[8px] bg-[#ffa62a] px-7 py-[14px] text-[16px] font-bold text-[#2a1a04] transition-colors duration-200 hover:bg-[#ffbf55] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffa62a] ${className}`}
    >
      {children}
    </Link>
  );
}

/** Secondary dark button with the brand's soft orange glow. */
export function GlowButton({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link
      to={to}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-[8px] border border-white/15 bg-[#141414] px-6 py-[12px] text-[15px] font-bold text-white transition-colors duration-300 hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffa62a] ${className}`}
    >
      <span className="absolute inset-0 bg-gradient-to-tr from-[#ffa62a]/25 via-[#ff7c00]/25 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
      <span className="relative">{children}</span>
    </Link>
  );
}
