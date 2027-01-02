import Link from 'next/link';
import { Check, X } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PLANS } from '@/lib/siteContent';

export const metadata = {
  title: 'Membership Plans — Viraag',
  description:
    'Compare Viraag Basic, Viraag Standard, and Viraag Premiums plans with transparent pricing and flexible durations.',
};

export default function PlansPage() {
  return (
    <>
      <Navbar />
      <section className="legal-hero">
        <div className="container">
          <h1>Viraag Membership Plans</h1>
          <p>Choose the plan that fits you — transparent pricing with flexible durations.</p>
        </div>
      </section>

      <main className="section section-alt">
        <div className="container">
          <div className="plans-grid">
            {PLANS.map((plan) => (
              <div key={plan.name} className={`plan-card ${plan.cls}`}>
                <div>
                  <div className="plan-top">
                    <span className="plan-badge">{plan.badge}</span>
                    <span className="plan-save">{plan.save}</span>
                  </div>
                  <h3>{plan.name}</h3>
                  <p className="plan-duration">{plan.duration}</p>
                  <div className="plan-price">{plan.price}</div>
                  <ul className="plan-features">
                    {plan.features.map((f) => (
                      <li key={f.label} className={f.on ? '' : 'off'}>
                        {f.on ? <Check size={14} /> : <X size={14} />}
                        <span>{f.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href="/download" className={`btn ${plan.btnCls}`} style={{ width: '100%' }}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
