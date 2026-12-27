import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Privacy Policy — Viraag',
};

const SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'We collect information you provide directly — including your mobile number, name, age, gender, photos, interests, bio, verification selfie, and messages — as well as approximate location (with your permission) to display nearby matches.',
  },
  {
    title: '2. How We Use Your Data',
    body: 'Your information is used solely to operate Viraag features including authentication, matching, real-time messaging, stories, HD audio/video calls, profile verification, safety moderation, push notifications, and customer support.',
  },
  {
    title: '3. Security & Encryption',
    body: 'We protect your data using encrypted connections, token-based authentication, and role-based moderation access controls. Your phone number is never displayed publicly to other users.',
  },
  {
    title: '4. Your Controls & Account Deletion',
    body: 'You can update your profile, block users, manage notification preferences, mute incoming calls, or permanently delete your account inside the app under Settings → Delete Account Permanently.',
  },
  {
    title: '5. Contact Our Privacy Team',
    body: 'For any privacy question or data request, email us at privacy@viraag.app.',
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar simple />
      <section className="legal-hero">
        <div className="container">
          <h1>Data Privacy Policy</h1>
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
        <Link href="/terms" className="btn btn-outline">View Terms of Service →</Link>
      </main>
      <Footer />
    </>
  );
}
