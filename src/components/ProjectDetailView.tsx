"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import type { ProjectItem } from "@/data/landing";
import { ArrowUpRightIcon } from "./Icons";
import { ProjectShot } from "./ProjectShot";
import { usePageTransition } from "./PageTransitionProvider";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface ProjectDetailViewProps {
  project: ProjectItem;
  nextProject: ProjectItem;
}

export function ProjectDetailView({
  project,
  nextProject,
}: ProjectDetailViewProps) {
  const { navigateWithCurtain } = usePageTransition();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm) return;

    const ctx = gsap.context(() => {
      gsap.from(".pd-anim", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, rootRef);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <div ref={rootRef} className="pd-page">
      <Navbar />

      <main className="pd-main">
        <div className="wrap">
          <div className="pd-top pd-anim">
            <nav className="pd-crumb" aria-label="Breadcrumb">
              <Link
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithCurtain("/");
                }}
              >
                Home
              </Link>
              <span>/</span>
              <Link
                href="/#projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithCurtain("/#projects");
                }}
              >
                Projects
              </Link>
              <span>/</span>
              <b>{project.name}</b>
            </nav>

            <div className="pd-top-meta">
              <span>{project.category}</span>
              <span>{project.year}</span>
              <Link
                href="/#projects"
                className="pd-back"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithCurtain("/#projects");
                }}
              >
                All projects
                <ArrowUpRightIcon />
              </Link>
            </div>
          </div>

          <h1 className="pd-h1 pd-anim">{project.headline}</h1>

          <div className="pd-hero-shot pd-anim">
            <ProjectShot project={project} />
          </div>

          <div className="pd-grid">
            <div className="pd-block pd-anim">
              <span className="pd-ey">The challenge</span>
              <p className="pd-lead">{project.challenge}</p>
            </div>

            <div className="pd-block pd-anim">
              <span className="pd-ey">Our approach</span>
              <p className="pd-body">{project.approach}</p>

              <ul className="pd-feats">
                {project.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>

              <div className="ch" style={{ marginTop: "24px" }}>
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </div>

          <dl className="pd-meta-row pd-anim">
            <div>
              <dt>Client</dt>
              <dd>{project.name}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{project.category}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>Services</dt>
              <dd>{project.services.join(", ")}</dd>
            </div>
            <div>
              <dt>Website</dt>
              <dd>
                <a
                  href={`https://${project.url}`}
                  target="_blank"
                  rel="noopener"
                  className="pd-ext"
                >
                  {project.url}
                  <ArrowUpRightIcon />
                </a>
              </dd>
            </div>
          </dl>

          <div className="pd-next pd-anim">
            <div className="pd-next-top">
              <span className="pd-ey">Next project</span>
              <Link
                href="/#projects"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithCurtain("/#projects");
                }}
              >
                All projects <ArrowUpRightIcon />
              </Link>
            </div>
            <a
              href={`/projects/${nextProject.slug}`}
              className="pd-next-link"
              onClick={(e) => {
                e.preventDefault();
                navigateWithCurtain(`/projects/${nextProject.slug}`);
              }}
            >
              <span>{nextProject.name}</span>
              <span className="pd-next-sep" aria-hidden="true">
                —
              </span>
              <span className="pd-next-ghost" aria-hidden="true">
                {nextProject.name}
              </span>
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
