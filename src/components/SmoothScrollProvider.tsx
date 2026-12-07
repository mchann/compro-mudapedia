"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollTo: (target: string | HTMLElement, options?: { offset?: number }) => void;
  stop: () => void;
  start: () => void;
  reducedMotion: boolean;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
  reducedMotion: false,
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

const subscribeReducedMotion = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getReducedMotionServerSnapshot = () => false;

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const scrollTo = useCallback(
    (target: string | HTMLElement, options?: { offset?: number }) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, options);
      } else if (typeof target === "string") {
        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    },
    []
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const lenis = new Lenis({ lerp: 0.09 });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    lenis.on("scroll", ({ scroll, limit }) => {
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${limit ? scroll / limit : 0})`;
      }
      const fc = document.getElementById("fc");
      if (fc) {
        fc.classList.toggle("on", scroll > window.innerHeight * 0.7);
      }
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      if (rm) return;

      gsap.utils.toArray<HTMLElement>("h2:not(.sx2):not(.st-h)").forEach((h) => {
        gsap.from(h, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: h, start: "top 95%", once: true },
        });
      });

      ScrollTrigger.refresh();

      document.querySelectorAll<HTMLElement>(".mag").forEach((b) => {
        const x = gsap.quickTo(b, "x", { duration: 0.4 });
        const y = gsap.quickTo(b, "y", { duration: 0.4 });
        const onMove = (e: MouseEvent) => {
          const r = b.getBoundingClientRect();
          x((e.clientX - r.left - r.width / 2) * 0.3);
          y((e.clientY - r.top - r.height / 2) * 0.3);
        };
        const onLeave = () => {
          x(0);
          y(0);
        };
        b.addEventListener("mousemove", onMove);
        b.addEventListener("mouseleave", onLeave);
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo, stop, start, reducedMotion }}>
      <div id="bar" ref={barRef} />
      {children}
    </SmoothScrollContext.Provider>
  );
}
