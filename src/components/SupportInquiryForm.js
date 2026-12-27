'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, CloudOff, ShieldCheck } from 'lucide-react';
import { submitWebsiteLead } from '@/lib/websiteApi';

export default function SupportInquiryForm() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (!message.trim()) {
      setFeedback({ type: 'error', text: 'Please briefly describe your question or request.' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await submitWebsiteLead({
        name,
        contact,
        inquiryType: 'safety_inquiry',
        message,
        consentGiven: consent,
      });

      if (!res.ok) {
        setFeedback({ type: 'error', text: res.error });
        return;
      }

      if (res.queued) {
        setFeedback({
          type: 'queued',
          text: 'Saved locally on this device. It will sync to our Trust & Safety team automatically.',
        });
      } else {
        setFeedback({
          type: 'success',
          ref: res.referenceCode,
          text: 'Request received and saved for our Trust & Safety team.',
        });
      }

      setName('');
      setContact('');
      setMessage('');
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

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Safety question, data export/deletion request, or feedback..."
        aria-label="Message"
        rows={3}
        maxLength={1000}
      />

      <label className="consent-row">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        <span>
          Consent to save this inquiry for support under our{' '}
          <Link href="/privacy">Privacy Policy</Link>.
        </span>
      </label>

      <div className="lead-submit-row">
        <button type="submit" className="btn btn-outline" disabled={submitting}>
          <ShieldCheck size={15} />
          {submitting ? 'Submitting...' : 'Submit Inquiry'}
        </button>
      </div>

      {feedback ? (
        <div className={`lead-feedback ${feedback.type}`} role="status">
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
