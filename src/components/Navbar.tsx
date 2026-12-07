"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { NAV_LINKS, WA_URL } from "@/data/landing";
import { ArrowUpRightIcon, LogoMark } from "./Icons";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { usePageTransition } from "./PageTransitionProvider";

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const { navigateWithCurtain } = usePageTransition();
  const pathname = usePathname();

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (pathname !== "/") {
      navigateWithCurtain(`/${href === "#hero" ? "" : href}`);
      return;
    }
    scrollTo(href, { offset: 0 });
  };

  return (
    <nav id="nv">
      <div className="wrap">
        <a href="#hero" className="logo" onClick={(e) => handleAnchorClick(e, "#hero")}>
          <LogoMark />
          mudapedia
        </a>

        <div className="nl">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleAnchorClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a className="nc wa" href={WA_URL} target="_blank" rel="noopener">
          Consult
          <ArrowUpRightIcon />
        </a>
      </div>
    </nav>
  );
}
