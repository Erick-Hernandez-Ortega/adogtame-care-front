import { z } from 'zod';

import type { CareReportSearch } from '../contracts/care-inputs.contract';

/** Period of the progress address. Whatever cannot be used is ignored. */
export const reportSearchSchema: z.ZodType<CareReportSearch> = z.object({
    from: z.iso.date().optional().catch(undefined),
    to: z.iso.date().optional().catch(undefined),
});
