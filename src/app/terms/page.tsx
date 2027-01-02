import Link from 'next/link';
import { LegalPage, type LegalSection } from '@/components/LegalPage';
import { CONTACT_EMAIL, LEGAL, ROUTES } from '@/lib/config';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({ title: 'Terms of service', description: 'The terms for a Checkwork website or dashboard.', path: '/terms' });

// TODO (issue #2): a solicitor has not reviewed this yet.
const UPDATED = '1 January 2027';
const link = 'text-accent-alt underline underline-offset-4';

export default function Terms() {
    const sections: LegalSection[] = [
        ['What these terms cover', `These terms apply when a dealership takes a website, a dashboard or both from ${LEGAL.companyName}. Your order says who the parties are, what you are taking, the price, how you pay, how long it runs and the notice needed to end it. Where the order says something different from these terms, the order counts. These terms are for businesses, not consumers.`],
        ['What we provide', ['The parts named on your order, set up with you, then hosted and supported by us.', 'Only what is working when you sign, unless your order names something still to be built and when.', 'We may change how a part works, and will not take away something important to you without telling you first.']],
        ['What we need from you', ['The accounts and permissions we connect to, such as your listing site, Google Business Profile or WhatsApp Business number, and the right to let us use them.', 'Accurate information about your business and your cars.', 'Logins kept to your own staff, and removed when someone leaves.']],
        ['What you are responsible for', ['What you publish and send: your adverts, prices, photos and messages.', 'Your finance wording, warnings and representative examples, and any authorisation you need to offer or introduce finance.', 'Consent and other lawful grounds for contacting your own customers, and answering their data requests.', 'Your contracts with buyers, including warranties and consumer rights.']],
        ['AI drafts', 'Drafts written by AI can be wrong. Check each one before you send or publish it.'],
        ['Price and payment', 'Prices are on your order and do not include VAT, which we add only if we are registered for it. Charges for use past an allowance are on your order too. If an invoice is overdue we will remind you, and if it is still unpaid 14 days after that we may pause the service until it is paid.'],
        ['Who owns what', 'Your business name, logo, domain, photos, text and records stay yours, and you let us use them to provide the service. The software and the design we built stay ours, and you may use them while you subscribe.'],
        ['Availability and other services', 'We work to keep the service running and back it up, but cannot promise it will never stop. Parts that depend on other companies, such as listing sites, Google or Meta, depend on them staying available and allowing the connection.'],
        ['Ending', <>Either of us may end as your order sets out, or at once if the other seriously breaks these terms and does not fix it within 14 days of being asked. When it ends we give you a copy of your records and then delete them, as the <Link href={ROUTES.processing} className={link}>data processing agreement</Link> sets out.</>],
        ['Our responsibility to you', 'We are not responsible for lost profit, lost sales or indirect loss. Our total liability in any 12 months is limited to what you paid us in those 12 months. Nothing here limits liability for fraud, for death or personal injury caused by negligence, or anything else the law does not allow to be limited.'],
        ['Changes and law', 'We will give you at least 30 days’ notice of a change to these terms, and you may end the service if it puts you at a disadvantage. Irish law applies, and the Irish courts decide disputes.'],
        ['Contact', <>Write to us at <a href={`mailto:${CONTACT_EMAIL}`} className={link}>{CONTACT_EMAIL}</a>.</>],
    ];
    return <LegalPage title="Terms of service" updated={UPDATED} sections={sections} />;
}
