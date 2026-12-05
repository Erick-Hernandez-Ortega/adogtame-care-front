import type { z } from 'zod';

import { MAXIMUM_PAGES, PAGE_SIZE } from './constants/pagination.constants';
import type { Page } from './contracts/page.contract';
import { buildPageSchema } from './schemas/page.schema';
import type { ApiClient } from './types/api-client.types';

/** Follows the cursor of a paginated backend list. */
export async function fetchAllPages<Item>(
    client: ApiClient,
    path: string,
    itemSchema: z.ZodType<Item>,
    filters: Record<string, string> = {},
): Promise<Item[]> {
    const schema: z.ZodType<Page<Item>> = buildPageSchema(itemSchema);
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
