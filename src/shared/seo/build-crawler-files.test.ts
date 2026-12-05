import { describe, expect, it } from 'vitest';

import { buildRobotsTxt } from './build-robots-txt';
import { buildSitemapXml } from './build-sitemap-xml';

describe('crawler files', (): void => {
    it('allows crawling and points to the sitemap', (): void => {
        const robots: string = buildRobotsTxt('https://example.test');

        expect(robots).toContain('Allow: /');
        expect(robots).toContain('Sitemap: https://example.test/sitemap.xml');
    });

    it('lists every public page with an absolute URL', (): void => {
        const sitemap: string = buildSitemapXml('https://example.test', ['/', '/about']);

        expect(sitemap).toContain('<loc>https://example.test/</loc>');
        expect(sitemap).toContain('<loc>https://example.test/about</loc>');
    });
});
