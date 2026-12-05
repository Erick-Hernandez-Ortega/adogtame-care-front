import { shiftCivilDate } from '@/shared/date/shift-civil-date';

import { UPCOMING_VACCINE_DAYS } from '../constants/vaccine.constants';
import type { HealthRecord } from '../contracts/health-record.contract';
import type { PetVaccinations, UpcomingVaccine } from '../types/upcoming-vaccine.types';

/** Names are free text: case and extra spaces do not make another vaccine. */
function getVaccineKey(record: HealthRecord): string {
    return (record.vaccineName ?? '').trim().replaceAll(/\s+/g, ' ').toLowerCase();
}

/** Civil dates in `YYYY-MM-DD` compare correctly as text. */
function isLaterDose(candidate: HealthRecord, current: HealthRecord): boolean {
    const applied: string = candidate.appliedDate ?? '';
    const currentApplied: string = current.appliedDate ?? '';

    if (applied !== currentApplied) {
        return applied > currentApplied;
    }

    return (candidate.nextDueDate ?? '') > (current.nextDueDate ?? '');
}

/** Only the latest dose of each vaccine says when the next one is due. */
function getLatestDoses(records: HealthRecord[]): HealthRecord[] {
    const latest: Map<string, HealthRecord> = new Map<string, HealthRecord>();

    for (const record of records) {
        const current: HealthRecord | undefined = latest.get(getVaccineKey(record));

        if (current === undefined || isLaterDose(record, current)) {
            latest.set(getVaccineKey(record), record);
        }
    }

    return [...latest.values()];
}

function getTiming(dueDate: string, today: string): UpcomingVaccine['timing'] {
    if (dueDate === today) {
        return 'today';
    }

    return dueDate < today ? 'overdue' : 'upcoming';
}

/** Late and close next doses of several pets, the most urgent first. */
export function buildUpcomingVaccines(pets: PetVaccinations[], today: string): UpcomingVaccine[] {
    const limit: string = shiftCivilDate(today, UPCOMING_VACCINE_DAYS);

    return pets
        .flatMap(({ petId, records }: PetVaccinations): UpcomingVaccine[] =>
            getLatestDoses(records).flatMap((record: HealthRecord): UpcomingVaccine[] => {
                const dueDate: string | null | undefined = record.nextDueDate;

                if (!dueDate || dueDate > limit) {
                    return [];
                }

                return [
                    {
                        petId,
                        recordId: record.id,
                        vaccineName: record.vaccineName ?? '',
                        dueDate,
                        timing: getTiming(dueDate, today),
                    },
                ];
            }),
        )
        .sort((first: UpcomingVaccine, second: UpcomingVaccine): number =>
            first.dueDate.localeCompare(second.dueDate),
        );
}
