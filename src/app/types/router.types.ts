import type { QueryClient } from '@tanstack/react-query';

export interface RouterAppContext {
    /** Cache of what the backend answered. One per request on the server. */
    queryClient: QueryClient;
    /** Whether a loader is loading again the address that is already shown. */
    isReload: (href: string) => boolean;
}
