import { describe, expect, it } from 'vitest';

import type { MetaTag, PageHead } from '@/shared/seo/types/page-head.types';

import { buildLandingHead } from './build-landing-head';

const SITE_URL: string = 'https://example.test';

function findContent(head: PageHead, key: string): string | undefined {
    const tag: MetaTag | undefined = head.meta.find(
        (candidate: MetaTag): boolean =>
            ('name' in candidate && candidate.name === key) ||
            ('property' in candidate && candidate.property === key),
    );

    return tag && 'content' in tag ? tag.content : undefined;
}

describe('buildLandingHead', (): void => {
    it('describes the page in the requested language', (): void => {
        const head: PageHead = buildLandingHead({ siteUrl: SITE_URL, locale: 'es' });

        expect(head.meta).toContainEqual({
            title: 'Adogtame Care | Salud, cuidados y rutinas de tu mascota',
        });
        expect(findContent(head, 'description')).toContain('perro o gato');
        expect(findContent(head, 'og:locale')).toBe('es_ES');
    });

    it('builds absolute URLs for the canonical link and the social image', (): void => {
        const head: PageHead = buildLandingHead({ siteUrl: SITE_URL, locale: 'en' });

        expect(head.links).toEqual([{ rel: 'canonical', href: 'https://example.test/' }]);
        expect(findContent(head, 'og:image')).toBe('https://example.test/images/social-cover.jpg');
        expect(findContent(head, 'twitter:card')).toBe('summary_large_image');
    });

    it('publishes structured data without prices', (): void => {
        const head: PageHead = buildLandingHead({ siteUrl: SITE_URL, locale: 'en' });
        const structuredData: string = head.scripts[0]?.children ?? '';

        expect(JSON.parse(structuredData)).toMatchObject({ '@type': 'WebApplication' });
        expect(structuredData).not.toContain('offers');
    });
});
