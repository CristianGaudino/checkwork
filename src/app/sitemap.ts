import type { MetadataRoute } from 'next';
import { ROUTES, SITE_URL } from '@/lib/config';

const PAGES: string[] = [
    ROUTES.home, ROUTES.dealers, ROUTES.dashboard, ROUTES.about, ROUTES.contact, ROUTES.privacy, ROUTES.terms, ROUTES.processing,
];

export default function sitemap(): MetadataRoute.Sitemap {
    return PAGES.map(path => ({ url: `${SITE_URL}${path === '/' ? '' : path}` }));
}
