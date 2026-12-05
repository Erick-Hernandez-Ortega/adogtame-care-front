import { z } from 'zod';

import type { ApiClient } from './api-client';

interface Page<Item> {
    items: Item[];
    nextCursor: string | null;
}

const PAGE_SIZE: number = 100;

// Guards against a cursor that never ends.
const MAXIMUM_PAGES: number = 10;

/** Follows the cursor of a paginated backend list. */
export async function fetchAllPages<Item>(
    client: ApiClient,
    path: string,
    itemSchema: z.ZodType<Item>,
    filters: Record<string, string> = {},
): Promise<Item[]> {
    const schema: z.ZodType<Page<Item>> = z.object({
        items: z.array(itemSchema),
        nextCursor: z.string().nullable(),
    }) as z.ZodType<Page<Item>>;
    const items: Item[] = [];
    let cursor: string | null = null;

    for (let pageNumber: number = 0; pageNumber < MAXIMUM_PAGES; pageNumber += 1) {
        const page: Page<Item> = await client.request({
            path,
            query: { ...filters, limit: PAGE_SIZE, cursor: cursor ?? undefined },
            schema,
        });

        items.push(...page.items);
        cursor = page.nextCursor;

        if (cursor === null) {
            break;
        }
    }

    return items;
}
