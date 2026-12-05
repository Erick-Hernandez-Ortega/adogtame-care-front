import { createFileRoute } from '@tanstack/react-router';

import { ENV } from '@/env';
import { buildRobotsTxt } from '@/shared/seo/build-robots-txt';

export const Route = createFileRoute('/robots.txt')({
    server: {
        handlers: {
            // biome-ignore lint/style/useNamingConvention: HTTP method name.
            GET: (): Response =>
                new Response(buildRobotsTxt(ENV.SITE_URL), {
                    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
                }),
        },
    },
});
