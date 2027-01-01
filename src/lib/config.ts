/**
 * The one place the domain lives (besides the route in wrangler.jsonc, which Cloudflare needs). Pages are built
 * static, so an environment variable read here would be fixed at build time: change the constant, not a variable.
 */
export const SITE_URL = 'https://www.checkwork.ie';

export const SITE = {
    name: 'Checkwork',
    tagline: 'Websites and a dashboard for car dealers.',
    description:
        'A website and a dashboard for car dealers in Ireland, on the stock you already list on DoneDeal or CarsIreland.',
} as const;

// The browser bar's colour in each theme: the canvas tokens in globals.css
export const BRAND_COLORS = { midnight: '#0B0F1F', light: '#F4F6FB' } as const;

/** Production lets search engines in; everything else (local, previews) does not. Read at request time: see robots.ts. */
export const isProduction = (): boolean => process.env.APP_ENV === 'production';

export const ROUTES = {
    home: '/',
    dealers: '/car-dealer-websites',
    dashboard: '/car-dealer-dashboard',
    about: '/about',
    contact: '/contact',
    privacy: '/privacy',
    terms: '/terms',
    processing: '/data-processing',
    admin: '/admin',
} as const;

export const NAV = [
    { href: ROUTES.dealers, label: 'Website' },
    { href: ROUTES.dashboard, label: 'Dashboard' },
    { href: ROUTES.about, label: 'About' },
] as const;

export const CTA = { href: ROUTES.contact, label: 'Talk to us' } as const;

/** The contact mailbox (it forwards to the owner). Shown as a plain mailto link. */
export const CONTACT_EMAIL = 'contact@checkwork.ie';

/** The live demo dealer site (the checkwork-demo repo): a made-up dealer, safe to link and to try. */
export const DEMO_URL = 'https://www.demo.checkwork.ie';

/** The registered company, as on the CRO. An Irish company must show these on its website. */
export const LEGAL = { companyName: 'Jamjars Marketing Limited trading as Checkwork', companyNumber: '657695', registeredOffice: '3 Denny Street, Tralee, Co. Kerry, V92 TC6R' } as const;


/**
 * Turnstile site keys (public by design). The real widget only works on SITE_URL's hostname; everywhere else (local dev, e2e, previews)
 * the component uses Cloudflare's always-pass TEST key, which pairs with the test secret.
 */
export const TURNSTILE_SITE_KEY = '0x4AAAAAAF3jkXJUAd2J0tuT';
export const TURNSTILE_TEST_SITE_KEY = '1x00000000000000000000AA';
export const TURNSTILE_TEST_SECRET = '1x0000000000000000000000000000000AA';

/**
 * Cloudflare Web Analytics token (public by design). Empty means analytics is off and no script is loaded.
 * TODO (issue #10): create the site in Cloudflare (Analytics & Logs, Web Analytics) for www.checkwork.ie and paste its token here.
 */
export const ANALYTICS_TOKEN = '';

/** Enquiry alert emails come from this address; the domain must be onboarded for Cloudflare Email Service (issue #28). Change it with the domain. */
export const ENQUIRY_ALERT_FROM = 'enquiries@checkwork.ie';
