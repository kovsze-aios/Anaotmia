import React from "react";

interface BrandLogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export function BrandLogo({
  size = 32,
  showWordmark = true,
  className = "",
}: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap select-none ${className}`}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="32"
          cy="32"
          r="29.5"
          fill="#09090B"
          stroke="#10B981"
          strokeWidth="2.5"
        />
        <path
          d="M40.5 20.5 C38.5 16.5, 23.5 16.5, 23.5 23.5 C23.5 31, 40.5 33, 40.5 40.5 C40.5 47.5, 25.5 47.5, 23.5 43.5"
          stroke="#FAFAFA"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      {showWordmark && (
        <span className="logo-text inline-flex items-baseline font-bold tracking-tight whitespace-nowrap text-slate-950 dark:text-zinc-50">
          <span>Sport</span>
          <span className="text-emerald-600 dark:text-emerald-400">Notes</span>
        </span>
      )}
    </span>
  );
}
