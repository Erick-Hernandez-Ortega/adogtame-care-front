import { createFileRoute } from '@tanstack/react-router';

import { ENV } from '@/env';
import { buildSitemapXml } from '@/shared/seo/build-sitemap-xml';
import { PUBLIC_PATHS } from '@/shared/seo/constants/public-paths.constants';

export const Route = createFileRoute('/sitemap.xml')({
    server: {
        handlers: {
            // biome-ignore lint/style/useNamingConvention: HTTP method name.
            GET: (): Response =>
                new Response(buildSitemapXml(ENV.SITE_URL, PUBLIC_PATHS), {
                    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
                }),
        },
    },
});
