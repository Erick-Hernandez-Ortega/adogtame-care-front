import type { RoutineReport } from '@/features/care/types/care-report.types';
import type { HealthRecord } from '@/features/health/contracts/health-record.contract';
import type { PetGroup } from '@/shared/api/types/pet-group.types';

export interface AgendaEntry {
    key: string;
    petId: string;
    petName: string;
    title: string;
}

/** Something that has a date of its own. */
export interface DatedEntry extends AgendaEntry {
    type: 'vaccine' | 'medication';
    date: string;
}

export interface RoutineEntry extends AgendaEntry {
    expected: number;
    completed: number;
    times: string[];
}

export interface AgendaDay {
    date: string;
    dated: DatedEntry[];
    routines: RoutineEntry[];
}

export interface Agenda {
    /** Vaccine doses and planned ends already behind. */
    overdue: DatedEntry[];
    /** Today and the days that follow. */
    days: AgendaDay[];
    /** Routines counted by week, with what this week holds. */
    weekly: RoutineEntry[];
    /** Dated entries after those days. */
    later: DatedEntry[];
}

/** What the agenda is made of. */
export interface AgendaSources {
    care: PetGroup<RoutineReport[]>[];
    vaccinations: PetGroup<HealthRecord[]>[];
    medications: PetGroup<HealthRecord[]>[];
}

export interface CalendarData {
    hasPets: boolean;
    agenda: Agenda;
}
