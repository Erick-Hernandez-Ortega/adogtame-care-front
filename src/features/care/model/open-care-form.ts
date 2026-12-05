/** The single form open on the care page, if any. */
export type OpenCareForm =
    | { mode: 'create' }
    | { mode: 'edit' | 'activity'; routineId: string }
    | null;
