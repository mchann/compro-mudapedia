import React from "react";

export function LogoMark({ stroke = "#7C93F0", width = 26, height = 22 }: { stroke?: string; width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 30 26" fill="none" aria-hidden="true">
      <path
        d="M2 24V12C2 4 12 2 15 12c3-10 13-8 13 0v12"
        stroke={stroke}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12 12 2M4.5 2H12v7.5" />
    </svg>
  );
}

export function PlusIcon() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M6 1v10M1 6h10" />
    </svg>
  );
}

export function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3 6 5 5 5-5" />
    </svg>
  );
}
