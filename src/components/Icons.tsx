import React from "react";

export function LogoMark({ width = 34, height = 20 }: { width?: number; height?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-mudapedia.webp"
      alt=""
      width={width}
      height={height}
      style={{ objectFit: "contain", display: "block" }}
    />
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
