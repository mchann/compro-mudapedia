import React from "react";

export function Footer() {
  return (
    <footer>
      <div className="wm" aria-hidden="true">
        MUDAPEDIA
      </div>
      <div className="fb wrap">
        <div>
          <span className="fe">Connect with us</span>
          <div className="so">
            <a href="#" aria-label="Instagram">
              IG
            </a>
            <a href="#" aria-label="LinkedIn">
              in
            </a>
            <a href="#" aria-label="GitHub">
              GH
            </a>
            <a href="#" aria-label="X">
              X
            </a>
          </div>
          <div className="fm">
            <a href="mailto:mudapedigital@gmail.com">mudapedigital@gmail.com</a>
          </div>
        </div>
        <div className="fr">
          <nav>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </nav>
          <p>
            © 2026 Mudapedia Digital Indonesia. All rights reserved. Names,
            contacts, and data on this page are placeholders.
          </p>
        </div>
      </div>
    </footer>
  );
}
