import { buildAbsoluteUrl } from './build-absolute-url';

export function buildRobotsTxt(siteUrl: string): string {
    return [
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${buildAbsoluteUrl(siteUrl, '/sitemap.xml')}`,
        '',
    ].join('\n');
}
