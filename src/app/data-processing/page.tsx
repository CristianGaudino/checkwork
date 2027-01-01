import Link from 'next/link';
import { LegalPage, type LegalSection } from '@/components/LegalPage';
import { CONTACT_EMAIL, LEGAL, ROUTES } from '@/lib/config';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({ title: 'Data processing agreement', description: 'How Checkwork handles a dealership’s customer data, under Article 28 of the GDPR.', path: '/data-processing' });

// TODO (issue #2): a solicitor has not reviewed this yet.
const UPDATED = '1 January 2027';
const link = 'text-accent-alt underline underline-offset-4';

export default function DataProcessing() {
    const sections: LegalSection[] = [
        ['Who does what', <>This agreement is part of the <Link href={ROUTES.terms} className={link}>terms of service</Link>. For your customers’ and staff’s personal data you are the controller and {LEGAL.companyName} is your processor, under Article 28 of the GDPR.</>],
        ['What we process, and why', ['To run your website and dashboard, for as long as you subscribe.', 'People: buyers and other enquirers, your customers and your staff.', 'Details: names, phone numbers, email addresses, messages, registrations and photos of cars offered in trade, test drive bookings, purchases, warranties, reminder dates, reviews, what an enquirer did on your website during that visit if they chose to share it, and staff sign-in and activity records.', 'We ask for no special category data, and it should not be entered.']],
        ['Your instructions', 'We process the data only to provide the service and on your documented instructions, including these terms and the settings you choose, unless the law requires otherwise. We will tell you if we think an instruction breaks data protection law. We do not sell the data or use it for our own marketing.'],
        ['Confidentiality and security', ['Anyone of ours who can reach the data is bound to keep it confidential.', 'Each dealership’s records are kept in a database of its own, in the European Union.', 'Data is encrypted in transit and at rest.', 'Sign-in is by passkey, an emailed code or a linked Google account, by invitation only, with roles that limit what each person sees.', 'Keys to your connected accounts are stored encrypted.', 'Changes are recorded, and databases are backed up.']],
        ['Who else processes the data', ['Cloudflare: hosting, databases, files, email sending and spam checks.', 'Anthropic: AI drafts. It receives a customer’s first name, their message or review, car details, enquiry tags and the other answers on their form, but not financial ones. For enquiries it may also receive activity from their website visit: where they came from, time on the site, cars viewed, searches and tools used, including any monthly figure they tried in the finance calculator. Phone numbers and email addresses are removed first.',
            'GitHub: running the nightly database backup. A full copy of each database passes through its servers on the way to storage with Cloudflare.', 'Google: our mailbox. Emails to our support address are forwarded by Cloudflare to it (Gmail), with anything you include in them.', 'Apple, Google and Mozilla: delivering the notifications your staff turn on.', 'Meta: WhatsApp messages, only once you connect WhatsApp.']],
        ['Changing who processes it', 'We will tell you at least 30 days before adding or replacing one of these. You may object, and if we cannot meet the objection you may end the service. Each is bound by data protection terms, and we remain responsible to you for them.'],
        ['Outside the EEA', 'Some of these companies are based in or may process data in the United States or elsewhere. Where they do, the transfer is covered by the EU-US Data Privacy Framework or the European Commission’s standard contractual clauses.'],
        ['Helping you', 'We help you answer requests from people about their data, including finding, exporting and erasing it, and help with security, breach notices and any impact assessment. If someone asks us directly, we pass it to you.'],
        ['Breaches', 'We will tell you without undue delay, and within 48 hours of becoming aware, of a personal data breach affecting your data, with what we know and what we are doing.'],
        ['How long it is kept', ['Enquiries and test drive bookings: 12 months.', 'Activity history: 12 months.', 'The buyer named on a sale: 6 years, then removed.', 'WhatsApp messages: 30 days.', 'Database backups: up to 90 days.', 'Other records: until you delete them or the service ends.']],
        ['When the service ends', 'We give you a copy of your records. We delete them no sooner than 30 days after that copy is made, and delete our own copy 30 days after that. Backups expire within 90 days. We keep our invoices to you for 6 years.'],
        ['Checking on us', 'We will give you the information you need to show this agreement is being met, and allow a reasonable audit on 30 days’ notice.'],
        ['Contact', <>Write to us at <a href={`mailto:${CONTACT_EMAIL}`} className={link}>{CONTACT_EMAIL}</a>.</>],
    ];
    return <LegalPage title="Data processing agreement" updated={UPDATED} sections={sections} />;
}
