import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DeleteAccountForm from '@/components/DeleteAccountForm';

export const metadata = {
  title: 'Delete Account & Data — Viraag',
  description:
    'Request permanent deletion of your Viraag account and personal data using your registered mobile number or email address.',
};

export default function DeleteAccountPage() {
  return (
    <>
      <Navbar simple />
      <section className="legal-hero">
        <div className="container">
          <h1>Viraag — Delete Account &amp; Personal Data</h1>
          <p>
            Owned and operated by Kranish Innovation Pvt. Ltd. · Account &amp; Data Deletion Portal
          </p>
        </div>
      </section>

      <main className="container legal-body">
        <div className="legal-card">
          <h2>Request Account Deletion</h2>
          <p style={{ marginBottom: '1rem' }}>
            Enter the <strong>mobile number</strong> and/or <strong>email address</strong> linked to
            your Viraag account to submit a permanent account and data deletion request.
          </p>
          <DeleteAccountForm />
        </div>

        <div className="legal-card">
          <h2>1. How to Delete Your Account Instantly in the App</h2>
          <p>
            If you still have the Viraag mobile app installed, you can delete your account
            immediately at any time by following these steps:
            {'\n'}1. Open the <strong>Viraag</strong> app and sign in.
            {'\n'}2. Go to the <strong>Profile</strong> tab and tap the <strong>Settings</strong> icon.
            {'\n'}3. Tap <strong>Delete Account Permanently</strong> and confirm deletion.
          </p>
        </div>

        <div className="legal-card">
          <h2>2. What Data Is Deleted</h2>
          <p>
            Once your account deletion request is verified and processed, Viraag permanently deletes
            or anonymises your personal account data, including:
            {'\n'}• Profile details (name, age, bio, gender identity, sexual orientation, lifestyle &amp; habits)
            {'\n'}• Uploaded profile photographs and verification selfies
            {'\n'}• Stories, likes, super likes, matches, and skipped-profile history
            {'\n'}• Chat messages, voice notes, and media attachments
            {'\n'}• Saved location coordinates and Firebase push notification tokens
          </p>
        </div>

        <div className="legal-card">
          <h2>3. Retention Timeline &amp; Legal Exceptions</h2>
          <p>
            • Web deletion requests are verified and completed within <strong>30 days</strong> of submission.
            {'\n'}• Limited transaction/accounting records (such as Razorpay or store subscription receipts)
            and safety/abuse-prevention logs may be retained only where required by applicable Indian law
            or to prevent fraud and enforce platform safety.
          </p>
        </div>

        <div className="legal-card">
          <h2>4. Contact Privacy &amp; Support</h2>
          <p>
            If you need assistance deleting your account, email us at{' '}
            <a href="mailto:privacy@theviraag.com" style={{ color: '#e94057', fontWeight: 600 }}>
              privacy@theviraag.com
            </a>{' '}
            or{' '}
            <a href="mailto:support@theviraag.com" style={{ color: '#e94057', fontWeight: 600 }}>
              support@theviraag.com
            </a>
            .
          </p>
        </div>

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
