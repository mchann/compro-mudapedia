"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TRACK_RECORDS } from "@/data/landing";

gsap.registerPlugin(ScrollTrigger);

export function TrackRecord() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      if (!rm) {
        gsap.from(".rw", {
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          scrollTrigger: { trigger: ".nr", start: "top 85%" },
        });
      }

      sectionEl.querySelectorAll<HTMLElement>("[data-n]").forEach((el) => {
        const n = Number(el.dataset.n || 0);
        const o = { v: 0 };

        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () => {
            if (!rm) {
              gsap.fromTo(
                el,
                { yPercent: 100 },
                { yPercent: 0, duration: 1.1, ease: "expo.out" }
              );
            }
            gsap.to(o, {
              v: n,
              duration: rm ? 0 : 1.6,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = `${Math.round(o.v)}+`;
              },
            });
          },
        });
      });

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef}>
      <div className="wrap">
        <div className="ey">/ 01</div>
        <h2>Mudapedia track record</h2>
        <p className="lead">
          A digital development studio focused on websites, applications, and business
          systems, with measurable processes and transparent communication.
        </p>
        <div className="nr">
          {TRACK_RECORDS.map((row) => (
            <div className="rw" key={row.label}>
              <div className="lb">
                <span>{row.label}</span>
                <small>{row.sublabel}</small>
              </div>
              <div className="nb">
                <b data-n={row.value}>{row.value}+</b>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
