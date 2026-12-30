'use client';

import { useState } from 'react';
import { CheckCircle2, CloudOff, ShieldCheck, Trash2 } from 'lucide-react';
import { submitWebsiteLead, validateContact } from '@/lib/websiteApi';

export default function DeleteAccountForm() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [reason, setReason] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    const trimmedMobile = mobile.trim();
    const trimmedEmail = email.trim();

    if (!trimmedMobile && !trimmedEmail) {
      setFeedback({
        type: 'error',
        text: 'Please enter your registered mobile number and/or email address.',
      });
      return;
    }

    if (trimmedMobile) {
      const mobileCheck = validateContact(trimmedMobile);
      const digits = trimmedMobile.replace(/[^\d]/g, '');
      if (!mobileCheck.ok || !/^\d{10,15}$/.test(digits)) {
        setFeedback({
          type: 'error',
          text: 'Please enter a valid 10–15 digit mobile number.',
        });
        return;
      }
    }

    if (trimmedEmail) {
      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail);
      if (!isEmail) {
        setFeedback({
          type: 'error',
          text: 'Please enter a valid email address.',
        });
        return;
      }
    }

    if (!confirmed) {
      setFeedback({
        type: 'error',
        text: 'Please confirm that you want to permanently delete your Viraag account and data.',
      });
      return;
    }

    const primaryContact = trimmedMobile || trimmedEmail;
    const messageLines = [
      '[ACCOUNT DELETION REQUEST]',
      trimmedMobile ? `Mobile: ${trimmedMobile}` : null,
      trimmedEmail ? `Email: ${trimmedEmail}` : null,
      reason.trim() ? `Reason: ${reason.trim()}` : 'Reason: Not specified',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitting(true);
    try {
      const res = await submitWebsiteLead({
        name,
        contact: primaryContact,
        inquiryType: 'safety_inquiry',
        message: messageLines,
        consentGiven: true,
      });

      if (!res.ok) {
        setFeedback({ type: 'error', text: res.error });
        return;
      }

      if (res.queued) {
        setFeedback({
          type: 'queued',
          text: 'Your deletion request was saved locally and will sync automatically to our privacy team.',
        });
      } else {
        setFeedback({
          type: 'success',
          ref: res.referenceCode,
          text: 'Account deletion request submitted. Our team will verify ownership and complete deletion within 30 days.',
        });
      }

      setName('');
      setMobile('');
      setEmail('');
      setReason('');
      setConfirmed(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate>
      <div className="lead-fields-row">
        <input
          type="text"
          inputMode="tel"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="Registered Mobile Number (e.g. +91 9876543210)"
          aria-label="Registered Mobile Number"
          maxLength={25}
        />
        <input
          type="text"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Registered Email Address (optional if mobile entered)"
          aria-label="Registered Email Address"
          maxLength={160}
        />
      </div>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Full Name on Viraag Profile (optional)"
        aria-label="Full Name on Viraag Profile"
        maxLength={100}
      />

      <textarea
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Reason for deleting your account (optional)"
        aria-label="Reason for deleting your account"
        rows={3}
        maxLength={600}
      />

      <label className="consent-row">
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
        />
        <span>
          I confirm that I want to permanently delete my <strong>Viraag</strong> account and
          associated personal data. This action cannot be undone once processed.
        </span>
      </label>

      <div className="lead-submit-row">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          <Trash2 size={16} />
          {submitting ? 'Submitting Request...' : 'Request Account Deletion'}
        </button>
        <span className="lead-safe-note">
          <ShieldCheck size={14} /> Verified &amp; processed within 30 days
        </span>
      </div>

      {feedback && (
        <div className={`lead-feedback ${feedback.type}`} role="status">
          {feedback.type === 'success' && <CheckCircle2 size={16} />}
          {feedback.type === 'queued' && <CloudOff size={16} />}
          <span>
            {feedback.text}
            {feedback.ref ? ` (Ref: ${feedback.ref})` : ''}
          </span>
        </div>
      )}
    </form>
  );
}
