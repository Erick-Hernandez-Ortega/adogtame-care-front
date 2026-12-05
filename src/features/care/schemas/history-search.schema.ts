import { z } from 'zod';

import type { CareHistoryFilters } from '../contracts/care-inputs.contract';

/** Filters of the history address. Whatever cannot be used is ignored. */
export const historySearchSchema: z.ZodType<CareHistoryFilters> = z.object({
    routineId: z.guid().optional().catch(undefined),
    from: z.iso.date().optional().catch(undefined),
    to: z.iso.date().optional().catch(undefined),
});
