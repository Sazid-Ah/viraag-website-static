import { Heart, ShieldCheck } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import NotifyForm from '@/components/NotifyForm';
import SupportInquiryForm from '@/components/SupportInquiryForm';

export const metadata = {
  title: 'Download Viraag App — Get Early Link & Support',
  description:
    'Get the latest Viraag Android download link or contact our Trust & Privacy team for account support and data requests.',
};

export default function DownloadPage() {
  return (
    <>
      <Navbar />
      <section className="legal-hero">
        <div className="container">
          <h1>Download Viraag App</h1>
          <p>
            Every submission is validated, encrypted in transit, and safely saved with a confirmation reference ID.
          </p>
        </div>
      </section>

      <main className="section section-alt">
        <div className="container">
          <div className="connect-grid">
            <div className="connect-card primary">
              <div className="connect-badge">
                <Heart size={13} fill="currentColor" /> Get Early Link
              </div>
              <h3>Download Viraag App</h3>
              <p>
                Enter your email or mobile number to receive the latest Android link and launch updates.
              </p>
              <NotifyForm />
            </div>

            <div className="connect-card">
              <div className="connect-badge subtle">
                <ShieldCheck size={13} /> Trust &amp; Privacy Desk
              </div>
              <h3>Questions or Data Request?</h3>
              <p>
                Reach our safety team for account help, feedback, or data export &amp; deletion requests.
              </p>
              <SupportInquiryForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
