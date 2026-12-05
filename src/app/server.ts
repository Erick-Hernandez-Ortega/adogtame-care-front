import handler from '@tanstack/react-start/server-entry';

import { paraglideMiddleware } from '@/shared/i18n/paraglide/server.js';

export default {
    fetch(request: Request): Promise<Response> {
        return paraglideMiddleware(request, async () => await handler.fetch(request));
    },
};
