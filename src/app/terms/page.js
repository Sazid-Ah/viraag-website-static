import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Terms of Service — Viraag',
};

const SECTIONS = [
  {
    title: '1. Eligibility',
    body: 'You must be at least 18 years old to create an account and use Viraag. By joining, you confirm that your profile details and photos accurately represent you.',
  },
  {
    title: '2. Community Guidelines',
    body: 'Treat every member with respect. Harassment, hate speech, impersonation, spam, fraud, unsolicited explicit content, or illegal activity will result in immediate account suspension or permanent removal.',
  },
  {
    title: '3. Subscriptions & Billing',
    body: 'Optional Viraag Basic, Standard, and Premium plans renew according to the package duration unless cancelled via your app store settings prior to renewal.',
  },
  {
    title: '4. Account Termination',
    body: 'You may permanently delete your account at any time from Settings → Delete Account Permanently. We reserve the right to suspend accounts that violate these Terms.',
  },
  {
    title: '5. Contact Us',
    body: 'For questions about these Terms of Service, contact us at support@viraag.app.',
  },
];

export default function TermsPage() {
  return (
    <>
      <Navbar simple />
      <section className="legal-hero">
        <div className="container">
          <h1>Terms of Service</h1>
          <p>Last updated: December 2026 · Viraag India Pvt Ltd.</p>
        </div>
      </section>
      <main className="container legal-body">
        {SECTIONS.map((s) => (
          <div key={s.title} className="legal-card">
            <h2>{s.title}</h2>
            <p>{s.body}</p>
          </div>
        ))}
        <Link href="/privacy" className="btn btn-outline">View Privacy Policy →</Link>
      </main>
      <Footer />
    </>
  );
}
