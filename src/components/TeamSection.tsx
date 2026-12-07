"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { TEAM_MEMBERS, TEAM_TABS, type TeamCategory } from "@/data/landing";
import { ArrowUpRightIcon } from "./Icons";
import { ProfileDrawer } from "./ProfileDrawer";

const CATEGORY_LABELS: Record<TeamCategory, string> = {
  core: "Core team",
  intern: "Intern",
  alumni: "Alumni",
};

const STUDIO_CARD_BG =
  "radial-gradient(circle at 50% 24%, rgba(124, 147, 240, 0.14), rgba(10, 14, 26, 0.96) 72%), #080C16";

export function TeamSection() {
  const [group, setGroup] = useState<TeamCategory>("core");
  const [cur, setCur] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef({ down: false, drag: false, startX: 0 });
  const isFirstBioRender = useRef(true);

  const list = useMemo(
    () => TEAM_MEMBERS.filter((m) => m.category === group),
    [group]
  );

  const activeMember = list[cur] ?? list[0];

  const layoutCards = useCallback(() => {
    const sl = sliderRef.current;
    if (!sl) return;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const W = sl.clientWidth < 420 ? 150 : 230;
    const cards = Array.from(sl.children) as HTMLElement[];

    cards.forEach((c, i) => {
      const d = i - cur;
      const a = Math.abs(d);
      const scale = a === 0 ? 1.08 : 0.84 - (Math.min(a, 3) - 1) * 0.12;
      gsap.to(c, {
        x: d * W,
        scale,
        opacity: a > 2 ? 0 : 1 - a * 0.36,
        rotateY: d * -14,
        zIndex: 10 - a,
        filter: a === 0 ? "brightness(1) blur(0px)" : "brightness(0.45) blur(1px)",
        duration: rm ? 0 : 0.8,
        ease: "power3.out",
      });
    });
  }, [cur]);

  useEffect(() => {
    layoutCards();
    window.addEventListener("resize", layoutCards);
    return () => window.removeEventListener("resize", layoutCards);
  }, [layoutCards, group]);

  useEffect(() => {
    const bio = bioRef.current;
    if (!bio) return;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm || isFirstBioRender.current) {
      isFirstBioRender.current = false;
      return;
    }

    gsap.fromTo(
      Array.from(bio.children),
      { y: 24, opacity: 0, filter: "blur(6px)" },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
      }
    );
  }, [group, cur]);

  const go = useCallback(
    (nextIndex: number) => {
      const n = list.length;
      if (nextIndex >= n || nextIndex < 0) {
        const keys = TEAM_TABS.map((t) => t.key);
        const nextGroupIdx =
          (keys.indexOf(group) + (nextIndex < 0 ? -1 : 1) + keys.length) %
          keys.length;
        const nextGroup = keys[nextGroupIdx];
        const nextList = TEAM_MEMBERS.filter((m) => m.category === nextGroup);
        setGroup(nextGroup);
        setCur(nextIndex < 0 ? nextList.length - 1 : 0);
        return;
      }
      setCur(nextIndex);
    },
    [group, list.length]
  );

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (
        dragStateRef.current.down &&
        Math.abs(e.clientX - dragStateRef.current.startX) > 8
      ) {
        dragStateRef.current.drag = true;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragStateRef.current.down) return;
      dragStateRef.current.down = false;
      const d = e.clientX - dragStateRef.current.startX;
      if (Math.abs(d) > 50) {
        go(cur + (d < 0 ? 1 : -1));
      }
      setTimeout(() => {
        dragStateRef.current.drag = false;
      }, 30);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [cur, go]);

  return (
    <>
      <section id="team">
        <div className="wrap">
          <div className="ey">/ 05</div>
          <h2>Our team</h2>

          <div className="tb" id="tb" role="tablist" aria-label="Team groups">
            {TEAM_TABS.map((tab) => {
              const count = TEAM_MEMBERS.filter(
                (m) => m.category === tab.key
              ).length;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={group === tab.key}
                  onClick={() => {
                    if (tab.key === group) return;
                    setGroup(tab.key);
                    setCur(0);
                  }}
                >
                  {tab.label}
                  <sup>{count}</sup>
                </button>
              );
            })}
          </div>

          <div className="tw">
            <div
              className="sl"
              id="sl"
              ref={sliderRef}
              tabIndex={0}
              aria-label="Team cards, swipe to select"
              onPointerDown={(e) => {
                dragStateRef.current.down = true;
                dragStateRef.current.drag = false;
                dragStateRef.current.startX = e.clientX;
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") go(cur + 1);
                if (e.key === "ArrowLeft") go(cur - 1);
              }}
            >
              {list.map((member, i) => (
                <div
                  key={member.name}
                  className="tc"
                  style={{ background: STUDIO_CARD_BG }}
                  onClick={(e) => {
                    if (dragStateRef.current.drag) return;
                    setCur(i);
                    if ((e.target as HTMLElement).closest(".ta")) {
                      setDrawerOpen(true);
                    }
                  }}
                >
                  {member.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="tc-img"
                      style={
                        member.photoPosition
                          ? { objectPosition: member.photoPosition }
                          : undefined
                      }
                      draggable={false}
                    />
                  ) : (
                    <i>{member.initials}</i>
                  )}
                  <em />
                  <span
                    className="ta"
                    role="button"
                    tabIndex={0}
                    aria-label={`View full profile of ${member.name}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        setCur(i);
                        setDrawerOpen(true);
                      }
                    }}
                  >
                    <ArrowUpRightIcon />
                  </span>
                  <b>{member.name}</b>
                </div>
              ))}
            </div>

            <div className="bio" id="bio" ref={bioRef} aria-live="polite">
              {activeMember && (
                <>
                  <span className="tg">
                    {CATEGORY_LABELS[activeMember.category]} · {activeMember.period}
                  </span>
                  <h3>{activeMember.name}</h3>
                  <div className="rl">{activeMember.role}</div>
                  <p>{activeMember.bio}</p>

                  <h4>Technical skills</h4>
                  <div className="ch">
                    {activeMember.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>

                  <h4>Projects worked on</h4>
                  <ul>
                    {activeMember.works.map((work) => (
                      <li key={work}>{work}</li>
                    ))}
                  </ul>

                  <div className="ctl">
                    <button
                      type="button"
                      aria-label="Previous"
                      id="pv2"
                      onClick={() => go(cur - 1)}
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      aria-label="Next"
                      id="nx"
                      onClick={() => go(cur + 1)}
                    >
                      →
                    </button>
                    <button
                      type="button"
                      className="ob"
                      id="ob"
                      onClick={() => setDrawerOpen(true)}
                    >
                      Full profile
                      <ArrowUpRightIcon />
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <ProfileDrawer
        isOpen={drawerOpen}
        member={activeMember ?? null}
        index={cur}
        total={list.length}
        categoryLabel={CATEGORY_LABELS[group]}
        onClose={() => setDrawerOpen(false)}
        onStep={(delta) => go(cur + delta)}
      />
    </>
  );
}
