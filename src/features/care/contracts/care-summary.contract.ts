export interface CareCounts {
    expected: number;
    completed: number;
}

export interface CareDay extends CareCounts {
    localDay: string;
}

export interface CareWeek extends CareCounts {
    weekStart: string;
}

/** Progress of one routine, as returned by `GET /pets/:petId/care/summary`. */
export interface RoutineSummary {
    routineId: string;
    days: CareDay[];
    weeks: CareWeek[];
}
