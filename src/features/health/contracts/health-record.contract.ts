/** Every property of a health record is text, or absent. */
export interface HealthRecord {
    id: string;
    [field: string]: string | null;
}

export type RecordValues = Record<string, string | null>;
