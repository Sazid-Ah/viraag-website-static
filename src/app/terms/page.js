import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Terms and Conditions — Viraag',
};

const SECTIONS = [
  {
    title: '1. Introduction',
    body: 'Viraag is a relationship and life partner discovery platform operated by Kranish Innovation Pvt. Ltd. ("Company", "we", "us"). By registering or using Viraag, you agree to these Terms and Conditions and our Privacy Policy. If you do not agree, do not use the platform.',
  },
  {
    title: '2. Eligibility and Minimum Age',
    body: 'Users must be at least 18 years old and legally capable of entering into an agreement. Minors are prohibited. Users must provide accurate information. The Company may request age verification and suspend accounts where eligibility cannot be established.',
  },
  {
    title: '3. Purpose of Viraag',
    body: 'Viraag supports serious relationship discovery, life partner search, meaningful companionship and relationship guidance. It must not be used for escort services, commercial sexual activities, harassment, exploitation or illegal activities.',
  },
  {
    title: '4. Inclusive and Equal Access',
    body: 'Eligible adults are welcome regardless of sexual orientation, gender identity, religion, caste or background. Users may voluntarily select supported identity and partner preferences, including straight, gay, lesbian, bisexual, queer, asexual, pansexual, tomboy and other supported identities. Discrimination, hate speech and identity-based harassment are prohibited.',
  },
  {
    title: '5. Account Registration',
    body: 'Provide genuine information, maintain one personal account unless otherwise authorized, protect login credentials and report unauthorized access. Users are responsible for activity through their accounts. Fake, duplicate, misleading and impersonated accounts are prohibited.',
  },
  {
    title: '6. Profile Information and Verification',
    body: 'Users must provide truthful age, identity, photographs, location and intentions. Viraag may request selfie or identity verification. Verification does not guarantee character, background, marital status or future behaviour. Suspicious profiles may be rejected, restricted or suspended.',
  },
  {
    title: '7. Free Partner Search',
    body: 'Registration and partner search are free, subject to availability. Filters may include city, distance, gender, identity, partner category and relationship intentions. Profile availability depends on registered users and their privacy preferences. No suitable partner is guaranteed.',
  },
  {
    title: '8. Subscriptions and Paid Features',
    body: 'Browsing, searching and initial messaging (up to 3 free messages per match) may be available for free. Optional paid subscriptions (such as Viraag Basic, Standard and Premium) unlock additional features such as unlimited messaging, voice messages, audio calls, video calls and viewing likes/visitors. Charges are displayed before purchase and must be voluntarily authorized. Payment grants access to the purchased service only; it does not guarantee a reply, acceptance, relationship or match. Recipients may decline, ignore or discontinue communication.',
  },
  {
    title: '9. Payment and Non-Refundable Policy',
    body: 'All successfully purchased subscriptions, chat services, appointment services and other digital services are non-refundable and non-transferable, except where required by applicable law or expressly provided under this policy. Refunds generally do not apply to no response, rejection, unsuccessful search, change of mind, voluntary deletion, dissatisfaction, blocking or suspension for violations. Duplicate charges, unauthorized transactions, failed payments or services not delivered due to verified technical errors may be investigated and resolved through the applicable payment process and legal requirements. Review service details and charges before confirming payment.',
  },
  {
    title: '10. Pricing and Payment Security',
    body: 'Charges are displayed before purchase. The Company may revise prices, introduce paid features or discontinue offers prospectively. Changes do not alter completed purchases. Payments are processed by third-party payment gateways such as Razorpay or app store billing providers. Use authorized payment methods and do not engage in fraud or abusive chargebacks. Lawful consumer and payment-dispute rights remain unaffected.',
  },
  {
    title: '11. Love Guru – Relationship Assistance',
    body: 'Where offered, Viraag may provide appointment-based guidance on partner search, communication, compatibility and healthy relationships. Charges, availability and booking conditions will be displayed before purchase. Guidance does not guarantee a relationship, marriage or match and is not a substitute for professional psychological, medical or legal counselling.',
  },
  {
    title: '12. Harassment and Zero-Tolerance Policy',
    body: 'Sexual harassment, unwanted sexual messages or images, threats, intimidation, blackmail, extortion, stalking, hate speech, discrimination, bullying, abusive language, non-consensual disclosure of personal information, impersonation, identity theft, scams and sharing intimate content without consent are prohibited. Violations may result in immediate restrictions, suspension, removal or reporting to authorities where legally required.',
  },
  {
    title: '13. 24×7 Customer Support and Complaints',
    body: 'Viraag provides customer support and complaint submission through designated channels. Users may report unverified or fake profiles, harassment, abuse, fraud, payment issues and privacy violations. Complaints are reviewed according to urgency and applicable law. Supporting evidence may be requested, and resolution times may vary.',
  },
  {
    title: '14. User Safety and Personal Responsibility',
    body: 'Do not share passwords, OTPs or banking details, send money to unknown people, or unnecessarily disclose residential addresses. Verify identities before meeting, meet initially in public places and report suspicious behaviour. Users remain responsible for personal decisions and interactions.',
  },
  {
    title: '15. Prohibited Content and Activities',
    body: 'Pornographic or sexually explicit content, nudity, exploitation, inappropriate content involving minors, illegal or fraudulent content, unauthorized advertising, spam, threats, abuse, discrimination and infringement of privacy or intellectual property are prohibited. The Company may remove content and restrict accounts.',
  },
  {
    title: '16. Consent and Communication',
    body: 'Users may decline chat requests, stop communicating, block or report others and withdraw consent. Payment creates no obligation for another person to communicate, meet or enter a relationship.',
  },
  {
    title: '17. Privacy and Personal Information',
    body: "Viraag recognizes the sensitivity of identity, sexual orientation and relationship preferences. Personal information is processed in accordance with the Privacy Policy and applicable Indian law. Users must not disclose or distribute another user's personal information, photos, conversations or identity without permission. Unauthorized outing is prohibited.",
  },
  {
    title: '18. Account Suspension and Termination',
    body: 'Accounts may be restricted, suspended or terminated for violations, false information, harassment, fraud, unauthorized duplicates, misuse of paid services, threats or illegal activity. Users may contact support for review where appropriate. Payments associated with confirmed violations generally remain non-refundable, subject to law.',
  },
  {
    title: '19. Account Deletion',
    body: 'Users may permanently delete their account inside the app under Settings → Delete Account Permanently, or through designated support channels. Deletion does not automatically entitle users to refunds. Information may be retained where necessary for legal compliance, fraud prevention, dispute resolution or other lawful purposes described in the Privacy Policy.',
  },
  {
    title: '20. Intellectual Property Rights',
    body: 'The Viraag name, logo, design, software, interface, branding and original platform content are owned by or licensed to the Company. Unauthorized copying, reproduction, sale, distribution or commercial exploitation is prohibited. Users retain ownership of original content while granting limited permissions necessary to operate and display it on the platform.',
  },
  {
    title: '21. Platform Availability',
    body: 'Service may be interrupted by maintenance, network failures, updates, third-party interruptions or circumstances beyond reasonable control. Uninterrupted or error-free access is not guaranteed.',
  },
  {
    title: '22. No Guarantee of Match or Relationship',
    body: "Viraag does not guarantee a match, reply, marriage, long-term relationship, compatibility, accuracy of every user statement or another user's conduct or intentions. Users should exercise independent judgment.",
  },
  {
    title: '23. Limitation of Liability',
    body: 'To the extent permitted by law, the Company shall not be liable for indirect losses arising from user interactions, false user information, unsuccessful matches, personal disputes, offline meetings, unauthorized third-party actions or temporary interruptions. Nothing excludes liability that cannot legally be excluded.',
  },
  {
    title: '24. Third-Party Services',
    body: 'Viraag uses third-party providers for payments (such as Razorpay), hosting, real-time audio/video calls (Agora), notifications (Firebase Cloud Messaging) and technical services. Their applicable terms and privacy policies may apply.',
  },
  {
    title: '25. Fraud Prevention',
    body: 'The Company may investigate suspicious activity, fraudulent transactions, impersonation and misuse. Confirmed fraud may result in permanent termination and legal action in accordance with law.',
  },
  {
    title: '26. Changes to Terms and Conditions',
    body: 'Terms may be updated to reflect changes in services, operations, safety or law. Material changes will be communicated through appropriate notifications. Continued use constitutes acceptance, subject to additional consent required by law.',
  },
  {
    title: '27. Governing Law and Jurisdiction',
    body: "These Terms are governed by Indian law. Disputes should first be raised through the Company's grievance process. Subject to statutory rights and jurisdiction requirements, disputes shall be referred to competent courts having jurisdiction over the Company's registered office.",
  },
  {
    title: '28. Grievance Redressal',
    body: 'Company: Kranish Innovation Pvt. Ltd.\nApplication: Viraag\nGrievance Officer: Grievance Officer, Kranish Innovation Pvt. Ltd.\nGrievance Email: privacy@theviraag.com\nRegistered Office: 2nd Cross, Bannerghatta Rd, Muneshwara Layout, Gate, Hulimavu, Bengaluru, Karnataka 560076\nCustomer Support: support@theviraag.com\nComplaints will be handled within timelines prescribed by applicable law.',
  },
  {
    title: '29. Acceptance of Terms',
    body: 'By selecting "I Agree", registering or using Viraag, users confirm that they are at least 18, have read and understood these Terms, agree to the Privacy Policy, understand subscription and non-refundable payment conditions, and agree to respectful and lawful conduct.',
  },
];

export default function TermsPage() {
  return (
    <>
      <Navbar simple />
      <section className="legal-hero">
        <div className="container">
          <h1>Viraag — Terms and Conditions</h1>
          <p>Owned and operated by Kranish Innovation Pvt. Ltd. · Last Updated: 30 December 2026 · Effective Date: 30 December 2026</p>
        </div>
      </section>
      <main className="container legal-body">
        {SECTIONS.map((s) => (
          <div key={s.title} className="legal-card">
            <h2>{s.title}</h2>
            <p style={{ whiteSpace: 'pre-line' }}>{s.body}</p>
          </div>
        ))}
        <Link href="/privacy" className="btn btn-outline">View Privacy Policy →</Link>
      </main>
      <Footer />
    </>
  );
}
