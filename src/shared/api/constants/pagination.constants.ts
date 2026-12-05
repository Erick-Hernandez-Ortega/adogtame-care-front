export const PAGE_SIZE: number = 100;

/** Guards against a cursor that never ends. */
export const MAXIMUM_PAGES: number = 10;

/** The most items `fetchAllPages` returns. A list this long may be incomplete. */
export const MAXIMUM_LISTED_ITEMS: number = PAGE_SIZE * MAXIMUM_PAGES;
