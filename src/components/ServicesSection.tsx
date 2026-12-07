"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES, WA_URL } from "@/data/landing";
import { ChevronDownIcon } from "./Icons";

const pad = (n: number) => String(n).padStart(2, "0");

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const rollRef = useRef<HTMLSpanElement>(null);
  const lineFillRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPinned, setIsPinned] = useState(false);

  const serviceCount = SERVICES.length;
  const totalCols = serviceCount + 1;

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sx = sectionRef.current;
    const tk = trackRef.current;
    const rl = rollRef.current;
    const ln = lineFillRef.current;

    if (!sx || !tk || !rl || !ln || rm || !ScrollTrigger) {
      return;
    }

    sx.classList.add("sx-pin");
    setIsPinned(true);
    let cur = 0;

    const set = (i: number) => {
      if (i === cur) return;
      cur = i;
      setActiveIndex(i);
      gsap.to(rl, {
        yPercent: (-Math.min(i, serviceCount - 1) * 100) / serviceCount,
        duration: 0.7,
        ease: "power3.out",
        overwrite: true,
      });
    };

    const ctx = gsap.context(() => {
      const cols = Array.from(tk.children) as HTMLElement[];
      if (cols.length < 2) return;

      const step = () => cols[1].offsetLeft - cols[0].offsetLeft;

      gsap
        .timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: ".sxp",
            start: "top top",
            end: () =>
              "+=" +
              Math.round((totalCols - 1) * Math.max(window.innerHeight * 0.8, 460)),
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 2,
            onUpdate: (self) => set(Math.round(self.progress * (totalCols - 1))),
          },
        })
        .to(tk, { x: () => -step() * (totalCols - 1) }, 0)
        .to(ln, { scaleX: 1 }, 0)
        .to(".sxbg i:nth-child(1)", { rotation: 50 }, 0)
        .to(".sxbg i:nth-child(2)", { rotation: -60 }, 0)
        .to(".sxb svg", { opacity: 0, duration: 0.12 }, 0.88);

      gsap.from([".sxh .ey", ".sx2", ".sxm", ".sxs"], {
        y: 44,
        opacity: 0,
        duration: 1,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: sx, start: "top 72%", once: true },
      });

      gsap.from(cols, {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        delay: 0.25,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: sx, start: "top 72%", once: true },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
      sx.classList.remove("sx-pin");
      setIsPinned(false);
    };
  }, [serviceCount, totalCols]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className={`sx${isPinned ? " sx-pin" : ""}`}
    >
      <div className="sxp">
        <div className="sxbg" aria-hidden="true">
          <i />
          <i />
        </div>

        <div className="wrap sxh">
          <div className="ey">/ 02</div>
          <div className="sxt">
            <h2 className="sx2">
              Our
              <br />
              services
            </h2>
            <div className="sxm" aria-hidden="true">
              <span className="sxl">
                <i ref={lineFillRef} />
              </span>
              <span className="sxn">
                <span className="sxd">
                  <span className="sxr" ref={rollRef}>
                    {Array.from({ length: serviceCount }, (_, i) => (
                      <b key={i}>{pad(i + 1)}</b>
                    ))}
                  </span>
                </span>
                <sup>/{pad(serviceCount)}</sup>
              </span>
            </div>
          </div>
          <p className="sxs">
            From websites to custom systems, tailored to your business needs and
            workflows.
          </p>
        </div>

        <div className="sxv" id="sxv">
          <div className="sxk" id="sxk" ref={trackRef}>
            {SERVICES.map((service, idx) => (
              <article
                key={service.title}
                className={`sxc${isPinned && activeIndex === idx ? " on" : ""}`}
              >
                <h3>{service.title}</h3>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}

            <div
              className={`sxc sxcta${
                isPinned && activeIndex === totalCols - 1 ? " on" : ""
              }`}
            >
              <p>Haven&apos;t found what you&apos;re looking for?</p>
              <a className="sxbig wa" href={WA_URL} target="_blank" rel="noopener">
                Let&apos;s talk.
              </a>
              <small>Fast reply via WhatsApp</small>
            </div>
          </div>
        </div>

        <div className="sxb">
          <span>
            <b>02</b>Services
          </span>
          <ChevronDownIcon />
          <span />
        </div>
      </div>
    </section>
  );
}
