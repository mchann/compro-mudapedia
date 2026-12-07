"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  TOKEN_NETWORKS,
  TOKEN_PACKAGES,
  type TokenNetwork,
} from "@/data/landing";

gsap.registerPlugin(ScrollTrigger);

function CheckCircleIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="8" fill="currentColor" opacity="0.18" />
      <circle cx="8" cy="8" r="7.2" stroke="currentColor" strokeOpacity="0.4" />
      <path
        d="M5 8.2 7 10.2 11.2 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" />
    </svg>
  );
}

export function PackagesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [network, setNetwork] = useState<TokenNetwork>("SOLANA");

  const packages = TOKEN_PACKAGES[network];

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm) return;

    const ctx = gsap.context(() => {
      gsap.from(".pk-card", {
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".pk", start: "top 82%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelectNetwork = (net: TokenNetwork) => {
    setNetwork(net);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  };

  return (
    <section id="packages" ref={sectionRef}>
      <div className="wrap">
        <div className="ey">/ 04</div>

        <div className="pk-head">
          <h2>Create a new token</h2>
          <p className="pk-sub">
            Fixed pricing per network. Pick the blockchain and package that fits
            your launch.
          </p>
        </div>

        <div className="pk-tabs" role="tablist" aria-label="Blockchain networks">
          {TOKEN_NETWORKS.map((net) => (
            <button
              key={net}
              type="button"
              role="tab"
              aria-selected={network === net}
              onClick={() => handleSelectNetwork(net)}
            >
              {net}
            </button>
          ))}
        </div>

        <div className="pk">
          {packages.map((pkg) => {
            const waHref =
              "https://wa.me/6281234567890?text=" +
              encodeURIComponent(
                `Hello Mudapedia, I would like to order the ${pkg.name} token package on the ${network} network (${pkg.price}).`
              );

            return (
              <div
                className={`pk-card pk-${pkg.id}${pkg.featured ? " f" : ""}`}
                key={`${network}-${pkg.id}`}
              >
                <div className="pk-box">
                  <div className="pk-box-top">
                    <h3>{pkg.name}</h3>
                    {pkg.badge && <span className="pk-badge">{pkg.badge}</span>}
                  </div>
                  <div className="pk-box-bot">
                    <span className="pk-from">From</span>
                    <div className="pk-price">
                      <b>{pkg.price}</b>
                      <small>{pkg.unit}</small>
                    </div>
                  </div>
                </div>

                <div className="pk-body">
                  <p className="pk-tagline">{pkg.tagline}</p>

                  <ul className="pk-list">
                    {pkg.features.map((feat) => (
                      <li key={feat}>
                        <span className="pk-chk">
                          <CheckCircleIcon />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    className="pk-cta"
                    href={waHref}
                    target="_blank"
                    rel="noopener"
                  >
                    <span>Select {pkg.name}</span>
                    <span className="pk-cta-ic" aria-hidden="true">
                      <ArrowRightIcon />
                    </span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
