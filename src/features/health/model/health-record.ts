import { z } from 'zod';

/** Every property of a health record is text, or absent. */
export interface HealthRecord {
    id: string;
    [field: string]: string | null;
}

/** Schema of a listed record with the given properties. Others, such as authorship, are dropped. */
export function buildRecordSchema(fields: string[]): z.ZodType<HealthRecord> {
    const shape: Record<string, z.ZodType<string | null>> = {};

    for (const field of fields) {
        shape[field] = z.string().nullable();
    }

    return z.object({ ...shape, id: z.string().min(1) }) as z.ZodType<HealthRecord>;
}
