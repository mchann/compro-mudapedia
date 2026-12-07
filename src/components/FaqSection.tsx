"use client";

import React, { useState } from "react";
import { FAQ_ITEMS } from "@/data/landing";
import { PlusIcon } from "./Icons";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="fq">
      <div className="wrap">
        <div className="fq-grid">
          <div className="fq-head">
            <div className="ey">/ 06</div>
            <h2>Frequently asked questions</h2>
            <p className="fq-sub">
              Everything you need to know about our timeline, process, and how we
              work together.
            </p>
          </div>

          <div className="fq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div className={`fq-item${isOpen ? " o" : ""}`} key={item.question}>
                  <button
                    type="button"
                    className="fq-q"
                    aria-expanded={isOpen}
                    aria-controls={`fq-a-${idx}`}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="fq-ic" aria-hidden="true">
                      <PlusIcon />
                    </span>
                  </button>
                  <div className="fq-a" id={`fq-a-${idx}`}>
                    <div className="fq-ai">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
