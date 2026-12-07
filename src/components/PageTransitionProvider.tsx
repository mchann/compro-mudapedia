"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PageTransitionContextValue {
  navigateWithCurtain: (href: string) => void;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  navigateWithCurtain: () => {},
});

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);
  const pendingHrefRef = useRef<string | null>(null);

  const navigateWithCurtain = useCallback(
    (href: string) => {
      if (isTransitioningRef.current) return;

      const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const curtain = curtainRef.current;

      if (rm || !curtain) {
        router.push(href);
        return;
      }

      const [targetPath] = href.split("#");
      if (targetPath === pathname && href.includes("#")) {
        router.push(href);
        return;
      }

      isTransitioningRef.current = true;
      pendingHrefRef.current = href;

      gsap.killTweensOf(curtain);
      gsap.set(curtain, {
        yPercent: 105,
        borderTopLeftRadius: "50% 22vh",
        borderTopRightRadius: "50% 22vh",
        visibility: "visible",
      });

      gsap.to(curtain, {
        yPercent: 0,
        borderTopLeftRadius: "0% 0vh",
        borderTopRightRadius: "0% 0vh",
        duration: 0.55,
        ease: "power3.inOut",
        onComplete: () => {
          router.push(href);
        },
      });
    },
    [pathname, router]
  );

  useEffect(() => {
    const curtain = curtainRef.current;
    if (!curtain || !isTransitioningRef.current) return;

    window.scrollTo(0, 0);

    const timer = window.setTimeout(() => {
      gsap.to(curtain, {
        yPercent: -105,
        duration: 0.55,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(curtain, { yPercent: 105, visibility: "hidden" });
          isTransitioningRef.current = false;
          pendingHrefRef.current = null;
          ScrollTrigger.refresh();
        },
      });
    }, 60);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <PageTransitionContext.Provider value={{ navigateWithCurtain }}>
      {children}
      <div className="pt-curtain" ref={curtainRef} aria-hidden="true" />
    </PageTransitionContext.Provider>
  );
}
