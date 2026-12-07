"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { WA_URL } from "@/data/landing";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches || reducedMotion;

    const ctx = gsap.context(() => {
      if (rm) return;

      gsap.set(".ln>span", { yPercent: 110 });
      gsap.set(".hp", { opacity: 0, y: 20 });

      gsap
        .timeline({ delay: 0.2 })
        .to(".ln>span", {
          yPercent: 0,
          duration: 1.2,
          stagger: 0.12,
          ease: "expo.out",
        })
        .to(
          ".hp",
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=.7"
        );

      const panelEl = document.getElementById("panel");
      if (panelEl) {
        const sc = (end: string) => ({
          trigger: panelEl,
          start: "top bottom",
          end,
          scrub: true,
          invalidateOnRefresh: true,
        });

        gsap.to(".hr", { opacity: 0, y: -36, ease: "none", immediateRender: false, scrollTrigger: sc("top 40%") });
        gsap.to(".ebw", { opacity: 0, ease: "none", immediateRender: false, scrollTrigger: sc("top 55%") });

        const lines = gsap.utils.toArray<HTMLElement>("#hero h1 .ln");
        [-120, -86, -58].forEach((y, i) => {
          if (lines[i]) {
            gsap.to(lines[i], {
              y,
              opacity: 0.14,
              ease: "none",
              immediateRender: false,
              scrollTrigger: sc("top top"),
            });
          }
        });

        gsap.to("#cv", { opacity: 0.12, ease: "none", immediateRender: false, scrollTrigger: sc("top top") });
        gsap.to(".hd", { opacity: 0.55, ease: "none", immediateRender: false, scrollTrigger: sc("top top") });
        ScrollTrigger.refresh();
      }
    }, heroRef);

    // Three.js dot field
    const cv = canvasRef.current;
    const heroEl = heroRef.current;
    if (!cv || !heroEl) {
      return () => ctx.revert();
    }

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: true });
    } catch {
      return () => ctx.revert();
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.set(0, 4.2, 9);
    camera.lookAt(0, 0, -2);

    const mob = window.innerWidth < 700;
    const X = mob ? 70 : 130;
    const Z = mob ? 50 : 80;
    const N = X * Z;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < X; i++) {
      for (let j = 0; j < Z; j++) {
        const k = (i * Z + j) * 3;
        pos[k] = (i / X - 0.5) * 34;
        pos[k + 2] = (j / Z - 0.5) * 24 - 4;
      }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const material = new THREE.PointsMaterial({
      color: 0x7c93f0,
      size: 0.055,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    });
    scene.add(new THREE.Points(geometry, material));

    let mx = 0;
    let my = 0;
    let vis = true;

    const onPointerMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove);

    const observer = new IntersectionObserver((entries) => {
      vis = entries[0]?.isIntersecting ?? true;
    });
    observer.observe(heroEl);

    const resize = () => {
      const parent = cv.parentElement;
      if (!parent || !renderer) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", resize);
    resize();

    const renderTick = (t: number) => {
      if (!vis || !renderer) return;
      const a = geometry.attributes.position.array as Float32Array;
      const tt = rm ? 0 : t;
      for (let i = 0; i < X; i++) {
        for (let j = 0; j < Z; j++) {
          const k = (i * Z + j) * 3;
          const x = a[k];
          const z = a[k + 2];
          const dx = x - mx * 12;
          const dz = z - (my * 6 - 2);
          const d = Math.exp(-(dx * dx + dz * dz) / 14);
          a[k + 1] =
            Math.sin(x * 0.45 + tt * 0.7) * 0.55 +
            Math.cos(z * 0.5 + tt * 0.5) * 0.45 +
            d * 1.3 -
            1.5;
        }
      }
      geometry.attributes.position.needsUpdate = true;
      camera.position.x = mx * 1.2;
      camera.lookAt(0, 0, -2);
      renderer.render(scene, camera);
    };

    gsap.ticker.add(renderTick);

    return () => {
      ctx.revert();
      gsap.ticker.remove(renderTick);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", resize);
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
    };
  }, [reducedMotion]);

  return (
    <header id="hero" ref={heroRef}>
      <canvas id="cv" ref={canvasRef} />
      <div className="hw wrap">
        <div className="ht">
          <div className="ebw">
            <div className="eb hp">Digital development studio in Indonesia</div>
          </div>
          <h1>
            <span className="ln">
              <span>Speed across</span>
            </span>
            <span className="ln">
              <span>Web3, Blockchain,</span>
            </span>
            <span className="ln">
              <span>
                and Crypto<i>.</i>
              </span>
            </span>
          </h1>
        </div>
        <div className="hr">
          <p className="hp">
            Mudapedia Digital Indonesia helps businesses build reliable, fast, and
            scalable websites, applications, and digital systems.
          </p>
          <div className="ha hp">
            <div className="hs">
              <b>48+</b>
              <span>
                completed projects
                <br />
                32 active clients
              </span>
            </div>
            <a className="btn p wa" href={WA_URL} target="_blank" rel="noopener">
              Schedule a consultation
            </a>
          </div>
        </div>
      </div>
      <div className="hd" />
    </header>
  );
}
