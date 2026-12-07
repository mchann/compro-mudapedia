import React from "react";
import { WA_URL } from "@/data/landing";
import { LogoMark } from "./Icons";

export function FloatingConsult() {
  return (
    <a className="fc wa" id="fc" href={WA_URL} target="_blank" rel="noopener">
      <span className="fc-ic" aria-hidden="true">
        <LogoMark width={22} height={13} />
      </span>
      Consult
    </a>
  );
}
