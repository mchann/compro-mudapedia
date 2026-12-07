import React from "react";
import { WA_URL } from "@/data/landing";

export function ContactSection() {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="ey">/ 06</div>
        <h2>Let&apos;s bring your project to life.</h2>
        <div className="cr">
          <a
            className="btn p wa mag"
            href={WA_URL}
            target="_blank"
            rel="noopener"
          >
            Contact via WhatsApp
          </a>
          <span className="mute">halo@mudapedia.example</span>
          <span className="mute">@mudapedia.id</span>
        </div>
      </div>
    </section>
  );
}
