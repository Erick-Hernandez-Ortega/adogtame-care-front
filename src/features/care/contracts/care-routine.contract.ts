import type { FrequencyPeriod, RoutineType, Weekday } from '../types/care.types';

export interface RoutineFrequency {
    period: FrequencyPeriod;
    timesPerPeriod: number;
    suggestedTimes: string[];
    weekdays: Weekday[];
}

/** What a user writes about a routine. */
export interface RoutineDraft {
    type: RoutineType;
    title: string;
    instructions: string | null;
    frequency: RoutineFrequency;
}

export interface CareRoutine extends RoutineDraft {
    id: string;
    timezone: string;
}
