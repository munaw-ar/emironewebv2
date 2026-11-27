import ContentPage, { type ContentSection } from '@/components/layout/ContentPage';

const SECTIONS: ContentSection[] = [
  {
    heading: 'About these terms',
    blocks: [
      { kind: 'p', text: 'emirone.com (the “site”) is run by Emir One (“we”, “us”, “our”). By using the site, you agree to these terms. If you don’t agree, please don’t use the site.' },
      { kind: 'p', text: "These terms cover the website only. They aren’t a contract for paid work. If you become a client, a separate written agreement governs that work, and where it conflicts with these terms, the agreement wins for the matters it covers." },
    ],
  },
  {
    heading: 'Who may use the site',
    blocks: [
      { kind: 'p', text: "You may use the site if you’re at least 18 and able to enter into a binding agreement. The site is for businesses, not for personal or household use." },
      { kind: 'p', text: 'If you use the site on behalf of a company, you confirm that you are authorised to accept these terms for that company, and “you” then means both you and the company.' },
    ],
  },
  {
    heading: 'What Emir One does',
    blocks: [
      { kind: 'p', text: "Emir One researches companies that may fit a buyer’s acquisition criteria and introduces buyers to company owners, for a flat fee." },
      { kind: 'p', text: "Emir One is not a broker, dealer, investment bank, investment adviser or M&A advisor. We don’t represent buyers or sellers in any transaction, we don’t negotiate deals, and we don’t raise capital." },
      { kind: 'p', text: 'Nothing on the site is investment, legal, tax or accounting advice, or an offer to buy or sell any business or security. Make your own decisions and get your own professional advice.' },
    ],
  },
  {
    heading: 'Examples on the site',
    blocks: [
      { kind: 'p', text: 'The sample deal drop on the site is illustrative. The buyer and the companies in it are fictional, the figures are invented to show the format, and any resemblance to a real business is a coincidence.' },
    ],
  },
  {
    heading: 'Booking a call',
    blocks: [
      { kind: 'p', text: "You can book a call through an embedded Cal.com calendar. Booking is free and doesn’t commit you to anything. Cal.com’s own terms and privacy policy apply to the scheduling service." },
    ],
  },
  {
    heading: 'Acceptable use',
    blocks: [
      { kind: 'p', text: 'Use the site lawfully and for its intended purpose. You agree not to:' },
      { kind: 'ul', items: [
        'Scrape, crawl or bulk-copy the site by automated means without our written permission.',
        "Try to breach, test or get around the site’s security, or interfere with how it runs.",
        'Use the site to send spam or to collect information about other people.',
      ] },
      { kind: 'p', text: 'If you break these rules, we may block your access without notice.' },
    ],
  },
  {
    heading: 'Intellectual property',
    blocks: [
      { kind: 'p', text: 'The site and its content, including the text, names, logos and design, belong to Emir One or are used with permission. You may read the site and share links to it. You may not copy, republish or resell its content without our written permission.' },
    ],
  },
  {
    heading: 'Third-party services',
    blocks: [
      { kind: 'p', text: "The site uses services run by other companies, including Cal.com for scheduling and Vercel for hosting. Their own terms and policies apply when you use them, and we aren’t responsible for them." },
    ],
  },
  {
    heading: 'Privacy',
    blocks: [
      { kind: 'p', text: 'Our Privacy Policy explains how we handle personal data and forms part of these terms. For privacy questions, email privacy@emirone.com.' },
    ],
  },
  {
    heading: 'Disclaimers',
    blocks: [
      { kind: 'p', text: 'The site and its content are provided “as is” and “as available”, without warranties of any kind, to the fullest extent the law allows.' },
      { kind: 'p', text: "We work to keep the site accurate and available, but we don’t promise it will always be available, error-free, secure or up to date. Anything you rely on from the site, you rely on at your own risk. Nothing in these terms removes rights you have under law that can’t be excluded." },
    ],
  },
  {
    heading: 'Limitation of liability',
    blocks: [
      { kind: 'p', text: "To the maximum extent the law allows, Emir One is not liable for any indirect, incidental, special or consequential loss, or for lost profits, revenue, data or goodwill, arising from your use of the site." },
      { kind: 'p', text: 'Where liability cannot be excluded, our total liability connected to your use of the site is limited to the amount you paid us, if any, to access the site, which for most visitors is nothing.' },
    ],
  },
  {
    heading: 'Indemnity',
    blocks: [
      { kind: 'p', text: "You agree to cover us for reasonable claims, losses and costs that arise from your misuse of the site, your breach of these terms or your breach of someone else’s rights. This applies to things you do wrong, not to ordinary, good-faith use of the site." },
    ],
  },
  {
    heading: 'Changes to these terms',
    blocks: [
      { kind: 'p', text: 'We may update these terms as the site changes. When we do, we will post the new version here and update the date at the top. If you keep using the site after a change, you accept the updated terms.' },
    ],
  },
  {
    heading: 'General',
    blocks: [
      { kind: 'p', text: 'If any part of these terms is found unenforceable, the rest stays in force. These terms, our Privacy Policy and any separate written agreement for paid work are the whole agreement between you and Emir One about your use of the site. If we don’t enforce a right, that is not a waiver of it. You may not transfer your rights under these terms without our consent. We may change, suspend or discontinue any part of the site at any time.' },
    ],
  },
  {
    heading: 'Governing law and disputes',
    blocks: [
      { kind: 'p', text: "These terms are governed by the laws that apply at Emir One’s place of business, without regard to conflict-of-law rules. For our registered entity name and postal address, contact us and we will share them." },
      { kind: 'p', text: 'If something goes wrong, talk to us first. Email legal@emirone.com and we will try to resolve it in good faith before anyone takes it further.' },
    ],
  },
  {
    heading: 'Contact',
    blocks: [
      { kind: 'p', text: 'Questions about these terms: legal@emirone.com. Privacy questions: privacy@emirone.com.' },
    ],
  },
];

export default function TermsOfService() {
  return (
    <ContentPage
      title="Terms of Use"
      lastUpdated="27 November 2026"
      intro="The rules for using emirone.com, written to be read."
      sections={SECTIONS}
    />
  );
}
