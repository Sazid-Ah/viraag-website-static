import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Privacy Policy — Viraag',
};

const SECTIONS = [
  {
    title: '1. Introduction',
    body: 'This Privacy Policy explains how Kranish Innovation Pvt. Ltd. ("Company", "we", "us" or "our"), as the operator of Viraag ("App", "Platform" or "Service"), collects, uses, stores, shares and otherwise processes personal data when you use Viraag. Viraag is intended for adults aged 18 and above and supports partner discovery, serious relationships, companionship and related services. This Policy should be read with the Viraag Terms and Conditions.',
  },
  {
    title: '2. Who Is Responsible for Your Data?',
    body: 'Data Fiduciary / Platform Operator: Kranish Innovation Pvt. Ltd.\nRegistered Office: [Insert complete registered office address]\nPrivacy Contact / Grievance Officer: [Insert name or designation]\nEmail: privacy@theviraag.com\nCustomer Support: support@theviraag.com\nWebsite: https://theviraag.com',
  },
  {
    title: '3. Personal Data We May Collect',
    body: 'Depending on the features you choose and the permissions you grant, Viraag may process: (a) account details such as name, date of birth/age, mobile number, email address and authentication tokens; (b) profile details such as photographs, stories, bio, city, gender identity, sexual orientation, lifestyle & habits, partner preferences and relationship intentions; (c) verification information such as a live selfie photo submitted during profile verification; (d) search and preference information such as selected city, identity, age range, distance and partner filters; (e) communications such as chat messages, voice notes, images/attachments, story replies, reports, support messages and appointment requests; (f) transaction information such as subscription purchases (Viraag Basic, Standard, Premium), appointment bookings, payment status, refunds and transaction references; (g) technical information such as device type, operating system, app version, IP address, push notification tokens, log data and crash/security events; and (h) approximate or precise location information when you grant location permission to display distance and nearby matches.',
  },
  {
    title: '4. Sensitive and Personal Profile Information',
    body: "Information about sexual orientation, gender identity, relationship preferences, photographs and private conversations can be especially sensitive in context. We use this information only for the purposes explained in this Policy, such as displaying the profile choices you elect to make visible, enabling compatible partner discovery, providing requested services, protecting users and handling complaints. We will not intentionally disclose a user's sexual orientation or gender identity to their contacts, family, employer or other users outside the visibility settings and service interactions chosen by that user, except where required or permitted by law. Users should review profile visibility controls under Edit Profile → Control your profile before publishing information.",
  },
  {
    title: '5. How We Use Personal Data',
    body: 'We may use personal data to: (a) create and manage accounts; (b) display profiles and provide city-, distance-, identity- and preference-based search; (c) enable user-initiated communication, stories, voice notes, audio/video calls and subscription features; (d) process subscription payments and maintain transaction records; (e) arrange Love Guru appointments and provide requested relationship guidance (where offered); (f) verify profiles, reduce fake accounts, detect fraud and enforce platform rules; (g) receive, investigate and respond to harassment, safety, privacy and payment complaints; (h) provide customer support and service notices; (i) maintain, secure, troubleshoot and improve the App; (j) comply with legal obligations and respond to lawful requests; and (k) protect the rights, safety and property of users and the Company. We will not use personal data for a materially different purpose without giving notice and obtaining consent or another lawful basis required by applicable law.',
  },
  {
    title: '6. Consent and Your Choices',
    body: 'Where consent is the basis for processing, we will request it through a clear affirmative action and explain the relevant data and purpose. You may withdraw consent or adjust visibility/notification preferences through Settings, Edit Profile → Control your profile, or by contacting privacy@theviraag.com. Withdrawal will not affect processing already carried out lawfully before withdrawal. Some features may stop working if the data necessary for that feature is no longer available.',
  },
  {
    title: '7. Profile Visibility and User-Generated Content',
    body: 'You control the profile information, stories and photographs you choose to submit, subject to mandatory account and safety requirements. You may also hide your age, profession or distance under Edit Profile → Control your profile. Information you make visible to other users may be viewed, copied or captured by those users, and Viraag cannot guarantee that another user will not take a screenshot or misuse information they can legitimately view. Do not publish your home address, financial information, passwords, OTPs or other sensitive details you do not want others to see. Use available block, report and visibility controls.',
  },
  {
    title: '8. Chats, Reports and Customer Support',
    body: "Messages, voice notes and other communications may be processed to deliver chat services, enable blocking/reporting, investigate alleged violations, protect users, resolve disputes and comply with law. Access to private communications is restricted to authorised personnel and only where reasonably necessary for these purposes, subject to applicable law and the App's technical design. If you report a user, the information you submit and relevant account or interaction details may be reviewed by the safety team. Do not assume that chats are end-to-end encrypted unless the App expressly states this.",
  },
  {
    title: '9. Support and Love Guru Appointments',
    body: 'When you contact customer support, we may process your contact details, complaint description, attachments and case history to respond and investigate. If Love Guru appointments are offered, we may process booking details, contact information, appointment preferences and payment status to arrange the service. Relationship guidance is not medical, psychological or legal treatment. Call recording, transcription or monitoring is not enabled unless Viraag first gives an appropriate notice and obtains any consent required by law.',
  },
  {
    title: '10. Payments and Subscriptions',
    body: 'Subscription payments (such as Viraag Basic, Standard and Premium) are handled by third-party payment gateways including Razorpay (and app store billing providers where applicable). Viraag may receive transaction identifiers, amount, currency, payment status, timestamps and limited payment-method details from the provider. Full card numbers, UPI PINs, banking passwords and OTPs should be entered only in the authorised payment provider interface and are never requested by Viraag support. Payment providers process information under their own privacy terms, and Viraag does not store full payment credentials.',
  },
  {
    title: '11. Cookies, SDKs and Device Permissions',
    body: 'The App uses essential diagnostics, push notifications and device permissions to operate core features: (a) Camera — taking profile photos, stories, verification selfies and participating in video calls; (b) Photo & Media Library — uploading profile photos, stories and chat images/files; (c) Microphone — in-app voice/video calls and chat voice messages; (d) Location — calculating distance to nearby profiles and distance filters; (e) Notifications (Firebase Cloud Messaging / Expo Notifications) — delivering message, match and incoming call alerts; and (f) Agora SDK — powering real-time in-app audio and video calls. You can manage device permissions anytime in your phone settings.',
  },
  {
    title: '12. When We Share Personal Data',
    body: "We may share the minimum necessary personal data with: (a) hosting, cloud storage and technical service providers; (b) payment gateways (such as Razorpay) and fraud-prevention providers; (c) real-time call and push-notification providers (such as Agora and Google Firebase Cloud Messaging); (d) customer support or appointment service providers, if engaged; (e) professional advisers, auditors and insurers where necessary; and (f) government, law-enforcement or regulatory authorities where disclosure is required or legally permitted. Service providers are bound by appropriate confidentiality, security and data-processing obligations. We do not sell users' personal data and do not share sensitive profile information with advertisers for independent marketing.",
  },
  {
    title: '13. International Data Transfers',
    body: 'Some technical service providers (such as Google Firebase Cloud Messaging and Agora) may route or process limited technical metadata (such as push tokens or call routing data) on cloud servers outside India. Where such providers are used, the Company assesses and manages transfers in accordance with applicable Indian law and any requirements issued by the Government of India.',
  },
  {
    title: '14. Data Retention and Deletion',
    body: 'We retain personal data only for as long as reasonably necessary for the purposes described in this Policy, including account operation, safety investigations, dispute resolution, accounting, fraud prevention and legal compliance. Active profile data is retained while your account remains active; deleted-account data is removed or anonymised within 30 days of deletion (unless retention is required for safety, fraud prevention or statutory compliance); payment and accounting records are retained for the applicable statutory period; and security logs are retained for the applicable legal/security period.',
  },
  {
    title: '15. Security Safeguards and Data Breaches',
    body: 'We implement reasonable technical and organisational safeguards appropriate to the nature of the data and risks, including encrypted HTTPS/TLS transport, token-based authentication, access controls, vendor controls and security monitoring. No online service can guarantee absolute security. If a personal data breach occurs, the Company will assess and respond to it and provide notices to affected users and authorities as required by applicable law.',
  },
  {
    title: '16. Your Rights and Requests',
    body: 'Subject to applicable law, you may request access to information about processing, correction or updating of inaccurate data, erasure where permitted, withdrawal of consent, grievance redressal and nomination or other rights available under applicable law. You can delete your account directly under Settings → Delete Account Permanently, or submit a request to privacy@theviraag.com. We may need to verify your identity before acting, and some information may be retained where required by law.',
  },
  {
    title: '17. Children and Age Restriction',
    body: 'Viraag is strictly for individuals aged 18 or older. We do not knowingly permit minors to create accounts or use the Platform. If we learn that an account belongs to a person under 18, we will take appropriate steps to restrict the account and handle associated personal data in accordance with applicable law. Please report suspected underage accounts through the in-app Report option or support@theviraag.com.',
  },
  {
    title: '18. Third-Party Links and Services',
    body: 'The App may contain links or integrations operated by third parties. Their privacy practices are governed by their own policies, not this Policy. Review those policies before providing information to them. The Company is not responsible for third-party services it does not operate, subject to applicable law.',
  },
  {
    title: '19. Changes to This Policy',
    body: 'We may update this Policy to reflect changes to Viraag, our data practices or applicable law. We will publish the updated version with a revised date and provide additional notice or obtain fresh consent where required. Please review this Policy periodically.',
  },
  {
    title: '20. Grievance Redressal and Privacy Contact',
    body: 'For privacy questions, requests or complaints, contact: Privacy Contact / Grievance Officer: [Insert name/designation]; Email: privacy@theviraag.com; Postal Address: [Insert registered office address of Kranish Innovation Pvt. Ltd.]; Support Email: support@theviraag.com. We will acknowledge and address grievances within the timelines required by applicable law. You may also approach the relevant statutory authority or Data Protection Board, as provided by law.',
  },
  {
    title: '21. Acceptance',
    body: 'By creating an account or using Viraag, you acknowledge that you have been provided access to this Privacy Policy. Where consent is required for a particular processing activity, acceptance of general Terms alone will not replace the separate consent required by law.',
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar simple />
      <section className="legal-hero">
        <div className="container">
          <h1>Viraag — Privacy Policy</h1>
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
        <Link href="/terms" className="btn btn-outline">View Terms of Service →</Link>
      </main>
      <Footer />
    </>
  );
}
