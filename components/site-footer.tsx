'use client';

import Link from 'next/link';
import { useState } from 'react';

const emailComposeUrl =
  'https://mail.google.com/mail/?view=cm&fs=1&to=codiiitechpvtltd@gmail.com&su=Inquiry&body=Hello Codiiitech Team';

export function SiteFooter() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-intro">
          <Link className="footer-brand" href="/">
            <img src="/assets/CodiiiTech-Logo1.png" alt="CodiiiTech" />
          </Link>
          <p>We turn ambitious ideas into useful, high-performing digital products.</p>
          <span className="footer-note"><span className="status-dot" /> Building future-ready software</span>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>
          <Link href="/about">About us</Link>
          <Link href="/services">Our services</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/career">Careers</Link>
        </div>

        <div className="footer-column">
          <h2>Say hello</h2>
          <a href="tel:+917020215508">+91 70202 15508</a>
          <a href={emailComposeUrl}>codiiitechpvtltd@gmail.com</a>
          <span>Mumbai, Maharashtra, India</span>
          <Link href="/comming-soon">LinkedIn <span aria-hidden="true">↗</span></Link>
        </div>
      </div>

      {privacyOpen && (
        <div className="privacy-popover">
          <button
            aria-label="Close privacy summary"
            className="privacy-close"
            onClick={() => setPrivacyOpen(false)}
            type="button"
          >
            ×
          </button>
          <p className="eyebrow">Your privacy matters</p>
          <p>
            We use the information you share to respond to your enquiries, provide our services,
            improve the website and meet legal requirements. We protect your information and do
            not sell your personal data.
          </p>
          <Link href="/privacy" onClick={() => setPrivacyOpen(false)}>Read our full privacy policy ↗</Link>
        </div>
      )}

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} CodiiiTech Pvt Ltd. All rights reserved.</span>
        <button className="privacy-trigger" onClick={() => setPrivacyOpen((open) => !open)} type="button">
          Privacy policy
        </button>
        <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} type="button">
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
