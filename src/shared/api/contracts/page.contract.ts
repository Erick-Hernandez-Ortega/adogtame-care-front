/** One page of a paginated backend list. */
export interface Page<Item> {
    items: Item[];
    nextCursor: string | null;
}
