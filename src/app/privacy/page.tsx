import Link from 'next/link';
import { LegalPage, type LegalSection } from '@/components/LegalPage';
import { ANALYTICS_TOKEN, CONTACT_EMAIL, LEGAL, ROUTES } from '@/lib/config';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
    title: 'Privacy notice',
    description: 'How Checkwork uses the details you send us.',
    path: '/privacy',
});

// TODO (issue #2): have this notice reviewed before launch, and update it with any new tool that collects data.
const UPDATED = '1 January 2027';

export default function Privacy() {
    const sections: LegalSection[] = [
        ['Who we are', <>{LEGAL.companyName} runs this website. You can reach us through the <Link href={ROUTES.contact} className="text-accent-alt underline underline-offset-4">contact form</Link> or at <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent-alt underline underline-offset-4">{CONTACT_EMAIL}</a>.</>],
        ['What we collect', 'Only what you send us through the contact form or by email: your name and a phone number or an email address, and on the form, how you’d like us to reply. Anything else is up to you: what you need, your business name, your message and a few answers about your dealership.'],
        ['Why we use it', 'To reply to your enquiry and, if you go ahead, to work with you. We do not use it for marketing and we do not sell it.'],
        ['If we contact you about your dealership', 'We may email, call or visit a dealership we think we can help. We use business contact details that the dealership publishes, such as on its website or listings, and public information about the business, because we have a legitimate interest in offering our services to it. Tell us to stop and we will not contact you again. We keep only enough to make sure of that. Otherwise we delete the details within 12 months of our last contact.'],
        ['If you use the dashboard', <>We hold your name, email address and role, your sign-in records and a history of what you change, kept for 12 months. It is used to run the service and keep it secure, and the dashboard sets cookies needed to sign you in. It also sets cookies that remember your choice of dealership (1 year), which menu groups are open (1 year) and that you have been asked about faster sign-in (400 days), and keeps your colour theme in your browser’s local storage. It may count visits with Cloudflare Web Analytics, which does not use cookies. If you link a Google account to sign in, we also hold its account ID. The dealership’s customer records are the dealership’s: we handle them for it under our <Link href={ROUTES.processing} className="text-accent-alt underline underline-offset-4">data processing agreement</Link>.</>],
        ['Who sees it', `The people at ${LEGAL.companyName}. Your enquiry is stored in a database we host with Cloudflare (D1), and we are sent a copy by email through Cloudflare Email Service. Emails to ${CONTACT_EMAIL} are forwarded by Cloudflare to our mailbox with Google (Gmail). We do not share it with anyone else unless the law requires it.`],
        ['How long we keep it', 'We keep enquiries and emails that do not lead to work for as long as we need to deal with them, and then delete them. If we work together, we keep what we need for your site and our records.'],
        ['Cookies and tracking', `This site sets no cookies. ${ANALYTICS_TOKEN ? 'We count visits with Cloudflare Web Analytics, which does not use cookies and does not track you across sites. ' : ''}The contact form uses Cloudflare Turnstile to block spam.`],
        ['Your rights', <>You can ask to see, correct or delete the details we hold about you by sending us a message or emailing us. You can also complain to the Data Protection Commission at <a href="https://www.dataprotection.ie" className="text-accent-alt underline underline-offset-4">dataprotection.ie</a>.</>],
    ];
    return <LegalPage title="Privacy notice" updated={UPDATED} sections={sections} />;
}
