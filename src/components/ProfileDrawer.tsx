"use client";

import React, { useEffect, useRef } from "react";
import type { TeamMember } from "@/data/landing";
import { ArrowUpRightIcon } from "./Icons";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface ProfileDrawerProps {
  isOpen: boolean;
  member: TeamMember | null;
  index: number;
  total: number;
  categoryLabel: string;
  onClose: () => void;
  onStep: (delta: number) => void;
}

const grad = (hue: number) =>
  `linear-gradient(160deg,hsl(${hue} 55% 22%),hsl(${hue + 20} 60% 7%))`;

export function ProfileDrawer({
  isOpen,
  member,
  index,
  total,
  categoryLabel,
  onClose,
  onStep,
}: ProfileDrawerProps) {
  const { stop, start } = useSmoothScroll();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dqRef = useRef<HTMLDivElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      lastFocusRef.current = document.activeElement as HTMLElement | null;
      stop();
      closeBtnRef.current?.focus();
    } else {
      start();
      lastFocusRef.current?.focus?.();
    }
  }, [isOpen, stop, start]);

  useEffect(() => {
    if (isOpen && dqRef.current) {
      dqRef.current.scrollTop = 0;
    }
  }, [isOpen, index, member]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose, onStep]);

  return (
    <div
      className={`dg${isOpen ? " on" : ""}`}
      id="dg"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="dq"
        ref={dqRef}
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-labelledby="dtt"
      >
        <div className="dtp">
          <span className="dcn" id="dcn">
            {member
              ? `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")} · ${categoryLabel}`
              : ""}
          </span>
          <div className="dbt">
            <button type="button" id="dpv" aria-label="Previous" onClick={() => onStep(-1)}>
              ←
            </button>
            <button type="button" id="dnx" aria-label="Next" onClick={() => onStep(1)}>
              →
            </button>
            <button
              type="button"
              id="dx"
              ref={closeBtnRef}
              aria-label="Close"
              onClick={onClose}
            >
              ×
            </button>
          </div>
        </div>

        <div id="dtb">
          {member && (
            <div className="db">
              <div>
                <div className="dc" style={{ background: grad(member.hue) }}>
                  <i>{member.initials}</i>
                  <em />
                </div>
                <dl className="df">
                  <div>
                    <dt>Status</dt>
                    <dd>{categoryLabel}</dd>
                  </div>
                  <div>
                    <dt>Period</dt>
                    <dd>{member.period}</dd>
                  </div>
                  <div>
                    <dt>{member.meta[0]}</dt>
                    <dd>{member.meta[1]}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${member.email}`}>{member.email}</a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="dr">
                <span className="tg">{categoryLabel}</span>
                <h3 id="dtt">{member.name}</h3>
                <div className="rl">{member.role}</div>
                <p className="dp">{member.bio}</p>

                <h4>Technical skills</h4>
                <div className="ch">
                  {member.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

                <h4>Projects worked on</h4>
                <ul>
                  {member.works.map((work) => (
                    <li key={work}>
                      <a href={`https://${work}`} target="_blank" rel="noopener">
                        {work}
                        <ArrowUpRightIcon />
                      </a>
                    </li>
                  ))}
                </ul>

                <h4>Profiles</h4>
                <ul>
                  {member.links.map((link) => (
                    <li key={link}>
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        {link}
                        <ArrowUpRightIcon />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
