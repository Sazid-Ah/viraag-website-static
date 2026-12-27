'use client';

import { useState } from 'react';

const FAQS = [
  {
    q: 'Is Viraag free to join?',
    a: 'Yes! Creating a profile, verifying with a selfie, discovering matches, and chatting with mutual likes is free. Optional Basic, Standard, and Premium plans unlock additional likes, voice/video calling, Matchmaker, and Love Guru features.',
  },
  {
    q: 'How does Viraag verify profiles?',
    a: 'Members submit a quick live selfie through our verification flow. Verified profiles earn a trust badge, and our moderation team actively reviews flagged or reported accounts.',
  },
  {
    q: 'Are my phone number and calls private?',
    a: 'Absolutely. Your phone number is never shown on your public profile. In-app audio and video calls connect securely through encrypted channels without sharing personal contact details, and you can mute incoming calls anytime in Settings.',
  },
  {
    q: 'How do I delete my account or data?',
    a: 'You can permanently delete your account and associated profile data directly inside the app under Settings → Delete Account Permanently, or reach us at support@viraag.app.',
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-list">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className={`faq-item${isOpen ? ' open' : ''}`}>
            <button
              className="faq-question"
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
            >
              <span>{item.q}</span>
              <span className="faq-icon">+</span>
            </button>
            {isOpen ? <div className="faq-answer">{item.a}</div> : null}
          </div>
        );
      })}
    </div>
  );
}
