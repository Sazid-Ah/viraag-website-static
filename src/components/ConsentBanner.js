'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

const CONSENT_KEY = 'viraag_privacy_choice';

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(false);
    }
  }, []);

  const choose = (value) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice: value, at: Date.now() }));
    } catch {
      // ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="consent-banner" role="dialog" aria-label="Privacy Notice">
      <div className="consent-banner-head">
        <span className="consent-banner-icon">
          <ShieldCheck size={16} />
        </span>
        <div>
          <strong>Your privacy matters</strong>
          <p>
            We only use essential storage to keep forms reliable and remember your choices. See our{' '}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>
        </div>
      </div>
      <div className="consent-banner-actions">
        <button type="button" className="btn btn-outline consent-btn" onClick={() => choose('essential')}>
          Essential Only
        </button>
        <button type="button" className="btn btn-primary consent-btn" onClick={() => choose('accepted')}>
          Got It
        </button>
      </div>
    </div>
  );
}
