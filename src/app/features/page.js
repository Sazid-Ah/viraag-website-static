import Link from 'next/link';
import {
  Heart,
  ShieldCheck,
  MessageCircleHeart,
  PhoneCall,
  Sparkles,
  Lock,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FEATURES } from '@/lib/siteContent';

export const metadata = {
  title: 'Features — Viraag Dating App',
  description:
    'Explore Viraag features: smart partner discovery, selfie verification, match percentage, real-time chat, stories, HD audio & video calls, and privacy controls.',
};

const ICON_MAP = {
  heart: Heart,
  shield: ShieldCheck,
  chat: MessageCircleHeart,
  phone: PhoneCall,
  sparkles: Sparkles,
  lock: Lock,
};

export default function FeaturesPage() {
  return (
    <>
      <Navbar />
      <section className="legal-hero">
        <div className="container">
          <h1>Viraag Features</h1>
          <p>
            Thoughtfully designed tools to help you move past endless swiping into real conversations and meaningful relationships.
          </p>
        </div>
      </section>

      <main className="section section-alt">
        <div className="container">
          <div className="features-grid">
            {FEATURES.map(({ iconName, title, desc }) => {
              const Icon = ICON_MAP[iconName] || Heart;
              return (
                <article key={title} className="feature-card">
                  <div className="feature-icon"><Icon size={22} /></div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              );
            })}
          </div>

          <div style={{ marginTop: 40, textAlign: 'center', display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/download" className="btn btn-primary">Download Viraag App</Link>
            <Link href="/plans" className="btn btn-outline">View Membership Plans →</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
