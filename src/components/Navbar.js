'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar({ simple = false }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link href="/" className="brand-link" aria-label="Viraag Home">
          <img src="/logo.png" alt="Viraag — The love key" className="brand-logo" />
        </Link>

        {!simple ? (
          <>
            <ul className="nav-links">
              <li><Link href="/features">Features</Link></li>
              <li><Link href="/how-it-works">How It Works</Link></li>
              <li><Link href="/plans">Plans</Link></li>
              <li><Link href="/safety">Safety</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>

            <div className="nav-actions">
              <Link href="/safety" className="btn btn-outline">Safety Center</Link>
              <Link href="/download" className="btn btn-primary">Download App</Link>
            </div>

            <button
              type="button"
              className="mobile-toggle"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((prev) => !prev)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </>
        ) : (
          <div className="nav-actions">
            <Link href="/" className="btn btn-outline">← Back to Home</Link>
          </div>
        )}
      </div>

      {!simple && open ? (
        <nav className="mobile-menu" aria-label="Mobile Navigation">
          <Link href="/features" onClick={() => setOpen(false)}>Features</Link>
          <Link href="/how-it-works" onClick={() => setOpen(false)}>How It Works</Link>
          <Link href="/plans" onClick={() => setOpen(false)}>Plans</Link>
          <Link href="/safety" onClick={() => setOpen(false)}>Safety</Link>
          <Link href="/faq" onClick={() => setOpen(false)}>FAQ</Link>
          <Link href="/download" className="btn btn-primary" style={{ marginTop: 8 }} onClick={() => setOpen(false)}>
            Download App
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
