import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Child Safety Standards (CSAE Policy) — Viraag',
  description:
    'Viraag zero-tolerance standards against Child Sexual Abuse and Exploitation (CSAE), CSAM prevention, in-app reporting, and legal compliance.',
};

const SECTIONS = [
  {
    title: '1. Strictly Adults-Only Platform (18+)',
    body: 'Viraag, operated by Kranish Innovation Pvt. Ltd., is strictly intended for adults aged 18 years and older. Minors are prohibited from creating accounts, accessing the platform, or using any Viraag services.',
  },
  {
    title: '2. Zero Tolerance for CSAE and CSAM',
    body: 'Viraag maintains an absolute zero-tolerance policy against Child Sexual Abuse and Exploitation (CSAE) and Child Sexual Abuse Material (CSAM). Any content, media, profile, message, or conduct that depicts, promotes, solicits, grooms, or facilitates the sexual abuse or exploitation of minors is strictly prohibited.',
  },
  {
    title: '3. Prevention, Verification & Moderation',
    body: 'We enforce age eligibility checks during onboarding, live selfie verification, automated and human moderation of reported content, and immediate account suspension or permanent termination for any suspected underage account or CSAE violation.',
  },
  {
    title: '4. In-App Reporting & User Safety Tools',
    body: 'Users can immediately report suspicious profiles, inappropriate messages, or child safety concerns directly inside the Viraag app via Chat / Profile reporting tools or 24×7 Live Chat Support, as well as by emailing support@theviraag.com.',
  },
  {
    title: '5. Legal Compliance & Law Enforcement Reporting',
    body: 'Viraag complies with all applicable Indian and international child safety laws, including reporting confirmed CSAM or CSAE incidents and preserving relevant evidence for regional and national law enforcement authorities where required by law.',
  },
  {
    title: '6. Child Safety Point of Contact',
    body: 'Company: Kranish Innovation Pvt. Ltd.\nAddress: 2nd Cross, Bannerghatta Rd, Muneshwara Layout, Gate, Hulimavu, Bengaluru, Karnataka 560076\nSafety & CSAM Compliance Contact: support@theviraag.com · privacy@theviraag.com',
  },
];

export default function ChildSafetyPage() {
  return (
    <>
      <Navbar simple />
      <section className="legal-hero">
        <div className="container">
          <h1>Viraag — Child Safety Standards (CSAE Policy)</h1>
          <p>
            Owned and operated by Kranish Innovation Pvt. Ltd. · Last Updated: 1 January 2027
          </p>
        </div>
      </section>

      <main className="container legal-body">
        {SECTIONS.map((s) => (
          <div key={s.title} className="legal-card">
            <h2>{s.title}</h2>
            <p style={{ whiteSpace: 'pre-line' }}>{s.body}</p>
          </div>
        ))}

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link href="/privacy" className="btn btn-outline">
            View Privacy Policy →
          </Link>
          <Link href="/terms" className="btn btn-outline">
            View Terms of Service →
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
