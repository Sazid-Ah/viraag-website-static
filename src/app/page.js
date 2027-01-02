import Link from 'next/link';
import {
  Heart,
  ShieldCheck,
  MessageCircleHeart,
  PhoneCall,
  Sparkles,
  Lock,
  Check,
  X,
  Headphones,
  Ban,
  BellOff,
  Server,
  EyeOff,
  FileCheck2,
  Trash2,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FaqAccordion from '@/components/FaqAccordion';
import NotifyForm from '@/components/NotifyForm';
import SupportInquiryForm from '@/components/SupportInquiryForm';
import HeroPhone from '@/components/HeroPhone';
import PromoVideoPlayer from '@/components/PromoVideoPlayer';

const TRUST_PILLARS = [
  {
    icon: Lock,
    title: 'Protected & Encrypted',
    desc: 'Every login, chat message, and form submission is transmitted over encrypted HTTPS with token-based authentication.',
  },
  {
    icon: EyeOff,
    title: 'Your Number Stays Private',
    desc: 'Talk over in-app HD voice & video calls without revealing your personal phone number until you choose to.',
  },
  {
    icon: FileCheck2,
    title: 'Zero Data Selling Promise',
    desc: 'We never sell your contact details, photos, or chats to third-party data brokers or ad networks.',
  },
  {
    icon: ShieldCheck,
    title: 'Selfie Verified Community',
    desc: 'Profile verification badges and human Trust & Safety reviewers keep conversations genuine and respectful.',
  },
  {
    icon: Server,
    title: 'Reliable Data Storage',
    desc: 'Submissions are validated, deduplicated, stored in our protected database with reference IDs, and never silently lost.',
  },
  {
    icon: Trash2,
    title: 'Full Control & Deletion',
    desc: 'Update preferences, export requests, block unwanted users, or permanently delete your account in one tap.',
  },
];

const RIBBON_ITEMS = [
  'Selfie Verified',
  'HD Video Calls',
  'Smart Discovery',
  'Daily Stories',
  'Matchmaker',
  'Love Guru',
  'Privacy First',
  '24×7 Support',
];

const FEATURES = [
  {
    icon: Heart,
    title: 'Smart Discovery',
    desc: 'Filter matches by city, distance, age, lifestyle, and shared interests to meet people who truly align with you.',
  },
  {
    icon: ShieldCheck,
    title: 'Selfie Verification',
    desc: 'Real-person verification badges backed by our dedicated Trust & Safety moderation team help keep fakes out.',
  },
  {
    icon: MessageCircleHeart,
    title: 'Real-Time Chat & Stories',
    desc: 'Send instant messages, icebreakers, voice notes, and daily stories to express your authentic personality.',
  },
  {
    icon: PhoneCall,
    title: 'HD Audio & Video Calls',
    desc: 'Get to know your match safely inside the app with crisp voice and video calls before sharing your personal number.',
  },
  {
    icon: Sparkles,
    title: 'Matchmaker & Love Guru',
    desc: 'Unlock personalized guidance, curated introductions, and exclusive Viraag contests right from your profile.',
  },
  {
    icon: Lock,
    title: 'Complete Privacy Controls',
    desc: 'Mute incoming calls, block unwanted contacts in one tap, control notifications, or delete your account anytime.',
  },
];

const PLANS = [
  {
    cls: 'basic',
    badge: 'Best Value',
    save: 'Save 10%',
    name: 'Viraag Basic',
    duration: '3 Months',
    price: '₹80.99',
    cta: 'Choose Basic',
    btnCls: 'btn-primary',
    features: [
      { label: 'Send Unlimited Likes', on: true },
      { label: 'See Who Likes You', on: true },
      { label: 'View Your Visitors', on: true },
      { label: 'Personalized Messages & Voice Notes', on: true },
      { label: 'Viraag Contests & Love Guru', on: true },
      { label: 'Connect On Voice / Video Call', on: false },
    ],
  },
  {
    cls: 'standard',
    badge: 'Mostly Purchase',
    save: 'Save 5%',
    name: 'Viraag Standard',
    duration: '1 Month',
    price: '₹30.99',
    cta: 'Choose Standard',
    btnCls: 'btn-outline',
    features: [
      { label: 'Everything in Basic', on: true },
      { label: 'Connect On Voice Call', on: true },
      { label: '1:1 Connect With Match Maker', on: true },
      { label: 'Priority Profile Visibility', on: true },
      { label: 'Unlimited Voice Messages', on: true },
      { label: 'Connect On Video Call', on: false },
    ],
  },
  {
    cls: 'premium',
    badge: 'Popular',
    save: 'Save 10%',
    name: 'Viraag Premiums',
    duration: '1 Week',
    price: '₹8.99',
    cta: 'Choose Premium',
    btnCls: 'btn-primary',
    features: [
      { label: 'Everything in Standard', on: true },
      { label: 'HD Video Call To Matches', on: true },
      { label: 'Unlimited Infinite Likes', on: true },
      { label: 'See Who Likes & Visits You', on: true },
      { label: 'Match Maker & Love Guru Access', on: true },
      { label: 'Full All-Access Experience', on: true },
    ],
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <video
            className="hero-bg-video"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/videos/hero-bg-poster.jpg"
            aria-hidden="true"
          >
            <source src="/videos/hero-bg.mp4" type="video/mp4" />
          </video>
          <div className="hero-bg-overlay" aria-hidden="true" />

          <div className="container hero-grid">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Verified &amp; Safe Dating for India
              </span>
              <h1>
                Unlock real love with <span className="gradient-text">Viraag</span>
              </h1>
              <p className="hero-sub">
                The love key to genuine connections. Meet selfie-verified people nearby, share stories, chat in real time, and connect over HD voice &amp; video calls — all in one safe space.
              </p>

              <div className="store-row">
                <Link href="/download" className="store-btn">
                  <span style={{ fontSize: 22 }}>▶</span>
                  <span>
                    <small>Get it on</small>
                    <strong>Google Play</strong>
                  </span>
                </Link>
                <Link href="/download" className="store-btn secondary">
                  <span style={{ fontSize: 22 }}></span>
                  <span>
                    <small>Coming soon on</small>
                    <strong>App Store</strong>
                  </span>
                </Link>
              </div>

              <div className="hero-metrics">
                <div className="metric">
                  <strong>Selfie</strong>
                  <span>Verified Profiles</span>
                </div>
                <div className="metric">
                  <strong>HD</strong>
                  <span>Voice &amp; Video Calls</span>
                </div>
                <div className="metric">
                  <strong>24×7</strong>
                  <span>Support &amp; Safety</span>
                </div>
              </div>

              <div className="hero-trust-strip" aria-label="Trust Guarantees">
                <span><Lock size={13} /> Encrypted Transit</span>
                <span><EyeOff size={13} /> Private Numbers</span>
                <span><FileCheck2 size={13} /> Zero Data Selling</span>
              </div>
            </div>

            <div>
              <HeroPhone />
              <p className="hero-hint">Tap ♥, ✕, or ★ to try matching</p>
            </div>
          </div>
        </section>

        {/* Marquee Ribbon */}
        <div className="ribbon" aria-label="Viraag Highlights">
          <div className="ribbon-track">
            {[...RIBBON_ITEMS, ...RIBBON_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="ribbon-item">
                <Heart size={13} fill="currentColor" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Editorial Love Story */}
        <section className="section section-alt">
          <div className="container">
            <div className="story-showcase">
              <div className="story-photo-wrap">
                <img
                  src="/images/couple-story.jpg"
                  alt="Happy couple laughing over coffee after meeting on Viraag"
                />
                <span className="story-badge">✓ Verified Viraag Couple</span>
              </div>
              <div className="story-copy">
                <span className="section-label">Real Stories</span>
                <blockquote>
                  “We matched over our love for late-night indie playlists, had our first video call inside Viraag, and met for coffee the very next weekend.”
                </blockquote>
                <div className="story-author">Ananya &amp; Rohan</div>
                <div className="story-meta">Matched in Bengaluru · Together since 2025</div>
                <div style={{ marginTop: 26 }}>
                  <Link href="/download" className="btn btn-primary">
                    Start Your Story
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* See Viraag in Motion — Cinematic App Reel */}
        <section id="preview" className="section">
          <div className="container">
            <div className="section-head" style={{ marginBottom: 38 }}>
              <span className="section-label">See It In Motion</span>
              <h2>Experience Viraag before you download</h2>
              <p>
                From selfie-verified discovery and instant chat to private HD video calls — designed to feel effortless and real.
              </p>
            </div>
            <PromoVideoPlayer />
          </div>
        </section>

        {/* Features */}
        <section id="features" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Why Viraag</span>
              <h2>Everything you need for meaningful dating</h2>
              <p>
                Thoughtfully designed features that help you move past endless swiping into real conversations and lasting relationships.
              </p>
            </div>

            <div className="features-grid">
              {FEATURES.map(({ icon: Icon, title, desc }) => (
                <article key={title} className="feature-card">
                  <div className="feature-icon"><Icon size={22} /></div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="section">
          <div className="container">
            <div className="section-head">
              <span className="section-label">How It Works</span>
              <h2>Start your story in three simple steps</h2>
              <p>Joining Viraag takes less than two minutes.</p>
            </div>

            <div className="steps-grid">
              <div className="step-card">
                <div className="step-num">1</div>
                <h3>Create Your Profile</h3>
                <p>Sign up quickly with OTP, add your best photos, interests, lifestyle preferences, and what you are looking for.</p>
              </div>
              <div className="step-card">
                <div className="step-num">2</div>
                <h3>Verify &amp; Discover</h3>
                <p>Complete selfie verification to earn your badge and explore curated profiles in your city and preferred distance.</p>
              </div>
              <div className="step-card">
                <div className="step-num">3</div>
                <h3>Match, Chat &amp; Call</h3>
                <p>Break the ice with instant chat, reply to stories, and jump on a private voice or video call whenever you feel ready.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Plans */}
        <section id="plans" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Membership Plans</span>
              <h2>Upgrade your Viraag experience</h2>
              <p>Choose the plan that fits you — transparent pricing with flexible durations.</p>
            </div>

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
        </section>

        {/* Safety */}
        <section id="safety" className="section">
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
                  Every profile, report, and block is backed by our dedicated Trust &amp; Safety Console with 24×7 executive support, strict anti-harassment policies, and instant privacy controls.
                </p>
                <Link href="/privacy" className="btn btn-white">Read Privacy Policy</Link>
              </div>

              <ul className="safety-list">
                <li><ShieldCheck size={18} /> Selfie Verification &amp; Moderation Team</li>
                <li><Ban size={18} /> One-Tap Block &amp; Report Inside Chat</li>
                <li><BellOff size={18} /> Mute Incoming Calls Anytime</li>
                <li><Headphones size={18} /> 24×7 Live Chat &amp; Callback Support</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <span className="section-label">FAQ</span>
              <h2>Frequently asked questions</h2>
              <p>Everything you need to know before getting started on Viraag.</p>
            </div>
            <FaqAccordion />
          </div>
        </section>

        {/* Trust, Reliability & Data Protection */}
        <section id="trust" className="section">
          <div className="container">
            <div className="section-head">
              <span className="section-label">Trusted &amp; Reliable</span>
              <h2>Built to keep your data safe and private</h2>
              <p>
                From encrypted communication to transparent consent and reference-backed requests, Viraag puts your trust first at every step.
              </p>
            </div>

            <div className="trust-grid">
              {TRUST_PILLARS.map(({ icon: Icon, title, desc }) => (
                <article key={title} className="trust-card">
                  <div className="trust-icon"><Icon size={20} /></div>
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Download CTA & Data-Backed Contact */}
        <section id="download" className="section section-alt">
          <div className="container">
            <div className="section-head" style={{ marginBottom: 38 }}>
              <span className="section-label">Stay Connected</span>
              <h2>
                Ready to find your <span className="gradient-text">love key</span>?
              </h2>
              <p>
                Every submission is validated, encrypted in transit, and safely saved with a confirmation reference ID.
              </p>
            </div>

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
        </section>
      </main>

      <Footer />
    </>
  );
}
