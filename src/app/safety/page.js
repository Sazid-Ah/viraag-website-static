import Link from 'next/link';
import { ShieldCheck, Ban, BellOff, Headphones } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Safety Center — Viraag',
  description:
    'Learn how Viraag protects your safety and privacy with selfie verification, one-tap block & report, call muting, and 24x7 support.',
};

export default function SafetyPage() {
  return (
    <>
      <Navbar />
      <section className="legal-hero">
        <div className="container">
          <h1>Viraag Safety Center</h1>
          <p>
            Every profile, report, and block is backed by our dedicated Trust &amp; Safety team with 24×7 support and instant privacy controls.
          </p>
        </div>
      </section>

      <main className="section">
        <div className="container">
          <div className="safety-box">
            <video
              className="safety-bg-video"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster="/videos/safety-bg-poster.jpg"
              aria-hidden="true"
            >
              <source src="/videos/safety-bg.mp4" type="video/mp4" />
            </video>
            <div className="safety-content">
              <h2>Your safety is our highest priority</h2>
              <p>
                We enforce strict 18+ eligibility, zero-tolerance anti-harassment policies, and instant block/report controls across every conversation.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link href="/privacy" className="btn btn-white">Read Privacy Policy</Link>
                <Link href="/child-safety" className="btn btn-white">Child Safety Standards</Link>
              </div>
            </div>

            <ul className="safety-list">
              <li><ShieldCheck size={18} /> Selfie Verification &amp; Moderation Team</li>
              <li><Ban size={18} /> One-Tap Block &amp; Report Inside Chat</li>
              <li><BellOff size={18} /> Mute Incoming Calls Anytime</li>
              <li><Headphones size={18} /> 24×7 Live Chat &amp; Callback Support</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
