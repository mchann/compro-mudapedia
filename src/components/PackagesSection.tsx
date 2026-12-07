"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PACKAGES, WA_URL } from "@/data/landing";

gsap.registerPlugin(ScrollTrigger);

export function PackagesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm) return;

    const ctx = gsap.context(() => {
      gsap.from(".card", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: ".pk", start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="packages" ref={sectionRef}>
      <div className="wrap">
        <div className="ey">/ 04</div>
        <h2>Service packages</h2>
        <div className="pk">
          {PACKAGES.map((pkg) => (
            <div className={`card${pkg.featured ? " f" : ""}`} key={pkg.name}>
              {pkg.tag && <span className="tag">{pkg.tag}</span>}
              <h3>{pkg.name}</h3>
              <div className="pc">
                {pkg.price}
                <small> {pkg.unit}</small>
              </div>
              <ul>
                {pkg.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
              <a
                className={`btn${pkg.featured ? " p" : ""} wa`}
                href={WA_URL}
                target="_blank"
                rel="noopener"
              >
                Consult this package
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
