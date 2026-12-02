"use client";

import { useId } from "react";

type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
};

// Geometric W monogram with a framed, capital-market inspired mark.
export default function Logo({ variant = "dark", className = "" }: LogoProps) {
  const gradientId = useId();
  const textColor = variant === "light" ? "text-white" : "text-ink-900";
  const subColor = variant === "light" ? "text-brand-200" : "text-brand-600";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect width="36" height="36" rx="9" fill={`url(#${gradientId})`} />
        <rect x="7" y="7" width="22" height="22" rx="2" stroke="white" strokeOpacity=".72" strokeWidth="1" />
        <path d="M10 12.5L13.5 24L18 15.5L22.5 24L26 12.5" stroke="white" strokeWidth="1.8" strokeLinecap="square" strokeLinejoin="miter" />
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="#071a20" />
            <stop offset="1" stopColor="#16474b" />
          </linearGradient>
        </defs>
      </svg>
      <span className={`font-serif leading-none ${textColor}`}>
        <span className="block text-[0.84rem] font-semibold tracking-[0.13em]">WELLINGTON</span>
        <span className={`block text-[0.58rem] font-semibold tracking-[0.38em] uppercase ${subColor}`}>
          Capital
        </span>
      </span>
    </span>
  );
}
