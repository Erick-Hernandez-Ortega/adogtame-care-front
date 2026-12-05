import { buildAbsoluteUrl } from './build-absolute-url';

export function buildSitemapXml(siteUrl: string, paths: readonly string[]): string {
    const entries: string[] = paths.map(
        (path: string): string => `    <url><loc>${buildAbsoluteUrl(siteUrl, path)}</loc></url>`,
    );

    return [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...entries,
        '</urlset>',
        '',
    ].join('\n');
}
