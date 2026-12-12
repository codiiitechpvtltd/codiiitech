'use client';

import Link from 'next/link';
import { useState } from 'react';

const navigation = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'Contact', href: '/contact' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="CodiiiTech home" onClick={() => setMenuOpen(false)}>
            <img src="/assets/CodiiiTech-Logo1.png" alt="CodiiiTech" />
          </Link>

          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span />
            <span />
          </button>

          <nav aria-label="Main navigation" className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
            {navigation.map((item) => (
              <Link href={item.href} key={item.label} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link className="nav-cta" href="/contact" onClick={() => setMenuOpen(false)}>
              Let&apos;s talk <span aria-hidden="true">↗</span>
            </Link>
          </nav>
        </div>
      </header>

      <div aria-label="CodiiiTech services" className="ticker">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div aria-hidden={copy === 1} className="ticker-group" key={copy}>
              <span>Digital products, built for what&apos;s next</span>
              <i />
              <span>Web engineering</span>
              <i />
              <span>Cloud &amp; mobile</span>
              <i />
              <span>Product design</span>
              <i />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
