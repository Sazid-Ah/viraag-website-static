export const FEATURES = [
  {
    iconName: 'heart',
    title: 'Smart Discovery',
    desc: 'Filter matches by city, distance, age, lifestyle, and shared interests to meet people who truly align with you.',
  },
  {
    iconName: 'shield',
    title: 'Selfie Verification',
    desc: 'Real-person verification badges backed by our dedicated Trust & Safety moderation team help keep fakes out.',
  },
  {
    iconName: 'chat',
    title: 'Real-Time Chat & Stories',
    desc: 'Send instant messages, icebreakers, voice notes, and daily stories to express your authentic personality.',
  },
  {
    iconName: 'phone',
    title: 'HD Audio & Video Calls',
    desc: 'Get to know your match safely inside the app with crisp voice and video calls before sharing your personal number.',
  },
  {
    iconName: 'sparkles',
    title: 'Matchmaker & Compatibility',
    desc: 'Discover compatible profiles with match percentage insights, Quick-Vibe filters, and exclusive Viraag experiences.',
  },
  {
    iconName: 'lock',
    title: 'Complete Privacy Controls',
    desc: 'Hide your age, profession, or distance, mute incoming calls, block contacts in one tap, or delete your account anytime.',
  },
];

export const STEPS = [
  {
    num: '1',
    title: 'Create Your Profile',
    desc: 'Sign up quickly with OTP, add your best photos, interests, lifestyle preferences, and what you are looking for.',
  },
  {
    num: '2',
    title: 'Verify & Discover',
    desc: 'Complete selfie verification to earn your badge and explore curated profiles in your city and preferred distance.',
  },
  {
    num: '3',
    title: 'Match, Chat & Call',
    desc: 'Break the ice with instant chat, reply to stories, and jump on a private voice or video call whenever you feel ready.',
  },
];

export const PLANS = [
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
      { label: 'Viraag Contests & Priority Support', on: true },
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
      { label: 'Priority Discovery & Match Insights', on: true },
      { label: 'Full All-Access Experience', on: true },
    ],
  },
];
