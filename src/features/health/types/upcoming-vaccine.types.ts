import type { HealthRecord } from '../contracts/health-record.contract';

/** What this feature needs to know about a pet. */
export interface HealthPet {
    id: string;
    name: string;
}

export interface PetVaccinations {
    petId: string;
    records: HealthRecord[];
}

/** A next dose that is late or close. */
export interface UpcomingVaccine {
    petId: string;
    recordId: string;
    vaccineName: string;
    dueDate: string;
    timing: 'overdue' | 'today' | 'upcoming';
}
