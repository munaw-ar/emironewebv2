import ContentPage, { type ContentSection } from '@/components/layout/ContentPage';

const SECTIONS: ContentSection[] = [
  {
    heading: 'Who we are',
    blocks: [
      { kind: 'p', text: 'Emir One researches acquisition targets in the IT managed services sector and introduces buyers to company owners. emirone.com is our website.' },
      { kind: 'p', text: 'In this policy, “we”, “us” and “our” mean Emir One, and “you” means anyone who visits the site or books a call. Where GDPR or a similar law applies, Emir One is the controller of the personal data described here. If you need our registered entity name and postal address for a formal request, email privacy@emirone.com.' },
    ],
  },
  {
    heading: 'What we collect',
    blocks: [
      { kind: 'h3', text: 'When you book a call' },
      { kind: 'p', text: 'Scheduling runs through an embedded Cal.com calendar. When you book, Cal.com collects your name, your email address, the time you pick and anything you type into the booking form, such as your firm and your buy box. Cal.com shares those details with us.' },
      { kind: 'h3', text: 'When you email us' },
      { kind: 'p', text: 'We keep your email address and what you send us.' },
      { kind: 'h3', text: 'When you visit the site' },
      { kind: 'p', text: 'Our host, Vercel, processes standard request data such as your IP address, your browser type and the pages you load, so it can deliver and protect the site. We also use Vercel Speed Insights, which measures how fast pages load without setting cookies or identifying you.' },
      { kind: 'p', text: "We don’t run advertising cookies, tracking pixels or marketing trackers. We don’t buy, sell, rent or trade personal data. Please don’t send us sensitive personal data." },
    ],
  },
  {
    heading: 'How we use it',
    blocks: [
      { kind: 'ul', items: [
        'Booking details: to prepare your deal drop, hold the call and follow up on what we discussed.',
        'Emails: to reply to you.',
        'Site request data: to keep the site running, secure and fast.',
      ] },
      { kind: 'p', text: "We don’t use your information for automated decisions that have legal or similar effects on you, and we don’t build advertising profiles." },
    ],
  },
  {
    heading: 'Our legal bases',
    blocks: [
      { kind: 'p', text: 'Where GDPR or a similar law applies, we rely on:' },
      { kind: 'ul', items: [
        'Steps taken at your request before a possible contract (Art 6(1)(b)), for your booking and the conversation that follows.',
        'Legitimate interests (Art 6(1)(f)), for replying to business enquiries and keeping the site secure. You can object to this at any time.',
      ] },
    ],
  },
  {
    heading: 'Who processes it for us',
    blocks: [
      { kind: 'ul', items: [
        'Cal.com: scheduling and the booking form.',
        'Google Workspace: our email.',
        'Vercel: hosting, content delivery and Speed Insights.',
      ] },
      { kind: 'p', text: "Each provider handles only what it needs to do its job. When you use the calendar, Cal.com’s own privacy policy also applies. We will update this list before we add a new kind of provider." },
    ],
  },
  {
    heading: 'International transfers',
    blocks: [
      { kind: 'p', text: "Emir One is based in Bangladesh, and our providers may process data in the United States and other countries. Where we move personal data out of the UK, the EEA or another region with transfer rules, we rely on safeguards such as the European Commission’s Standard Contractual Clauses, with the UK Addendum where relevant. Email privacy@emirone.com if you want the details." },
    ],
  },
  {
    heading: 'How long we keep it',
    blocks: [
      { kind: 'ul', items: [
        'Booking and email records: for as long as we need them for your enquiry and any work that follows, then for a reasonable period for legal, tax and record-keeping purposes.',
        "Site request data: for as long as Vercel keeps it under its own retention settings.",
      ] },
      { kind: 'p', text: 'When we no longer need data, we delete it or anonymise it.' },
    ],
  },
  {
    heading: 'Cookies',
    blocks: [
      { kind: 'p', text: "The site itself doesn’t set cookies or store anything in your browser. The embedded Cal.com calendar may set cookies it needs to work, and Cal.com’s policy covers those." },
    ],
  },
  {
    heading: 'Security',
    blocks: [
      { kind: 'p', text: "We take reasonable technical and organisational steps to protect personal data, and we keep as little of it as we can. No system is perfectly secure, so we can’t promise absolute security." },
      { kind: 'p', text: "If a breach affects your personal data, we will notify the relevant authority within the time the law requires (for example, within 72 hours under GDPR where feasible) and tell you without undue delay if there’s a real risk to you." },
    ],
  },
  {
    heading: 'Your rights',
    blocks: [
      { kind: 'p', text: 'Depending on where you live, you can:' },
      { kind: 'ul', items: [
        'Access the personal data we hold about you.',
        "Correct it if it’s wrong or out of date.",
        "Ask us to delete it, unless we’re required to keep it.",
        'Object to processing based on legitimate interests.',
        'Receive your data in a portable format.',
        'Complain to a supervisory authority, such as the UK ICO, your local EU data protection authority or the Australian OAIC.',
      ] },
      { kind: 'p', text: "To use any of these rights, email privacy@emirone.com. We won’t charge for a reasonable request, and we will reply within the time the law allows. We may need to confirm your identity first so we don’t hand your data to the wrong person." },
    ],
  },
  {
    heading: 'US state privacy rights',
    blocks: [
      { kind: 'p', text: "If you live in California or another US state with a consumer privacy law, you can ask what we hold about you, ask for a copy, and ask us to correct or delete it. We won’t treat you differently for asking. We don’t sell personal information or share it for cross-context behavioral advertising, as California law defines those terms." },
    ],
  },
  {
    heading: 'Children',
    blocks: [
      { kind: 'p', text: "The site is for businesses and isn’t meant for anyone under 18. We don’t knowingly collect children’s data. If you think a child has sent us information, email privacy@emirone.com and we will delete it." },
    ],
  },
  {
    heading: 'Changes to this policy',
    blocks: [
      { kind: 'p', text: "We update this policy when the way we work changes. The current version is always on this page, dated at the top. If a change is significant, we’ll say so clearly." },
    ],
  },
  {
    heading: 'Contact',
    blocks: [
      { kind: 'p', text: 'Privacy questions and requests: privacy@emirone.com. Terms and legal matters: legal@emirone.com.' },
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <ContentPage
      title="Privacy Policy"
      lastUpdated="27 November 2026"
      intro="What emirone.com collects, why, and what you can do about it. The short version: very little, and we never sell it."
      sections={SECTIONS}
    />
  );
}
