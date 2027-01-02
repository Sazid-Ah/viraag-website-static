import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';

export const metadata = {
  title: 'Frequently Asked Questions — Viraag',
  description:
    'Find answers to common questions about Viraag profiles, selfie verification, privacy, subscriptions, and account deletion.',
};

export default function FaqPage() {
  return (
    <>
      <Navbar />
      <section className="legal-hero">
        <div className="container">
          <h1>Frequently Asked Questions</h1>
          <p>Everything you need to know before getting started on Viraag.</p>
        </div>
      </section>

      <main className="section section-alt">
        <div className="container">
          <FaqAccordion />
          <div style={{ marginTop: 36, textAlign: 'center', display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/download" className="btn btn-primary">Download Viraag App</Link>
            <Link href="/delete-account" className="btn btn-outline">Account Deletion Help →</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
