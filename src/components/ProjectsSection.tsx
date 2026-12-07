"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/landing";
import { ArrowUpRightIcon } from "./Icons";
import { ProjectShot } from "./ProjectShot";
import { usePageTransition } from "./PageTransitionProvider";

gsap.registerPlugin(ScrollTrigger);

type FilterValue = "All" | ProjectCategory;

function ProjectCard({ project }: { project: ProjectItem }) {
  const { navigateWithCurtain } = usePageTransition();

  return (
    <a
      href={`/projects/${project.slug}`}
      className="pj-card"
      onClick={(e) => {
        e.preventDefault();
        navigateWithCurtain(`/projects/${project.slug}`);
      }}
    >
      <div className="pj-card-media">
        <ProjectShot project={project} />
        <span className="pj-badge">{project.year}</span>
      </div>

      <div className="pj-card-foot">
        <div className="pj-card-title">
          <span className="pj-slash" aria-hidden="true">
            /
          </span>
          <h3>{project.name}</h3>
          <span className="pj-cat-label">({project.category})</span>
        </div>
        <p className="pj-card-summary">{project.description}</p>
      </div>
    </a>
  );
}

export function ProjectsSection({ limit }: { limit?: number }) {
  const { navigateWithCurtain } = usePageTransition();
  const [activeCategory, setActiveCategory] = useState<FilterValue>("All");

  const categories = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    PROJECTS.forEach((p) => {
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1);
    });
    return [
      { key: "All" as const, count: PROJECTS.length },
      ...Array.from(counts.entries()).map(([key, count]) => ({ key, count })),
    ];
  }, []);

  const filteredProjects = useMemo(
    () =>
      activeCategory === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const displayedProjects = useMemo(
    () => (limit ? filteredProjects.slice(0, limit) : filteredProjects),
    [filteredProjects, limit]
  );

  const handleSelectCategory = (cat: FilterValue) => {
    setActiveCategory(cat);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  };

  return (
    <section id="projects">
      <div className="wrap">
        <div className="ey">/ 03</div>

        <div className="pj-head">
          <h2 className="pj-title">
            Project archive <ArrowUpRightIcon />
          </h2>
          <p className="pj-desc">
            Select a category and explore an overview of our projects.
          </p>
        </div>

        <div className="pj-tabs" role="tablist" aria-label="Project categories">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.key}
              onClick={() => handleSelectCategory(cat.key)}
            >
              {cat.key}
              <sup>{cat.count}</sup>
            </button>
          ))}
        </div>

        <div className="pj-grid" id="pj">
          {displayedProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        {limit && (
          <div className="pj-more">
            <Link
              href="/projects"
              className="btn pj-all-btn"
              onClick={(e) => {
                e.preventDefault();
                navigateWithCurtain("/projects");
              }}
            >
              View all projects
              <ArrowUpRightIcon />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
