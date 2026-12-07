"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STATEMENT_SLIDES } from "@/data/landing";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sectionEl = sectionRef.current;
    if (!sectionEl || rm) return;

    sectionEl.classList.add("st-pin");

    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray<HTMLElement>(".sts");
      if (slides.length < 2) return;

      const s0Words = slides[0].querySelectorAll<HTMLElement>(".stw");
      const s1Words = slides[1].querySelectorAll<HTMLElement>(".stw");
      const s0Meta = slides[0].querySelectorAll<HTMLElement>(".st-ey, .st-sub");
      const s1Meta = slides[1].querySelectorAll<HTMLElement>(".st-ey, .st-sub");

      gsap.set(slides[0], { autoAlpha: 1, y: 0 });
      gsap.set(slides[1], { autoAlpha: 0, y: 24 });
      gsap.set(s0Words, { opacity: 0.14 });
      gsap.set(s1Words, { opacity: 0.14 });
      gsap.set(s0Meta, { opacity: 0.25, y: 8 });
      gsap.set(s1Meta, { opacity: 0, y: 10 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".stp",
          start: "top top",
          end: () => "+=" + Math.round(window.innerHeight * 2.2),
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 3,
          onUpdate: (self) => {
            setActiveSlide(self.progress >= 0.48 ? 1 : 0);
          },
        },
      });

      // Slide 1 reveal
      tl.to(s0Meta, { opacity: 1, y: 0, duration: 0.12 }, 0.02)
        .to(s0Words, { opacity: 1, stagger: 0.05, duration: 0.28 }, 0.02)
        .to(".stbg", { yPercent: -5, duration: 0.5 }, 0)
        // Transition Slide 1 -> Slide 2
        .to(slides[0], { autoAlpha: 0, y: -24, duration: 0.1 }, 0.4)
        .to(slides[1], { autoAlpha: 1, y: 0, duration: 0.1 }, 0.48)
        // Slide 2 reveal
        .to(s1Meta, { opacity: 1, y: 0, duration: 0.12 }, 0.5)
        .to(s1Words, { opacity: 1, stagger: 0.045, duration: 0.3 }, 0.52)
        .to(".stbg", { yPercent: 5, duration: 0.45 }, 0.5)
        // Brief hold at end before unpinning
        .to({}, { duration: 0.1 }, 0.9);

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => {
      ctx.revert();
      sectionEl.classList.remove("st-pin");
    };
  }, []);

  return (
    <section
      id="statement"
      ref={sectionRef}
      className="st"
    >
      <div className="stp">
        <div className="stbg" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="stc">
          {STATEMENT_SLIDES.map((slide, sIdx) => {
            const words = slide.headline.split(" ");
            return (
              <div className="sts" key={slide.eyebrow}>
                <span className="st-ey">{slide.eyebrow}</span>
                <h2 className="st-h">
                  {words.map((word, wIdx) => (
                    <React.Fragment key={`${sIdx}-${wIdx}`}>
                      <span className="stw">{word}</span>
                      {wIdx < words.length - 1 ? " " : ""}
                    </React.Fragment>
                  ))}
                </h2>
                <p className="st-sub">{slide.subtitle}</p>
              </div>
            );
          })}
        </div>

        <div className="stb">
          <div className="st-prog" aria-hidden="true">
            <span>
              {String(activeSlide + 1).padStart(2, "0")} /{" "}
              {String(STATEMENT_SLIDES.length).padStart(2, "0")}
            </span>
            <div className="st-segs">
              {STATEMENT_SLIDES.map((_, idx) => (
                <i
                  key={idx}
                  className={idx <= activeSlide ? "on" : undefined}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            className="st-skip"
            onClick={() => scrollTo("#about", { offset: 0 })}
          >
            Skip
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M8 3v10M4 9l4 4 4-4" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
