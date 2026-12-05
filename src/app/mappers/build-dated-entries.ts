import type { AgendaSources, DatedEntry } from '@/app/types/agenda.types';
import type { HealthRecord } from '@/features/health/contracts/health-record.contract';
import { HEALTH_KINDS } from '@/features/health/definitions/health-kinds';
import { buildUpcomingVaccines } from '@/features/health/mappers/build-upcoming-vaccines';
import type { UpcomingVaccine } from '@/features/health/types/upcoming-vaccine.types';
import type { PetGroup } from '@/shared/api/types/pet-group.types';

function buildVaccineEntries(groups: PetGroup<HealthRecord[]>[], today: string): DatedEntry[] {
    return groups.flatMap(({ pet, data }: PetGroup<HealthRecord[]>): DatedEntry[] =>
        buildUpcomingVaccines([{ petId: pet.id, records: data }], today).map(
            (vaccine: UpcomingVaccine): DatedEntry => ({
                key: vaccine.recordId,
                type: 'vaccine',
                petId: pet.id,
                petName: pet.name,
                title: vaccine.vaccineName,
                date: vaccine.dueDate,
            }),
        ),
    );
}

/** Medications still in progress that have a day planned to end. */
function buildMedicationEntries(groups: PetGroup<HealthRecord[]>[]): DatedEntry[] {
    return groups.flatMap(({ pet, data }: PetGroup<HealthRecord[]>): DatedEntry[] =>
        data
            .filter(
                (record: HealthRecord): boolean => !!HEALTH_KINDS.medications.isCurrent?.(record),
            )
            .flatMap((record: HealthRecord): DatedEntry[] =>
                record.plannedEndDate
                    ? [
                          {
                              key: record.id,
                              type: 'medication',
                              petId: pet.id,
                              petName: pet.name,
                              title: record.name ?? '',
                              date: record.plannedEndDate,
                          },
                      ]
                    : [],
            ),
    );
}

/** Everything with a date up to a limit, the earliest first. */
export function buildDatedEntries(
    sources: AgendaSources,
    today: string,
    limit: string,
): DatedEntry[] {
    return [
        ...buildVaccineEntries(sources.vaccinations, today),
        ...buildMedicationEntries(sources.medications),
    ]
        .filter((entry: DatedEntry): boolean => entry.date <= limit)
        .sort((first: DatedEntry, second: DatedEntry): number =>
            first.date.localeCompare(second.date),
        );
}
