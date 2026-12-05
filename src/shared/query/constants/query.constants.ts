/** How old cached data may be when a page is opened. */
export const ENTRY_FRESH_MILLISECONDS: number = 60_000;

/**
 * How old it may be when the current page reloads after a change: only what the
 * change invalidated is asked again.
 */
export const REVALIDATION_FRESH_MILLISECONDS: number = 300_000;
