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
              <li><a href="#features">Features</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="#plans">Plans</a></li>
              <li><a href="#safety">Safety</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>

            <div className="nav-actions">
              <a href="#safety" className="btn btn-outline">Safety Center</a>
              <a href="#download" className="btn btn-primary">Download App</a>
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
          <a href="#features" onClick={() => setOpen(false)}>Features</a>
          <a href="#how-it-works" onClick={() => setOpen(false)}>How It Works</a>
          <a href="#plans" onClick={() => setOpen(false)}>Plans</a>
          <a href="#safety" onClick={() => setOpen(false)}>Safety</a>
          <a href="#faq" onClick={() => setOpen(false)}>FAQ</a>
          <a href="#download" className="btn btn-primary" style={{ marginTop: 8 }} onClick={() => setOpen(false)}>
            Download App
          </a>
        </nav>
      ) : null}
    </header>
  );
}
