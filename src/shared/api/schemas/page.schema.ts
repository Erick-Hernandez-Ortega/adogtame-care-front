import { z } from 'zod';

import type { Page } from '../contracts/page.contract';

export function buildPageSchema<Item>(itemSchema: z.ZodType<Item>): z.ZodType<Page<Item>> {
    return z.object({
        items: z.array(itemSchema),
        nextCursor: z.string().nullable(),
    }) as z.ZodType<Page<Item>>;
}
