import type { QueryClient } from '@tanstack/react-query';

export interface RouterAppContext {
    /** Cache of what the backend answered. One per request on the server. */
    queryClient: QueryClient;
}
