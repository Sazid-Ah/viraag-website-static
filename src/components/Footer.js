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
              <li><a href="/#features">Features</a></li>
              <li><a href="/#how-it-works">How It Works</a></li>
              <li><a href="/#plans">Membership Plans</a></li>
              <li><a href="/#download">Download App</a></li>
            </ul>
          </div>

          <div>
            <h4>Trust &amp; Legal</h4>
            <ul>
              <li><a href="/#safety">Safety Center</a></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
              <li><Link href="/delete-account">Delete Account</Link></li>
              <li><a href="/#faq">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:support@viraag.app">support@viraag.app</a></li>
              <li><a href="mailto:privacy@viraag.app">privacy@viraag.app</a></li>
              <li><a href="/#download">viraag.com</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Viraag India Pvt Ltd. All rights reserved.</span>
          <span>Made with ♥ for genuine connections</span>
        </div>
      </div>
    </footer>
  );
}
