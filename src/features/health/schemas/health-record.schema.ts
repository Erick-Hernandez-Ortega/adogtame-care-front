import { z } from 'zod';

import type { HealthRecord } from '../contracts/health-record.contract';

/** Schema of a listed record with the given properties. Others, such as authorship, are dropped. */
export function buildRecordSchema(fields: string[]): z.ZodType<HealthRecord> {
    const shape: Record<string, z.ZodType<string | null>> = {};

    for (const field of fields) {
        shape[field] = z.string().nullable();
    }

    return z.object({ ...shape, id: z.string().min(1) }) as z.ZodType<HealthRecord>;
}
