'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, CloudOff, Lock, Send } from 'lucide-react';
import { flushPendingLeads, submitWebsiteLead } from '@/lib/websiteApi';

export default function NotifyForm() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    flushPendingLeads().catch(() => null);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      const res = await submitWebsiteLead({
        name,
        contact,
        inquiryType: 'download_link',
        consentGiven: consent,
      });

      if (!res.ok) {
        setFeedback({ type: 'error', text: res.error });
        return;
      }

      if (res.queued) {
        setFeedback({
          type: 'queued',
          text: 'Saved safely on this device. We will sync your request automatically when our server reconnects.',
        });
      } else {
        setFeedback({
          type: 'success',
          ref: res.referenceCode,
          text: res.alreadyRegistered
            ? 'Your details are already registered and updated securely.'
            : 'Saved securely! We will share the latest Viraag download link with you.',
        });
      }

      setName('');
      setContact('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate>
      <div className="lead-fields-row">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name (optional)"
          aria-label="Your name"
          maxLength={100}
        />
        <input
          type="text"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="Email or mobile number *"
          aria-label="Email or mobile number"
          required
          maxLength={160}
        />
      </div>

      <label className="consent-row">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        <span>
          Save my contact securely to send the Viraag app link &amp; updates under the{' '}
          <Link href="/privacy">Privacy Policy</Link>.
        </span>
      </label>

      <div className="lead-submit-row">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          <Send size={15} />
          {submitting ? 'Saving Securely...' : 'Send Me App Link'}
        </button>
        <span className="lead-safe-note">
          <Lock size={12} /> Encrypted &amp; never sold
        </span>
      </div>

      {feedback ? (
        <div
          className={`lead-feedback ${feedback.type}`}
          role="status"
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 size={16} />
          ) : feedback.type === 'queued' ? (
            <CloudOff size={16} />
          ) : null}
          <span>
            {feedback.text}
            {feedback.ref ? <strong className="ref-pill">Ref: {feedback.ref}</strong> : null}
          </span>
        </div>
      ) : null}
    </form>
  );
}
