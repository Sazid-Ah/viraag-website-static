import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { STEPS } from '@/lib/siteContent';

export const metadata = {
  title: 'How It Works — Viraag',
  description:
    'Start your story on Viraag in three simple steps: create your profile, verify with a selfie, and match, chat, or call.',
};

export default function HowItWorksPage() {
  return (
    <>
      <Navbar />
      <section className="legal-hero">
        <div className="container">
          <h1>How Viraag Works</h1>
          <p>Start your story in three simple steps — joining Viraag takes less than two minutes.</p>
        </div>
      </section>

      <main className="section">
        <div className="container">
          <div className="steps-grid">
            {STEPS.map((step) => (
              <div key={step.num} className="step-card">
                <div className="step-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 40, textAlign: 'center', display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/download" className="btn btn-primary">Get Started Now</Link>
            <Link href="/features" className="btn btn-outline">Explore All Features →</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
