"use client";

import React, { useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS, type ProjectItem, type ProjectLayoutKind } from "@/data/landing";
import { ArrowUpRightIcon, PlusIcon } from "./Icons";

interface RectSpec {
  x: number;
  y: number;
  w: number;
  h: number;
  style?: React.CSSProperties;
}

const WH: React.CSSProperties = { background: "rgba(255,255,255,.88)" };
const AC: React.CSSProperties = { background: "var(--a)" };
const GL: React.CSSProperties = {
  background: "linear-gradient(160deg,var(--a),transparent)",
  opacity: 0.38,
};

function getLayoutRects(kind: ProjectLayoutKind): RectSpec[] {
  const top: RectSpec[] = [
    { x: 0, y: 0, w: 100, h: 11, style: { background: "rgba(255,255,255,.05)", borderRadius: 0 } },
    { x: 3, y: 4, w: 2.2, h: 3, style: { ...AC, borderRadius: "50%" } },
    { x: 62, y: 4.6, w: 8, h: 2 },
    { x: 74, y: 4.6, w: 8, h: 2 },
    { x: 86, y: 4.6, w: 8, h: 2 },
  ];

  switch (kind) {
    case "shop":
      return [
        ...top,
        { x: 6, y: 24, w: 36, h: 9, style: WH },
        { x: 6, y: 37, w: 26, h: 9, style: WH },
        { x: 6, y: 52, w: 30, h: 2.4 },
        { x: 6, y: 58, w: 22, h: 2.4 },
        { x: 6, y: 68, w: 13, h: 8, style: AC },
        { x: 50, y: 22, w: 21, h: 40, style: GL },
        { x: 74, y: 22, w: 21, h: 40, style: GL },
        { x: 50, y: 66, w: 21, h: 5 },
        { x: 74, y: 66, w: 14, h: 5 },
        { x: 50, y: 75, w: 10, h: 4, style: AC },
      ];
    case "book": {
      const cells: RectSpec[] = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 7; c++) {
          cells.push({
            x: 50 + c * 6.4,
            y: 24 + r * 15,
            w: 5.4,
            h: 12,
            style: r === 1 && c === 3 ? AC : undefined,
          });
        }
      }
      return [
        ...top,
        { x: 6, y: 24, w: 38, h: 9, style: WH },
        { x: 6, y: 37, w: 24, h: 9, style: WH },
        { x: 6, y: 56, w: 13, h: 8, style: AC },
        ...cells,
      ];
    }
    case "prof":
      return [
        ...top,
        { x: 6, y: 22, w: 70, h: 13, style: WH },
        { x: 6, y: 40, w: 52, h: 13, style: WH },
        { x: 6, y: 62, w: 14, h: 3, style: AC },
        { x: 6, y: 72, w: 28, h: 18, style: GL },
        { x: 38, y: 72, w: 28, h: 18, style: GL },
        { x: 70, y: 72, w: 24, h: 18, style: GL },
      ];
    case "app":
      return [
        ...top,
        { x: 6, y: 22, w: 30, h: 8, style: WH },
        { x: 6, y: 34, w: 22, h: 8, style: WH },
        { x: 6, y: 52, w: 36, h: 6 },
        { x: 6, y: 62, w: 36, h: 6 },
        { x: 6, y: 72, w: 36, h: 6 },
        { x: 52, y: 22, w: 42, h: 58, style: GL },
        { x: 56, y: 66, w: 20, h: 4, style: WH },
        { x: 56, y: 73, w: 12, h: 3, style: AC },
      ];
    case "dash": {
      const bars = [22, 34, 26, 44, 32, 50, 38].map((v, i) => ({
        x: 20 + i * 11,
        y: 90 - v,
        w: 8,
        h: v,
        style: i === 5 ? AC : { background: "rgba(255,255,255,.22)" },
      }));
      return [
        ...top,
        { x: 0, y: 11, w: 15, h: 89, style: { background: "rgba(255,255,255,.04)", borderRadius: 0 } },
        { x: 19, y: 18, w: 24, h: 16, style: GL },
        { x: 46, y: 18, w: 24, h: 16, style: GL },
        { x: 73, y: 18, w: 22, h: 16, style: GL },
        ...bars,
      ];
    }
  }
}

function ProjectShot({ project }: { project: ProjectItem }) {
  if (project.img) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.img}
        alt=""
        loading="lazy"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    );
  }

  const rects = getLayoutRects(project.kind);
  return (
    <div
      className="shot"
      style={{ "--h": project.hue } as React.CSSProperties}
    >
      {rects.map((rect, idx) => (
        <i
          key={idx}
          style={{
            left: `${rect.x}%`,
            top: `${rect.y}%`,
            width: `${rect.w}%`,
            height: `${rect.h}%`,
            ...rect.style,
          }}
        />
      ))}
    </div>
  );
}

export function ProjectsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 700);
  };

  return (
    <section id="projects">
      <div className="wrap">
        <div className="ey">/ 03</div>
        <h2>Project archive</h2>
        <p className="mute" style={{ marginTop: "16px" }}>
          A selection of projects we have built. Names and data on this page are
          placeholders.
        </p>

        <div className="pj" id="pj">
          {PROJECTS.map((project, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div className={`pr${isOpen ? " o" : ""}`} key={project.name}>
                <button
                  className="ph"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`pp${idx}`}
                  onClick={() => handleToggle(idx)}
                >
                  <span className="py">{project.year}</span>
                  <span className="pt">
                    <ProjectShot project={project} />
                  </span>
                  <h3>{project.name}</h3>
                  <span className="pm">{project.type}</span>
                  <span className="px">
                    <PlusIcon />
                  </span>
                </button>

                <div className="pp" id={`pp${idx}`}>
                  <div className="pi">
                    <div className="pw">
                      <div className="pv">
                        <ProjectShot project={project} />
                      </div>
                      <div className="po">
                        <div>
                          <h4>{project.name}</h4>
                          <p>{project.description}</p>
                          <ul>
                            {project.features.map((feat) => (
                              <li key={feat}>{feat}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="pf">
                          <div className="ch">
                            {project.stack.map((tech) => (
                              <span key={tech}>{tech}</span>
                            ))}
                          </div>
                          <a
                            className="vs"
                            href={`https://${project.url}`}
                            target="_blank"
                            rel="noopener"
                          >
                            Visit site
                            <ArrowUpRightIcon />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
