/** A completed activity, as returned by `GET /pets/:petId/care/activities`. */
export interface CareActivity {
    id: string;
    routineId: string;
    completedAt: string;
    timezone: string;
    localDay: string;
    notes: string | null;
}

export interface ActivityDraft {
    /** UTC instant. */
    completedAt: string;
    timezone: string;
    notes: string | null;
}
