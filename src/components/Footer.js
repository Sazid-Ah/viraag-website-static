import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/logo.png" alt="Viraag — The love key" className="brand-logo" />
            <p>
              A safe, modern dating platform built to help you unlock meaningful connections, real conversations, and lasting love.
            </p>
          </div>

          <div>
            <h4>Product</h4>
            <ul>
              <li><Link href="/features">Features</Link></li>
              <li><Link href="/how-it-works">How It Works</Link></li>
              <li><Link href="/plans">Membership Plans</Link></li>
              <li><Link href="/download">Download App</Link></li>
            </ul>
          </div>

          <div>
            <h4>Trust &amp; Legal</h4>
            <ul>
              <li><Link href="/safety">Safety Center</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
              <li><Link href="/child-safety">Child Safety</Link></li>
              <li><Link href="/delete-account">Delete Account</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:support@theviraag.com">support@theviraag.com</a></li>
              <li><a href="mailto:privacy@theviraag.com">privacy@theviraag.com</a></li>
              <li><Link href="/download">theviraag.com</Link></li>
              <li style={{ fontSize: '0.82rem', lineHeight: 1.45, opacity: 0.85, marginTop: 6 }}>
                Kranish Innovation Pvt. Ltd.<br />
                2nd Cross, Bannerghatta Rd, Muneshwara Layout, Gate, Hulimavu, Bengaluru, Karnataka 560076
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2027 Kranish Innovation Pvt. Ltd. All rights reserved.</span>
          <span>Made with ♥ for genuine connections</span>
        </div>
      </div>
    </footer>
  );
}
